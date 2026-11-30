import { For } from "solid-js"

// Abhi ke liye mock data, baad mein isko store se connect karenge
const categoryData = [
  { name: "Print Media", amount: 28500, percentage: 38 },
  { name: "Bijli / Power", amount: 24000, percentage: 32 },
  { name: "Rent", amount: 12000, percentage: 16 },
  { name: "Staff", amount: 7200, percentage: 10 },
  { name: "Refreshments", amount: 2800, percentage: 4 },

]

export default function CategoryBreakdown() {
  return (
    <div class="flex h-full flex-col overflow-hidden rounded-2xl bg-surface border border-border p-6">

      {/* Header - Fixed */}
      <div class="mb-5 shrink-0">
        <h2 class="font-display text-lg font-semibold text-text">Category Distribution</h2>
        <p class="font-body text-xs text-text-muted mt-0.5">Categorized breakdown of studio operations</p>
      </div>

      {/* List Container - Scrollable */}
      <div class="flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
        <For each={categoryData}>
          {(item) => (
            <div class="flex flex-col gap-1.5">

              {/* Text Row */}
              <div class="flex items-center justify-between gap-3">
                {/* 1. 'min-w-0' aur 'truncate' lagaya taake lamba naam kat jaye aur space na khaye */}
                <span class="min-w-0 flex-1 truncate font-body text-sm font-medium text-text">
                  {item.name}
                </span>

                {/* 2. Right side ko 'shrink-0' diya taake amount kabhi dabay na */}
                <div class="flex shrink-0 items-center gap-3">
                  <span class="font-display text-sm font-semibold text-text">
                    Rs. {item.amount.toLocaleString()}
                  </span>
                  <span class="w-8 text-right font-label text-xs font-medium text-text-muted">
                    {item.percentage}%
                  </span>
                </div>
              </div>

              {/* 3. Progress Bar - 'border' hata kar thoda clean aur smooth kiya */}
              <div class="h-2 w-full overflow-hidden rounded-full bg-background">
                <div
                  class="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>

            </div>
          )}
        </For>
      </div>

    </div>
  )
}
