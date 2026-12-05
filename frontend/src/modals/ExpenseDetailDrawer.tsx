import { Show } from "solid-js";
import { X, Receipt, Trash2 } from "@lucide/solid";
import { selectedExpense, setSelectedExpense } from "../store/ModalState";
import { expenseCategories } from "../store/ExpensesState";

export default function ExpenseDetailDrawer() {
  return (
    <Show when={selectedExpense()}>
      {(expense) => (
        <>
          {/* Dark Backdrop */}
          <div
            class="fixed inset-0 z-40 bg-scrim/50 animate-in fade-in duration-300"
            onClick={() => setSelectedExpense(null)}
          />

          {/* Drawer */}
          <div class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container border-l border-outline-variant shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

            {/* Header */}
            <header class="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-surface-low shrink-0">
              <div>
                <h2 class="font-display text-title-md text-on-surface">Expense Details</h2>
                <p class="font-sans text-body-sm text-on-surface-variant mt-0.5">
                  {expense().spent_on} at {expense().time}
                </p>
              </div>
              <button
                onClick={() => setSelectedExpense(null)}
                class="p-2 rounded-lg text-on-surface-variant hover:bg-surface-high hover:text-on-surface transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </header>

            {/* Body - Details */}
            <div class="flex-1 overflow-auto p-6 flex flex-col gap-6">

              {/* Amount Highlight */}
              <div class="flex flex-col items-center justify-center p-6 bg-surface-high border border-outline-variant rounded-xl">
                <span class="font-sans text-label-sm text-on-surface-variant mb-1">Total Amount</span>
                <span class="font-display text-display-lg text-error font-bold tabular-nums">
                  Rs {expense().amount.toLocaleString()}
                </span>
              </div>

              {/* Data List */}
              <div class="flex flex-col gap-4">
                <div class="flex flex-col gap-1">
                  <span class="font-sans text-label-sm text-on-surface-variant">Title</span>
                  <span class="font-sans text-body-md text-on-surface font-medium">{expense().title}</span>
                </div>

                <div class="flex flex-col gap-1">
                  <span class="font-sans text-label-sm text-on-surface-variant">Category</span>
                  <span class="font-sans text-body-md text-on-surface">
                    {expenseCategories.find(c => c.id === expense().category_id)?.name || "Unknown"}
                  </span>
                </div>

                <div class="flex flex-col gap-1">
                  <span class="font-sans text-label-sm text-on-surface-variant">Payment Method</span>
                  <span class="font-sans text-body-md text-on-surface capitalize">{expense().payment_method}</span>
                </div>

                <div class="flex flex-col gap-1">
                  <span class="font-sans text-label-sm text-on-surface-variant">Description</span>
                  <span class="font-sans text-body-sm text-on-surface-variant">
                    {expense().description || "No description provided."}
                  </span>
                </div>

                <div class="flex flex-col gap-1">
                  <span class="font-sans text-label-sm text-on-surface-variant">Comment / Notes</span>
                  <span class="font-sans text-body-sm text-on-surface-variant">
                    {expense().comment || "No comments."}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer class="px-6 py-5 border-t border-outline-variant bg-surface-low flex flex-col gap-4 shrink-0">
              <button
                onClick={() => console.log("Require Password to Delete")}
                class="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-error-container/20 border border-error/30 text-error font-sans text-label-lg hover:bg-error-container/40 transition-colors cursor-pointer"
              >
                <Trash2 size={18} />
                <span>Delete Expense</span>
              </button>
            </footer>

          </div>
        </>
      )}
    </Show>
  );
}
