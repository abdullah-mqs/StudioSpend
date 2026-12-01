import { For } from "solid-js"
import {
  Camera,
  LayoutDashboard,
  ReceiptText,
  BarChart3,
  DatabaseBackup,
  Settings,
} from "@lucide/solid"
import { activePage, setActivePage, type Page } from "../store/navigation"

const NAV = [
  { id: "dashboard" as Page, label: "Dashboard", icon: LayoutDashboard },
  { id: "expenses" as Page, label: "Expenses", icon: ReceiptText },
  { id: "monthly" as Page, label: "Monthly Report", icon: BarChart3 },
  { id: "settings" as Page, label: "Studio Settings", icon: Settings },
  { id: "backup" as Page, label: "Data & Backup", icon: DatabaseBackup },
]
export default function Sidebar() {
  return (
    // 1. fixed hataya, flex h-full aur shrink-0 lagaya taake layout ke sath adjust ho
    <aside class="flex h-full w-64 shrink-0 flex-col justify-between bg-background px-4 py-6 border-r border-border">
      <div class="flex flex-col gap-6">

        {/* Logo Section */}
        <div class="flex items-center gap-3 px-3 py-2">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 text-primary shadow-[0_0_16px_rgba(0,229,153,0.15)]">
            <Camera size={24} />
          </div>
          <div class="flex flex-col">
            {/* 2. Broken classes fix ki: text-lg aur text-[10px] lagaya */}
            <span class="font-display text-lg font-semibold leading-none tracking-tight text-text">
              StudioSpend
            </span>
            <span class="mt-1 font-label text-[10px] uppercase tracking-wider text-text-muted">
              Azeem Studio
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav class="mt-2 flex flex-col gap-1.5">
          <For each={NAV}>
            {(item) => {
              // 3. Store ki activePage use ki
              const active = () => activePage() === item.id
              return (
                <button
                  onClick={() => setActivePage(item.id)}
                  class={
                    active()
                      ? "flex items-center gap-3.5 rounded-xl bg-primary px-4 py-3 font-display text-sm font-bold text-neutral shadow-[0_0_24px_rgba(0,229,153,0.25)] transition-all cursor-pointer"
                      : "flex items-center gap-3.5 rounded-xl px-4 py-3 font-body text-sm text-text-muted transition-all hover:bg-surface-2 hover:text-text cursor-pointer"
                  }
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </button>
              )
            }}
          </For>
        </nav>
      </div>

      {/* Storage Status Box */}
      <div class="flex flex-col gap-2.5 rounded-xl bg-surface p-3.5">
        <div class="flex flex-col gap-1">
          <span class="font-label text-[10px] uppercase tracking-wider text-text-muted">
            Storage Mode
          </span>
          <span class="flex items-center gap-1.5 whitespace-nowrap font-label text-xs font-bold text-primary">
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"></span>
            Local SQLite
          </span>
        </div>
        <div class="h-1.5 w-full overflow-hidden rounded-full bg-border">
          <div class="h-full w-[24%] rounded-full bg-primary"></div>
        </div>
        <div class="flex items-center justify-between gap-2">
          <span class="whitespace-nowrap font-label text-[10px] text-text-muted">
            24.8 MB utilized
          </span>
          <span class="shrink-0 font-label text-[10px] text-text-muted">24%</span>
        </div>
      </div>
    </aside>
  )
}
