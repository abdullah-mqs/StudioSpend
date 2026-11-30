import BackupHeader from "../components/backup/BackupHeader"
import DatabaseStorage from "../components/backup/DatabaseStorage"
import DangerZone from "../components/backup/DangerZone"
import { ShieldCheck } from "@lucide/solid"

export default function Backup() {
  return (
    // Natural scroll ke liye 'h-full' nahi diya. Settings jaisa max-width diya hai.
    <div class="flex w-full flex-col gap-6 pb-6 max-w-5xl mx-auto">

      {/* 1. Page Header */}
      <BackupHeader />

      {/* 2. Main Grid: Left (Database) aur Right (Danger Zone) */}
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">

        {/* Left Column: Database Storage */}
        <div class="flex flex-col gap-6 lg:col-span-7">
          <DatabaseStorage />
        </div>

        {/* Right Column: Danger Zone */}
        <div class="flex flex-col gap-6 lg:col-span-5">
          <DangerZone />
        </div>

      </div>

      {/* 3. Bottom Footer Banner (Air-Gapped Security) */}
      <div class="flex flex-col md:flex-row items-center justify-between rounded-2xl bg-surface border border-border p-5 gap-4">

        <div class="flex items-center gap-4">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20">
            <ShieldCheck size={20} />
          </div>
          <div class="flex flex-col">
            <span class="font-display text-sm font-bold text-text">Complete Air-Gapped Sovereign Data</span>
            <span class="font-body text-xs text-text-muted mt-0.5">Zero cloud sync dependencies. All finances are encrypted directly on your local workstation SSD.</span>
          </div>
        </div>

        <div class="flex shrink-0 items-center gap-6">
          <div class="flex items-center gap-2">
            <span class="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span class="font-label text-xs text-text-muted uppercase tracking-wider">AES-256 Enabled</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span class="font-label text-xs text-text-muted uppercase tracking-wider">WAL Mode Active</span>
          </div>
        </div>

      </div>

    </div>
  )
}
