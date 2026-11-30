import { For, createMemo } from "solid-js"
import { weeklyData } from "../../store/expenses"

export default function WeeklyChart() {
  // 1. Max amount ko dynamic kiya taake bar heights automatically adjust hon
  const maxAmount = createMemo(() => Math.max(...weeklyData.map(d => d.amount)) || 1)

  // 2. Peak day ko dynamically calculate kiya (Friday hardcode nahi kiya)
  const peakDay = createMemo(() => weeklyData.reduce((prev, current) => (prev.amount > current.amount) ? prev : current).day)

  return (
    <div class="flex min-w-0 flex-col rounded-2xl bg-surface border border-border p-6 lg:col-span-6 h-full">

      {/* Header */}
      <div class="mb-6 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h2 class="truncate font-display text-lg font-semibold text-text">Weekly Expenses</h2>
          <p class="truncate font-label text-xs text-text-muted mt-0.5">Last 7 days spending trajectory</p>
        </div>
        <div class="flex shrink-0 items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 border border-border/50">
          <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-primary animate-pulse"></span>
          <span class="whitespace-nowrap font-label text-xs text-text-muted">Spent (PKR)</span>
        </div>
      </div>

      {/* Chart Area - 3. Fixed height di (h-[180px]) taake bars nazar aayein */}
      <div class="flex h-45 items-end justify-between gap-3 md:gap-4">
        <For each={weeklyData}>
          {(d) => {
            // Bar ki height calculate ki (max 130px, plus 10px base)
            const barHeight = Math.round((d.amount / maxAmount()) * 130) + 10
            const isPeak = d.day === peakDay()

            return (
              // 4. 'group' class add ki taake hover kaam kare
              <div class="group flex h-full flex-1 flex-col items-center justify-end gap-2 cursor-pointer">
                {/* Amount text jo hover pe show hoga */}
                <span class="whitespace-nowrap font-label text-[10px] font-bold text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {(d.amount / 1000).toFixed(1)}k
                </span>

                {/* Bar - max-w fix kiya (32px) */}
                <div
                  class={`w-full max-w-8 shrink-0 rounded-t-lg transition-all duration-300 ${isPeak
                    ? "bg-primary shadow-[0_0_24px_rgba(0,229,153,0.45)] group-hover:bg-primary-400"
                    : "bg-border group-hover:bg-primary/50"
                    }`}
                  style={{ height: `${barHeight}px` }}
                ></div>

                {/* Day Label - text-xs fix kiya */}
                <span class={`whitespace-nowrap font-label text-xs transition-colors ${isPeak ? "font-bold text-primary" : "text-text-muted group-hover:text-text"
                  }`}>
                  {d.day}
                </span>
              </div>
            )
          }}
        </For>
      </div>

      {/* Footer */}
      <div class="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border font-label text-xs text-text-muted">
        <span class="truncate">Peak day: {peakDay()} (Electricity & Print supplies)</span>
        <span class="shrink-0 whitespace-nowrap font-bold text-primary">Average: Rs. 2,614 / day</span>
      </div>

    </div>
  )
}
