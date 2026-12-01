import { Download, Plus } from "@lucide/solid"
import { setIsAddModalOpen } from "../../store/modals"
export default function ExpensesHeader() {
  return (
    // 1. 'py-6' hata diya kyunke Expenses.tsx mein humne 'gap-4' lagaya hai. Ab double space nahi banega.
    <section class="flex flex-col justify-between gap-5 md:flex-row md:items-center">
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center gap-3">
          {/* 2. text-2xl md:text-3xl fix kiya */}
          <h1 class="font-display text-2xl md:text-3xl font-semibold tracking-tight text-text">
            Expenses
          </h1>
          {/* 3. Badge ko text-xs aur border diya taake alag se nazar aaye */}
          <span class="rounded-full bg-surface-2 border border-border px-3 py-1 font-label text-xs font-medium text-primary">
            November 2024
          </span>
        </div>
        {/* 4. text-sm fix kiya */}
        <p class="max-w-2xl font-body text-sm text-text-muted">
          All recorded studio expenditures, materials, utility logs & staff overheads
        </p>
      </div>

      <div class="flex shrink-0 items-center gap-3">
        {/* 5. Export Button: text-sm fix kiya */}
        <button class="cursor-pointer flex items-center gap-2 rounded-xl bg-surface-2 px-4 py-2.5 font-display text-sm font-semibold text-text transition-all hover:bg-border">
          <Download size={18} /> Export CSV
        </button>

        {/* 6. Add Button: onClick waisa hi hai, bas design polish kiya aur extra '+' text hata diya */}
        <button class=" cursor-pointer flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-display text-sm font-bold text-neutral shadow-[0_0_24px_rgba(0,229,153,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,229,153,0.5)]"

          onClick={() => {
            setIsAddModalOpen(true);
          }}
        >
          <Plus size={20} /> Add New Expense
        </button>
      </div>
    </section>
  )
}
