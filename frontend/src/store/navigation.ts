import { createSignal } from "solid-js"

export type Page = "dashboard" | "expenses" | "monthly" | "settings" | "backup"

const [activePage, setActivePage] = createSignal<Page>("dashboard")

export { activePage, setActivePage }
