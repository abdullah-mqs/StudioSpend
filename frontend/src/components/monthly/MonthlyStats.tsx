import { Wallet, Zap, Activity } from "@lucide/solid"

export default function MonthlyStats() {
  return (
    // 3 equal columns ka grid banaya
    <div class="grid grid-cols-1 gap-5 md:grid-cols-3">

      {/* Card 1: Total Monthly Expense (Primary Highlight) */}
      <div class="flex flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6 text-neutral shadow-[0_4px_20px_rgba(0,229,153,0.15)]">
        <div class="flex items-center justify-between">
          <span class="font-display text-sm font-bold uppercase tracking-wider opacity-90">
            Total Monthly Expense
          </span>
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-black/10">
            <Wallet size={18} />
          </div>
        </div>

        <div class="mt-4 flex items-baseline gap-2">
          <span class="font-display text-4xl font-bold leading-none tracking-tight">
            74,500
          </span>
          <span class="font-display text-xl font-medium opacity-80">Rs</span>
        </div>

        <div class="mt-2 font-label text-xs font-medium opacity-80">
          Calculated from all recorded ledger entries
        </div>
      </div>

      {/* Card 2: Highest Cost Center */}
      <div class="flex flex-col justify-between overflow-hidden rounded-2xl bg-surface border border-border p-6">
        <div class="flex items-center justify-between">
          <span class="font-display text-sm font-medium text-text-muted">
            Highest Cost Center
          </span>
          <Zap size={18} class="shrink-0 text-text-muted" />
        </div>

        <div class="mt-4 flex flex-col gap-1">
          <span class="font-display text-2xl font-bold text-text">
            Bijli & Generator
          </span>
          <span class="font-label text-sm text-text-muted">
            Rs. 24,000 this month
          </span>
        </div>

        <div class="mt-2 font-label text-xs text-text-muted">
          Includes WAPDA bills & Diesel
        </div>
      </div>

      {/* Card 3: Daily Operating Burn */}
      <div class="flex flex-col justify-between overflow-hidden rounded-2xl bg-surface border border-border p-6">
        <div class="flex items-center justify-between">
          <span class="font-display text-sm font-medium text-text-muted">
            Daily Operating Burn
          </span>
          <Activity size={18} class="shrink-0 text-text-muted" />
        </div>

        <div class="mt-4 flex items-baseline gap-2">
          <span class="font-display text-3xl font-bold leading-none tracking-tight text-text">
            2,483
          </span>
          <span class="font-display text-base text-text-muted">Rs / day</span>
        </div>

        <div class="mt-2 font-label text-xs text-text-muted">
          Peak outflow day: Friday
        </div>
      </div>

    </div>
  )
}
