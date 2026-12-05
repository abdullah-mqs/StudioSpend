import { For, Show } from "solid-js";
import { Receipt, CheckCircle2, Trash2 } from "@lucide/solid";
import { tempExpenses, setTempExpenses, setExpenses, expenseCategories } from "../../store/ExpensesState";
import { swal } from "../../lib/swal";

export default function CurrentExpenses() {
  const removeItem = (id: string) => {
    setTempExpenses(prev => prev.filter(e => e.id !== id));
  };

  const total = () => tempExpenses().reduce((sum, e) => sum + e.amount, 0);

  const saveToDatabase = () => {
    if (tempExpenses().length === 0) return;
    setExpenses(prev => [...tempExpenses(), ...prev]);
    setTempExpenses([]);
    swal.fire({ toast: true, position: "top-end", icon: "success", title: "All expenses saved successfully!", showConfirmButton: false, timer: 3000 });
  };

  return (
    <section class="bg-surface-container border border-outline-variant rounded-xl flex flex-col flex-1 min-h-0 overflow-hidden">
      <header class="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-low shrink-0">
        <div class="flex items-center gap-2">
          <Receipt size={18} class="text-primary" />
          <h2 class="font-display text-title-md text-on-surface">Temporary Expenses</h2>
        </div>
        <span class="font-sans text-label-md text-on-surface-variant">{tempExpenses().length} entries</span>
      </header>

      <div class="flex-1 overflow-auto">
        <table class="w-full text-left border-collapse">
          <thead class="sticky top-0 z-10 shadow-sm">
            <tr>
              <th class="bg-surface-low px-6 py-3 font-sans text-label-lg text-on-surface-variant border-b border-outline-variant">Expense</th>
              <th class="bg-surface-low px-6 py-3 font-sans text-label-lg text-on-surface-variant border-b border-outline-variant">Category</th>
              <th class="bg-surface-low px-6 py-3 font-sans text-label-lg text-on-surface-variant border-b border-outline-variant text-right">Amount</th>
              <th class="bg-surface-low px-6 py-3 font-sans text-label-lg text-on-surface-variant border-b border-outline-variant text-center">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-outline-variant">
            <Show when={tempExpenses().length === 0}>
              <tr>
                <td colspan="4" class="px-6 py-10 text-center text-on-surface-variant font-sans text-body-md">Koi temporary expense nahi hai.</td>
              </tr>
            </Show>
            <For each={tempExpenses()}>
              {(expense) => {
                const catName = expenseCategories.find(c => c.id === expense.category_id)?.name || "Unknown";
                return (
                  <tr class="hover:bg-surface-container-high transition-colors group">
                    <td class="px-6 py-4">
                      <p class="text-title-md text-on-surface font-medium">{expense.title}</p>
                      <Show when={expense.description || expense.comment}>
                        <p class="text-body-sm text-on-surface-variant mt-0.5">
                          {expense.description} {expense.comment ? `(${expense.comment})` : ""}
                        </p>
                      </Show>
                    </td>
                    <td class="px-6 py-4 text-body-md text-on-surface-variant">
                      <span class="inline-flex px-2.5 py-1 rounded-md bg-surface-high border border-outline-variant">{catName}</span>
                    </td>
                    <td class="px-6 py-4 text-right font-mono text-title-md text-error font-bold tabular-nums">Rs {expense.amount.toLocaleString()}</td>
                    <td class="px-6 py-4 text-center">
                      <button onClick={() => removeItem(expense.id)} class="p-2 rounded-lg bg-surface-high border border-outline-variant text-on-surface-variant hover:bg-error-container hover:text-error hover:border-error/30 transition-colors cursor-pointer" title="Remove">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              }}
            </For>
          </tbody>
        </table>
      </div>

      <footer class="px-6 py-4 border-t border-outline-variant bg-surface-low shrink-0 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-col">
          <span class="font-sans text-label-md text-on-surface-variant font-medium">Total Pending</span>
          <span class="font-display text-headline-md text-error font-bold tabular-nums">Rs {total().toLocaleString()}</span>
        </div>
        <button onClick={saveToDatabase} disabled={tempExpenses().length === 0} class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-sans text-label-lg hover:bg-primary-container transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">
          <CheckCircle2 size={20} /><span>Save Expenses</span>
        </button>
      </footer>
    </section>
  );
}
