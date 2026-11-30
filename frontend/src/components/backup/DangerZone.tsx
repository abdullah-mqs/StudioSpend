import { TriangleAlert, Trash2 } from "@lucide/solid"

export default function DangerZone() {
  return (
    // Red border aur halka sa red background diya taake yeh card alag nazar aaye
    <div class="flex flex-col rounded-2xl bg-danger-bg border border-danger/20 p-6 w-full">

      {/* Header */}
      <div class="mb-4 flex items-start justify-between border-b border-danger/10 pb-4">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-danger/10 text-danger border border-danger/20">
            <TriangleAlert size={20} />
          </div>
          <div class="flex flex-col">
            <h2 class="font-display text-lg font-semibold text-danger">Danger Zone</h2>
            <p class="font-body text-xs text-danger/70 mt-0.5">Irreversible storage operations</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div class="flex flex-col gap-2 mb-6">
        <h3 class="font-display text-sm font-semibold text-text">Reset Expense Data</h3>
        <p class="font-body text-sm text-text-muted leading-relaxed">
          Erase all expense records from SQLite. Studio name and print preferences will remain intact.
        </p>
      </div>

      {/* Footer Action */}
      <div class="mt-auto pt-4 border-t border-danger/10 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Warning Text */}
        <span class="font-label text-[10px] font-bold uppercase tracking-wider text-danger/60">
          No Cloud Undo
        </span>

        {/* Destructive Button */}
        <button
          // onClick={() => confirm("Kya waqai reset karna hai?")} // Baad mein logic lagayenge
          class="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-danger px-5 py-2.5 font-display text-sm font-bold text-white shadow-[0_4px_16px_rgba(248,113,113,0.3)] transition-all hover:-translate-y-0.5 hover:bg-danger/90 hover:shadow-[0_6px_20px_rgba(248,113,113,0.4)]"
        >
          <Trash2 size={18} />
          Reset Database
        </button>
      </div>

    </div>
  )
}
