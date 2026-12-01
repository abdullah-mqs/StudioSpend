import { Plus } from "@lucide/solid"

export default function DashboardHeader() {
  return (
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-6">
      <div class="flex flex-col gap-1">
        {/* 1. text-2xl lagaya taake heading bari aur clear lage, tracking-tight se premium look aayegi */}
        <h1 class="font-display text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Dashboard
        </h1>
        {/* 2. text-sm lagaya taake description heading se choti lage */}
        <p class="font-body text-sm text-text-muted">
          Overview of your daily and periodic expenditure
        </p>
      </div>

      <div class="flex items-center gap-3">

        {/* 4. Add Expense Button: text-sm aur hover effect fix kiya */}
        <button class="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-display text-sm font-bold text-neutral shadow-[0_0_24px_rgba(0,229,153,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,229,153,0.5)] cursor-pointer">
          <Plus size={20} />
          Add Expense
        </button>
      </div>
    </div>
  )
}
