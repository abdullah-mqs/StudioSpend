import { Show, createSignal, createEffect } from "solid-js"
import { X, Pencil } from "@lucide/solid"
import { isEditModalOpen, setIsEditModalOpen, expenseToEdit, setExpenseToEdit } from "../store/modals"
import { updateExpense, categories } from "../store/expenses"

export default function EditExpenseModal() {
  // Form ki local state
  const [title, setTitle] = createSignal("")
  const [amount, setAmount] = createSignal("")
  const [category, setCategory] = createSignal("Print Media")
  const [payment, setPayment] = createSignal("Cash")

  // FIX: SolidJS 2.0 ka naya 2-argument wala createEffect
  createEffect(
    () => expenseToEdit(),
    (exp) => {
      if (exp) {
        setTitle(exp.title)
        setAmount(exp.amount.toString())
        setCategory(exp.category)
        setPayment(exp.payment)
      }
    }
  )

  const closeModal = () => {
    setIsEditModalOpen(false)
    setExpenseToEdit(null)
  }

  const handleSubmit = (e: Event) => {
    e.preventDefault()
    const exp = expenseToEdit()
    if (!exp || !title().trim() || !amount()) return

    updateExpense({
      ...exp,
      title: title(),
      amount: Number(amount()),
      category: category(),
      payment: payment(),
    })

    closeModal()
  }

  return (
    <Show when={isEditModalOpen()}>
      <div
        class="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={closeModal}
      >
        <div
          class="w-full max-w-md flex flex-col overflow-hidden rounded-2xl bg-surface border border-border shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div class="flex items-center justify-between border-b border-border p-5 bg-surface-2/50">
            <div class="flex items-center gap-2.5">
              <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Pencil size={16} />
              </div>
              <h2 class="font-display text-lg font-semibold text-text">Edit Expense</h2>
            </div>
            <button
              onClick={closeModal}
              class="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-2 hover:text-danger transition-all"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} class="flex flex-col p-5 gap-4">
            <div class="flex flex-col gap-1.5">
              <label class="font-label text-xs font-medium text-text-muted">Expense Title</label>
              <input
                type="text"
                value={title()}
                onInput={(e) => setTitle(e.currentTarget.value)}
                required
                class="w-full h-11 rounded-xl bg-surface-2 border border-border px-4 font-body text-sm text-text placeholder:text-text-dim focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="font-label text-xs font-medium text-text-muted">Amount (PKR)</label>
              <input
                type="number"
                value={amount()}
                onInput={(e) => setAmount(e.currentTarget.value)}
                required
                min="1"
                class="w-full h-11 rounded-xl bg-surface-2 border border-border px-4 font-display text-sm font-semibold text-text placeholder:text-text-dim focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="flex flex-col gap-1.5">
                <label class="font-label text-xs font-medium text-text-muted">Category</label>
                <select
                  value={category()}
                  onChange={(e) => setCategory(e.currentTarget.value)}
                  class="w-full h-11 rounded-xl bg-surface-2 border border-border px-3 font-body text-sm text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer"
                >
                  {categories.filter(c => c !== "All").map((c) => (
                    <option value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div class="flex flex-col gap-1.5">
                <label class="font-label text-xs font-medium text-text-muted">Payment Method</label>
                <select
                  value={payment()}
                  onChange={(e) => setPayment(e.currentTarget.value)}
                  class="w-full h-11 rounded-xl bg-surface-2 border border-border px-3 font-body text-sm text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer"
                >
                  <option value="Cash">Cash</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Bank Transfer (HBL)">Bank Transfer (HBL)</option>
                  <option value="Online Transfer">Online Transfer</option>
                  <option value="Cash Drawer">Cash Drawer</option>
                </select>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-end gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={closeModal}
                class="px-4 py-2.5 rounded-xl font-display text-sm font-medium text-text-muted hover:bg-surface-2 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 font-display text-sm font-bold text-neutral shadow-[0_0_16px_rgba(0,229,153,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(0,229,153,0.4)]"
              >
                Update Expense
              </button>
            </div>
          </form>
        </div>
      </div>
    </Show>
  )
}
