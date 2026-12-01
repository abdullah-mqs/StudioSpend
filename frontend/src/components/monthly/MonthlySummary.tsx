import { FileText, Printer, CheckCircle2 } from "@lucide/solid"

export default function MonthlySummary() {
  return (
    // Root: 'justify-between' hata diya, sirf 'flex flex-col' rakha.
    // 'lg:col-span-5' bhi hata diya kyunke yeh parent grid handle kar raha hai.
    <div class="flex h-full flex-col overflow-hidden rounded-2xl bg-surface border border-border p-6">

      {/* 1. Scrollable Top Section */}
      {/* flex-1 min-h-0 overflow-y-auto lagaya taake bachi hui jagah le aur scroll ho sake */}
      <div class="flex-1 min-h-0 overflow-y-auto pr-2 custom-scrollbar">

        {/* Header */}
        <div class="mb-6 flex items-center justify-between border-b border-border pb-4">
          <div class="flex items-center gap-2">
            <FileText size={20} class="text-primary" />
            <h2 class="font-display text-lg font-semibold text-text">Report Summary</h2>
          </div>
          <span class="rounded-md bg-primary/10 px-2 py-1 font-label text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/20">
            Generated
          </span>
        </div>

        {/* Main Total */}
        <div class="flex flex-col gap-1 mb-6">
          <span class="font-body text-sm font-medium text-text-muted">Grand Total Expense</span>
          <div class="flex items-baseline gap-2">
            <span class="font-display text-4xl font-bold tracking-tight text-text">
              74,500
            </span>
            <span class="font-display text-xl font-medium text-text-muted">Rs</span>
          </div>
        </div>

        {/* Meta Details Grid */}
        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="flex flex-col gap-1 rounded-xl bg-background border border-border p-3">
            <span class="font-label text-xs text-text-muted">Total Entries</span>
            <span class="font-display text-sm font-bold text-text">42 Transactions</span>
          </div>
          <div class="flex flex-col gap-1 rounded-xl bg-background border border-border p-3">
            <span class="font-label text-xs text-text-muted">Avg / Entry</span>
            <span class="font-display text-sm font-bold text-text">Rs. 1,773</span>
          </div>
        </div>

        {/* Bullet Points */}
        <ul class="flex flex-col gap-2.5 mb-2"> {/* mb-6 se mb-2 kar diya */}
          <li class="flex items-start gap-2 text-sm text-text-muted">
            <CheckCircle2 size={16} class="shrink-0 text-primary mt-0.5" />
            <span>All 42 vouchers are verified and reconciled.</span>
          </li>
          <li class="flex items-start gap-2 text-sm text-text-muted">
            <CheckCircle2 size={16} class="shrink-0 text-primary mt-0.5" />
            <span>No pending or unclassified expenses.</span>
          </li>
        </ul>

      </div>

      {/* 2. Fixed Footer Section */}
      {/* 'shrink-0' aur 'mt-auto' lagaya taake yeh hamesha neeche rahe aur scroll na ho */}
      <div class="shrink-0 pt-4 border-t border-border mt-4">
        <button class="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-surface-2 border border-border py-3 font-display text-sm font-semibold text-text transition-all hover:bg-border hover:text-primary">
          <Printer size={18} />
          Print Detailed Slip
        </button>
        <p class="mt-3 text-center font-label text-[10px] text-text-dim uppercase tracking-wider">
          Azeem Studio • Powered by StudioSpend
        </p>
      </div>

    </div>
  )
}
