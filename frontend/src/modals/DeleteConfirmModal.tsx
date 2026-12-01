import { Show } from "solid-js"
import { X, Trash2, TriangleAlert } from "@lucide/solid"
import { isDeleteModalOpen, setIsDeleteModalOpen, expenseToDelete, setExpenseToDelete } from "../store/modals"
import { deleteExpense } from "../store/expenses"

export default function DeleteConfirmModal() {
  const closeModal = () => {
    setIsDeleteModalOpen(false)
    setExpenseToDelete(null)
  }

  const handleDelete = () => {
    const exp = expenseToDelete()
    if (exp) {
      deleteExpense(exp.id)
      closeModal()
    }
  }

  return (
    <Show when={isDeleteModalOpen()}>
      {/* Backdrop */}
      <div
        class="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={closeModal}
      >

        {/* Modal Container */}
        <div
          class="w-full max-w-sm flex flex-col overflow-hidden rounded-2xl bg-surface border border-border shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >

          {/* Header */}
          <div class="flex items-center justify-between border-b border-border p-5 bg-danger-bg">
            <div class="flex items-center gap-2.5">
              <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-danger/10 text-danger">
                <Trash2 size={16} />
              </div>
              <h2 class="font-display text-lg font-semibold text-danger">Delete Expense</h2>
            </div>
            <button
              onClick={closeModal}
              class="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-2 hover:text-text transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div class="flex flex-col p-5 gap-4">

            {/* Warning Icon & Text */}
            <div class="flex items-start gap-3">
              <TriangleAlert size={24} class="shrink-0 text-danger mt-0.5" />
              <div class="flex flex-col gap-1">
                <span class="font-display text-sm font-semibold text-text">Are you sure?</span>
                <span class="font-body text-sm text-text-muted leading-relaxed">
                  This action cannot be undone. You are about to permanently delete this expense from the local database.
                </span>
              </div>
            </div>

            {/* Target Item Preview */}
            <div class="rounded-xl border border-border bg-background p-3.5 mt-1">
              <p class="truncate font-body text-sm font-medium text-text">
                {expenseToDelete()?.title}
              </p>
              <div class="mt-1 flex items-center justify-between">
                <span class="font-label text-xs text-text-muted">{expenseToDelete()?.category}</span>
                <span class="font-display text-sm font-bold text-danger">
                  Rs. {expenseToDelete()?.amount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div class="mt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                class="px-4 py-2.5 rounded-xl font-display text-sm font-medium text-text-muted hover:bg-surface-2 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                class="flex items-center gap-2 rounded-xl bg-danger px-6 py-2.5 font-display text-sm font-bold text-white shadow-[0_0_16px_rgba(248,113,113,0.25)] transition-all hover:-translate-y-0.5 hover:bg-danger/90 hover:shadow-[0_0_24px_rgba(248,113,113,0.4)]"
              >
                <Trash2 size={16} />
                Yes, Delete
              </button>
            </div>

          </div>
        </div>
      </div>
    </Show>
  )
}
