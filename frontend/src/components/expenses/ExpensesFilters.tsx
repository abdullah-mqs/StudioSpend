import { For } from "solid-js"
import { Search, RefreshCw } from "@lucide/solid"
import {
  search,
  setSearch,
  activeCategory,
  setActiveCategory,
  categories,
  expenses,
} from "../../store/expenses"

export default function ExpensesFilters() {
  return (
    <section class="flex flex-col gap-4">
      {/* Top Line - Search + Date + Refresh */}
      <div class="flex flex-col justify-between gap-3 md:flex-row md:items-center">

        {/* Search */}
        <div class="relative max-w-xl flex-1">
          <Search
            size={18}
            class="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            value={search()}
            onInput={(e) => setSearch(e.currentTarget.value)}
            // 1. text-sm, border, aur focus ring theek kiya
            class="w-full h-10 rounded-xl bg-surface border border-border pl-10 pr-4 font-body text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            placeholder="Search by item, purpose, voucher #, or note..."
          />
        </div>

        {/* Date + Refresh */}
        <div class="flex items-center gap-2 shrink-0">
          {/* Native Date Picker */}
          <input
            type="date"
            // 2. Height h-10 fix ki taake button ke sath match kare, border add kiya
            class="h-10 rounded-xl bg-surface border border-border px-3.5 font-body text-sm text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all scheme-dark cursor-pointer"
          />
          <button
            // 3. Button ko border aur hover effect diya
            class="cursor-pointer flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface border border-border text-text-muted transition-all hover:text-primary hover:border-primary/50"
            title="Refresh"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      {/* Category Pills */}
      {/* 4. Scrollbar chupane ke liye 'scrollbar-hide' ya custom class use kar sakte hain, abhi ke liye as is rakha hai */}
      <div class="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
        <For each={categories}>
          {(c) => {
            const count = () =>
              c === "All"
                ? expenses.length
                : expenses.filter((e) => e.category === c).length

            const active = () => activeCategory() === c

            return (
              <button
                onClick={() => setActiveCategory(c)}
                class={
                  active()
                    // 5. Active pill mein shadow add ki aur text-sm fix kiya
                    ? "cursor-pointer shrink-0 rounded-xl bg-primary px-4 py-2 font-display text-sm font-bold text-neutral shadow-[0_0_16px_rgba(0,229,153,0.25)] transition-all"
                    // 6. Inactive pill mein border add kiya aur text-sm fix kiya
                    : "cursor-pointer shrink-0 rounded-xl bg-surface border border-border px-4 py-2 font-display text-sm font-medium text-text-muted transition-all hover:bg-surface-2 hover:text-text"
                }
              >
                {c} <span class={active() ? "opacity-80" : "opacity-60"}>({count()})</span>
              </button>
            )
          }}
        </For>
      </div>
    </section>
  )
}
