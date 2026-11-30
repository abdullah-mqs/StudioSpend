import { ReceiptText, CalendarRange, CalendarDays, TrendingUp, History, BarChart3 } from "@lucide/solid"
import { stats } from "../../store/expenses"

export default function StatsCards() {
  return (
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">

      {/* 1. Today's Expense - Primary Card */}
      <div class="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6 lg:col-span-5">
        <div class="flex items-center justify-between gap-3">
          {/* text-xs aur text-sm set kiya taake heading clean lage */}
          <span class="flex items-center gap-2 whitespace-nowrap font-display text-sm font-bold uppercase tracking-wider">
            <ReceiptText size={20} class="shrink-0" />
            Today's Expense
          </span>
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black/10">
            <ReceiptText size={20} />
          </div>
        </div>

        {/* Amount ka size text-4xl kiya taake main number highlight ho */}
        <div class="flex items-baseline gap-2 py-3">
          <span class="font-display text-4xl font-bold leading-none tracking-tight">
            {stats.today.toLocaleString()}
          </span>
          <span class="font-display text-xl font-medium">Rs</span>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          {/* Badge aur text ko text-[11px] aur text-xs diya */}
          <span class="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-black/15 px-2.5 py-1 font-label text-[11px] font-bold">
            <TrendingUp size={14} class="shrink-0" />
            +8% vs yesterday
          </span>
          <span class="whitespace-nowrap font-label text-xs opacity-80">
            - Azeem Studio counter
          </span>
        </div>
      </div>

      {/* 2. This Week - Secondary Card */}
      <div class="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-surface border border-border p-6 lg:col-span-3">
        <div class="flex items-center justify-between">
          <span class="font-display text-sm font-medium text-text-muted">This Week</span>
          <CalendarRange size={20} class="shrink-0 text-text-muted" />
        </div>

        <div class="flex items-baseline gap-2 py-3">
          {/* Amount text-3xl kiya taake primary se thoda chota lage */}
          <span class="font-display text-3xl font-bold leading-none tracking-tight text-text">
            {stats.week.toLocaleString()}
          </span>
          <span class="font-display text-base text-text-muted">Rs</span>
        </div>

        <div class="flex items-center gap-2 whitespace-nowrap font-label text-xs text-text-muted">
          <History size={16} class="shrink-0" />
          14 transactions logged
        </div>
      </div>

      {/* 3. This Month - Secondary Card */}
      <div class="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-surface border border-border p-6 lg:col-span-4">
        <div class="flex items-center justify-between">
          <span class="font-display text-sm font-medium text-text-muted">This Month</span>
          <CalendarDays size={20} class="shrink-0 text-text-muted" />
        </div>

        <div class="flex items-baseline gap-2 py-3">
          <span class="font-display text-3xl font-bold leading-none tracking-tight text-text">
            {stats.month.toLocaleString()}
          </span>
          <span class="font-display text-base text-text-muted">Rs</span>
        </div>

        <div class="flex items-center gap-2 whitespace-nowrap font-label text-xs text-text-muted">
          <BarChart3 size={16} class="shrink-0" />
          48 transactions in Oct
        </div>
      </div>

    </div>
  )
}
