import { For } from "solid-js"
import { Pencil, Trash2 } from "@lucide/solid"
import { filteredExpenses } from "../../store/expenses"
import { setExpenseToEdit, setIsEditModalOpen, setExpenseToDelete, setIsDeleteModalOpen } from "../../store/modals"

export default function ExpensesTable() {
  return (
    // 1. Border add kiya aur padding thodi set ki
    <section class="flex h-full min-h-0 flex-col rounded-2xl bg-surface border border-border p-2 md:p-4">

      {/* Sirf yeh div scroll hoga. 'overflow-auto' lagaya taake agar screen choti ho toh horizontal scroll bhi aaye */}
      <div class="min-h-0 flex-1 overflow-auto custom-scrollbar">
        <table class="w-full min-w-200 text-left border-collapse">

          {/* 2. Sticky Header: Background, Border aur Blur effect diya */}
          <thead class="sticky top-0 z-10 bg-surface/95 backdrop-blur-sm border-b border-border">
            <tr class="font-label text-xs uppercase tracking-wider text-text-muted">
              <th class="px-4 py-3 font-semibold">Date & Time</th>
              <th class="px-4 py-3 font-semibold">Item & Purpose</th>
              <th class="px-4 py-3 font-semibold">Category</th>
              <th class="px-4 py-3 font-semibold">Payment</th>
              <th class="px-4 py-3 font-semibold text-right">Amount</th>
              <th class="px-4 py-3 font-semibold text-center">Actions</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-border/50">
            <For each={filteredExpenses()}>
              {(e) => (
                <tr class="group transition-colors hover:bg-surface-2/60">

                  {/* Date & Time */}
                  <td class="whitespace-nowrap px-4 py-3.5">
                    <div class="flex flex-col">
                      <span class="font-body text-sm font-medium text-text">{e.date}</span>
                      <span class="font-label text-xs text-text-muted mt-0.5">{e.time}</span>
                    </div>
                  </td>

                  {/* Item & Purpose - 'min-w-' fix kiya */}
                  <td class="min-w-50 px-4 py-3.5">
                    <div class="flex flex-col">
                      <span class="font-body text-sm font-medium text-text group-hover:text-primary transition-colors">{e.title}</span>
                      <span class="font-label text-xs text-text-muted mt-0.5">{e.subtitle}</span>
                    </div>
                  </td>

                  {/* Category Badge */}
                  <td class="whitespace-nowrap px-4 py-3.5">
                    <span class="rounded-md bg-primary/10 border border-primary/20 px-2.5 py-1 font-label text-[11px] font-bold text-primary">
                      {e.category}
                    </span>
                  </td>

                  {/* Payment Method */}
                  <td class="whitespace-nowrap px-4 py-3.5 font-label text-xs text-text-muted">
                    {e.payment}
                  </td>

                  {/* Amount */}
                  <td class="whitespace-nowrap px-4 py-3.5 text-right font-display text-sm font-bold text-text">
                    Rs. {e.amount.toLocaleString()}
                  </td>

                  {/* Actions */}
                  <td class="whitespace-nowrap px-4 py-3.5 text-center">
                    <div class="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button class="cursor-pointer flex h-8 w-8 items-center justify-center rounded-lg bg-surface hover:bg-surface-2 text-text-muted hover:text-primary transition-all"
                        onClick={() => {
                          setExpenseToEdit(e);
                          setIsEditModalOpen(true);
                        }}>
                        <Pencil size={15} />
                      </button>
                      <button class="cursor-pointer flex h-8 w-8 items-center justify-center rounded-lg bg-surface hover:bg-danger-bg text-text-muted hover:text-danger transition-all"
                        onClick={() => {
                          setExpenseToDelete(e);
                          setIsDeleteModalOpen(true);
                        }}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>

                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>

    </section>
  )
}
