import * as slint from "slint-ui";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import type { App } from "../ui/App.slint";

type SlintModule = {
  App: typeof App;
};

const baseDir = path.resolve(import.meta.dirname, "..");
const isPackaged = Boolean((process as any).pkg);

function copyDirRecursive(src: string, dest: string): void {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function getUiEntry(): { file: string; includePaths: string[] } {
  const originalUiDir = path.join(baseDir, "ui");

  // Dev mode: seedha project folder se load karo
  if (!isPackaged) {
    return {
      file: path.join(originalUiDir, "App.slint"),
      includePaths: [originalUiDir],
    };
  }

  // Packaged mode: poora ui/ folder temp mein extract karo
  const tmpUiDir = fs.mkdtempSync(path.join(os.tmpdir(), "studiospend-ui-"));
  copyDirRecursive(originalUiDir, tmpUiDir);

  return {
    file: path.join(tmpUiDir, "App.slint"),
    includePaths: [tmpUiDir],
  };
}

const { file, includePaths } = getUiEntry();

const uiModule = slint.loadFile(file, {
  includePaths,
}) as unknown as SlintModule;

const app = new uiModule.App({
  w: 1200,
  h: 800,
  zoom: 1,
  setup: false,
});

app.run();
