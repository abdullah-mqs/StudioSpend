import { render } from "@solidjs/web";
import "./global.css";
import App from "./App";

const root = document.getElementById("root");
render(() => <App />, root!);

const loader = document.getElementById("loader");
if (loader) {
  loader.classList.add("loader--hidden");
  setTimeout(() => loader.remove(), 350);
}
