import { For } from "solid-js"
import { expenses } from "../../store/expenses"

export default function RecentExpenses() {
  // 1. Sirf latest 5 expenses nikalne ke liye slice use kiya
  const recentList = () => expenses.slice(0, 5)

  return (
    // 2. 'h-full' aur 'overflow-hidden' lagaya taake card fix rahe
    <div class="flex min-w-0 flex-col rounded-2xl bg-surface border border-border p-6 lg:col-span-6 h-full overflow-hidden">

      {/* Header */}
      <div class="mb-4 flex shrink-0 items-center justify-between gap-2">
        <h2 class="truncate font-display text-lg font-semibold text-text">Recent Expenses</h2>
        {/* 3. text-xs aur hover fix kiya */}
        <button class="shrink-0 font-display text-xs font-medium text-primary hover:text-primary-400 hover:underline transition-all">
          View all
        </button>
      </div>

      {/* 4. List Container: flex-1, min-h-0 aur overflow-y-auto lagaya taake sirf yeh hissa scroll ho */}
      <div class="flex flex-1 min-h-0 flex-col gap-1 overflow-y-auto pr-2 -mr-2">
        <For each={recentList()}>
          {(e) => (
            <div class="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-surface-2 cursor-pointer">

              {/* Avatar */}
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-display text-sm font-bold text-primary">
                {/* 5. Title ka pehla letter uppercase kiya */}
                {e.title[0].toUpperCase()}
              </div>

              {/* Content */}
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  {/* text-sm fix kiya */}
                  <p class="min-w-0 flex-1 truncate font-body text-sm font-medium text-text">
                    {e.title}
                  </p>
                  <span class="shrink-0 whitespace-nowrap font-display text-sm font-semibold text-text">
                    {e.amount.toLocaleString()} <span class="font-label text-xs font-normal text-text-muted">Rs</span>
                  </span>
                </div>

                <div class="mt-0.5 flex items-center justify-between gap-2">
                  <span class="truncate font-label text-[11px] text-text-muted">{e.time}</span>
                  {/* Category badge ko chota aur clean kiya */}
                  <span class="shrink-0 whitespace-nowrap rounded-full bg-primary/10 px-2 py-0.5 font-label text-[10px] font-medium text-primary border border-primary/20">
                    {e.category}
                  </span>
                </div>
              </div>

            </div>
          )}
        </For>
      </div>

      {/* Footer - 6. mt-auto lagaya taake hamesha neeche rahe */}
      <div class="mt-auto pt-4 shrink-0 flex items-center justify-between border-t border-border font-label text-xs text-text-muted">
        <span class="truncate">Auto-synced with SQLite storage</span>
        <button class="shrink-0 pl-2 text-primary hover:underline transition-all">
          Quick add recent
        </button>
      </div>

    </div>
  )
}
