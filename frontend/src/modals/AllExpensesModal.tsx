import { Show, For, createSignal } from "solid-js";
import { X, List, Calendar, RefreshCw, Search, Eye } from "@lucide/solid"; // Eye import kiya
import { isAllExpensesOpen, setIsAllExpensesOpen, setSelectedExpense } from "../store/ModalState";
import { expenses, expenseCategories } from "../store/ExpensesState";
import ExpenseDetailDrawer from "./ExpenseDetailDrawer";

export default function AllExpensesModal() {
  const todayStr = new Date().toISOString().split("T")[0];

  const [filterDate, setFilterDate] = createSignal(todayStr);
  const [appliedDate, setAppliedDate] = createSignal(todayStr);
  const [searchQuery, setSearchQuery] = createSignal("");
  const [isRefreshing, setIsRefreshing] = createSignal(false);

  const needsRefresh = () => filterDate() !== appliedDate();

  const filteredExpenses = () => {
    let list = expenses();

    if (appliedDate()) {
      list = list.filter(e => e.spent_on === appliedDate());
    }

    const query = searchQuery().trim().toLowerCase();
    if (query) {
      list = list.filter(e => {
        const catName = expenseCategories.find(c => c.id === e.category_id)?.name.toLowerCase() || "";
        return e.title.toLowerCase().includes(query) ||
          e.description.toLowerCase().includes(query) ||
          e.payment_method.toLowerCase().includes(query) ||
          catName.includes(query) ||
          e.amount.toString().includes(query);
      });
    }

    return list;
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setAppliedDate(filterDate());
      setIsRefreshing(false);
    }, 400);
  };

  const totalFiltered = () => filteredExpenses().reduce((sum, e) => sum + e.amount, 0);

  return (
    <Show when={isAllExpensesOpen()}>
      <div
        class="fixed inset-0 z-50 bg-scrim/70 flex items-center justify-center p-4 animate-in fade-in duration-200"
        onClick={() => setIsAllExpensesOpen(false)}
      >
        <div
          class="w-full max-w-5xl h-[85vh] bg-surface-container border border-outline-variant rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <header class="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-surface-low shrink-0">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <List size={18} />
              </div>
              <div>
                <h2 class="font-display text-title-md text-on-surface">All Expenses History</h2>
                <p class="font-sans text-body-sm text-on-surface-variant">View and manage your past expenses</p>
              </div>
            </div>

            <button
              onClick={() => setIsAllExpensesOpen(false)}
              class="p-2 rounded-lg text-on-surface-variant hover:bg-surface-high hover:text-on-surface transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </header>

          {/* Toolbar */}
          <div class="flex flex-wrap items-center gap-3 px-6 py-4 border-b border-outline-variant bg-surface-container shrink-0">
            <div class="relative flex items-center">
              <Calendar size={16} class="absolute left-3 text-on-surface-variant pointer-events-none" />
              <input
                type="date"
                value={filterDate()}
                onChange={(e) => setFilterDate(e.currentTarget.value)}
                class="pl-9 pr-3 py-2 rounded-lg bg-surface-high border border-outline-variant text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
              />
            </div>

            <button
              onClick={handleRefresh}
              class={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 cursor-pointer
                ${needsRefresh()
                  ? "bg-warning text-on-warning border-warning shadow-[0_0_12px_rgba(245,158,11,0.4)] animate-pulse"
                  : "bg-surface-high border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-highest"
                }
              `}
            >
              <RefreshCw size={16} class={isRefreshing() ? "animate-spin" : ""} />
              <span class="font-sans text-label-md font-medium">
                {needsRefresh() ? "Apply Date" : "Refresh"}
              </span>
            </button>

            <div class="relative flex items-center w-72">
              <Search size={16} class="absolute left-3 text-on-surface-variant pointer-events-none" />
              <input
                type="text"
                value={searchQuery()}
                onInput={(e) => setSearchQuery(e.currentTarget.value)}
                placeholder="Search history..."
                class="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-high border border-outline-variant text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>

            <span class="ml-auto font-sans text-label-sm text-on-surface-variant">
              Showing <strong class="text-on-surface">{filteredExpenses().length}</strong> expenses
            </span>
          </div>

          {/* Table Area */}
          <div class="flex-1 overflow-auto">
            <table class="w-full text-left border-collapse">
              <thead class="sticky top-0 z-10 shadow-sm">
                <tr>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant w-24">Time</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Expense</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Category</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Method</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-right">Amount</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-center w-24">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-outline-variant">
                <Show when={filteredExpenses().length === 0}>
                  <tr>
                    <td colspan="6" class="px-6 py-12 text-center text-on-surface-variant font-sans text-body-md">
                      No expenses found for this filter.
                    </td>
                  </tr>
                </Show>
                <For each={filteredExpenses()}>
                  {(expense) => {
                    const catName = expenseCategories.find(c => c.id === expense.category_id)?.name || "Unknown";
                    return (
                      <tr class="hover:bg-surface-container-high transition-colors group">
                        <td class="px-6 py-3 font-mono text-mono-md text-on-surface-variant tabular-nums">
                          {expense.time}
                        </td>
                        <td class="px-6 py-3">
                          <p class="text-body-md text-on-surface font-medium">{expense.title}</p>
                          <Show when={expense.description}>
                            <p class="text-body-sm text-on-surface-variant mt-0.5">{expense.description}</p>
                          </Show>
                        </td>
                        <td class="px-6 py-3 text-body-sm text-on-surface-variant">
                          <span class="inline-flex px-2 py-0.5 rounded bg-surface-high border border-outline-variant">
                            {catName}
                          </span>
                        </td>
                        <td class="px-6 py-3 text-body-sm text-on-surface-variant capitalize">
                          {expense.payment_method}
                        </td>
                        <td class="px-6 py-3 text-right font-mono text-mono-md text-error font-medium tabular-nums">
                          Rs {expense.amount.toLocaleString()}
                        </td>
                        <td class="px-6 py-3 text-center">
                          {/* Naya View Button */}
                          <button
                            onClick={() => setSelectedExpense(expense)}
                            class="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                          >
                            <Eye size={16} />
                            <span class="text-label-sm font-medium">View</span>
                          </button>
                        </td>
                      </tr>
                    );
                  }}
                </For>
              </tbody>
            </table>
          </div>

          {/* Modal Footer with Total */}
          <div class="px-6 py-3 border-t border-outline-variant bg-surface-low shrink-0 flex items-center justify-between">
            <span class="font-sans text-label-md text-on-surface-variant font-medium">Total (Filtered)</span>
            <span class="font-display text-title-md text-error font-bold tabular-nums">
              Rs {totalFiltered().toLocaleString()}
            </span>
          </div>

          {/* Expense Detail Drawer */}
          <ExpenseDetailDrawer />

        </div>
      </div>
    </Show>
  );
}
