import { For } from "solid-js";
import { activeTab, setActiveTab, type Tab } from "../store/SidebarState";
import {
  Camera,
  LayoutDashboard,
  Store,
  ReceiptText,
  BarChart3,
  Database,
  Settings,
} from "@lucide/solid";
import { shopData } from "../store/ShopState";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "sales", label: "Sales", icon: Store },
  { id: "expenses", label: "Expenses", icon: ReceiptText },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "backup", label: "Backup", icon: Database },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export default function Sidebar() {
  return (
    <aside class="w-65 shrink-0 h-screen bg-surface-low border-r border-outline-variant flex flex-col justify-between p-5">
      <div class="flex flex-col gap-8">

        {/* Brand & Shop Name */}
        <div class="flex items-center gap-3 px-1">
          <div class="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary shrink-0">
            <Camera size={22} strokeWidth={2.5} />
          </div>
          <div class="flex flex-col min-w-0">
            <span class="font-display text-title-md text-on-surface leading-tight tracking-wide">
              StudioSpend
            </span>
            <span class="font-sans text-body-sm text-on-surface-variant truncate">
              {shopData().shop_name || "My Studio"}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" class="flex flex-col gap-1.5">
          <For each={navItems}>
            {(item) => {
              const isActive = () => activeTab() === item.id;
              return (
                <button
                  onClick={() => setActiveTab(item.id as Tab)}
                  class={`group flex items-center gap-3 px-3 py-3 rounded-xl font-sans text-label-lg transition-colors duration-200 cursor-pointer text-left w-full ${isActive()
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                    }`}
                >
                  <item.icon
                    size={20}
                    strokeWidth={isActive() ? 2.5 : 2}
                  />
                  <span>{item.label}</span>
                </button>
              );
            }}
          </For>
        </nav>
      </div>

      {/* Offline Status Card */}
      <div class="bg-surface-container-low border border-outline-variant rounded-xl p-3.5 flex flex-col gap-2">
        <div class="flex items-center gap-2.5">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-success"></span>
          </span>
          <span class="font-sans text-label-sm text-on-surface font-medium">
            Offline Mode Ready
          </span>
        </div>
        <span class="font-mono text-mono-sm text-on-surface-variant pl-5">
          studiospend.db
        </span>
      </div>
    </aside>
  );
}
