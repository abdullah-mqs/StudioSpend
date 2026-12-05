import { Show, For, createSignal } from "solid-js";
import { X, List, Calendar, RefreshCw, Eye, Search } from "@lucide/solid";
import { isAllSalesOpen, setIsAllSalesOpen, setSelectedSale } from "../store/ModalState";
import { completedSales } from "../store/SalesState";
import SaleDetailDrawer from "./SaleDetailDrawer";

export default function AllSalesModal() {
  const todayStr = new Date().toISOString().split("T")[0];

  // filterDate = input mein kya select hai
  // appliedDate = jo date abhi list par apply hai
  const [filterDate, setFilterDate] = createSignal(todayStr);
  const [appliedDate, setAppliedDate] = createSignal(todayStr);

  const [searchQuery, setSearchQuery] = createSignal("");
  const [isRefreshing, setIsRefreshing] = createSignal(false);

  // Check if date changed but not refreshed yet
  const needsRefresh = () => filterDate() !== appliedDate();

  // Filtering Logic (Date + Search)
  const filteredSales = () => {
    let sales = completedSales();

    // 1. Date Filter (Applied date ke hisaab se)
    if (appliedDate()) {
      sales = sales.filter(s => s.date === appliedDate());
    }

    // 2. Search Filter (Invoice ID ya Time)
    const query = searchQuery().trim().toLowerCase();
    if (query) {
      sales = sales.filter(s =>
        s.id.toLowerCase().includes(query) ||
        s.time.toLowerCase().includes(query)
      );
    }

    return sales;
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Fake loading animation
    setTimeout(() => {
      setAppliedDate(filterDate()); // Ab date apply hogi
      setIsRefreshing(false);
    }, 400);
  };

  return (
    <Show when={isAllSalesOpen()}>
      <div
        class="fixed inset-0 z-50 bg-scrim/70 flex items-center justify-center p-4 animate-in fade-in duration-200"
        onClick={() => setIsAllSalesOpen(false)}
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
                <h2 class="font-display text-title-md text-on-surface">All Sales</h2>
                <p class="font-sans text-body-sm text-on-surface-variant">View and manage your past transactions</p>
              </div>
            </div>

            <button
              onClick={() => setIsAllSalesOpen(false)}
              class="p-2 rounded-lg text-on-surface-variant hover:bg-surface-high hover:text-on-surface transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </header>

          {/* Toolbar */}
          <div class="flex flex-wrap items-center gap-3 px-6 py-4 border-b border-outline-variant bg-surface-container shrink-0">

            {/* Date Input */}
            <div class="relative flex items-center">
              <Calendar size={16} class="absolute left-3 text-on-surface-variant pointer-events-none" />
              <input
                type="date"
                value={filterDate()}
                onChange={(e) => setFilterDate(e.currentTarget.value)}
                class="pl-9 pr-3 py-2 rounded-lg bg-surface-high border border-outline-variant text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
              />
            </div>

            {/* Smart Refresh Button */}
            <button
              onClick={handleRefresh}
              class={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 cursor-pointer
                ${needsRefresh()
                  ? "bg-warning text-on-warning border-warning shadow-[0_0_12px_rgba(245,158,11,0.4)] animate-pulse"
                  : "bg-surface-high border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-highest hover:border-outline"
                }
              `}
            >
              <RefreshCw size={16} class={isRefreshing() ? "animate-spin" : ""} />
              <span class="font-sans text-label-md font-medium">
                {needsRefresh() ? "Apply Date" : "Refresh"}
              </span>
            </button>

            {/* Search Input (Time & Invoice) */}
            <div class="relative flex items-center w-72">
              <Search size={16} class="absolute left-3 text-on-surface-variant pointer-events-none" />
              <input
                type="text"
                value={searchQuery()}
                onInput={(e) => setSearchQuery(e.currentTarget.value)}
                placeholder="Search by time or invoice #..."
                class="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-high border border-outline-variant text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>

            <span class="ml-auto font-sans text-label-sm text-on-surface-variant">
              Showing <strong class="text-on-surface">{filteredSales().length}</strong> sales
            </span>
          </div>

          {/* Table Area */}
          <div class="flex-1 overflow-auto">
            <table class="w-full text-left border-collapse">
              <thead class="sticky top-0 z-10 shadow-sm">
                <tr>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Invoice #</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Time</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-center">Items</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Method</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-right">Total</th>
                  <th class="bg-surface-low px-6 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-center">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-outline-variant">
                <Show when={filteredSales().length === 0}>
                  <tr>
                    <td colspan="6" class="px-6 py-12 text-center text-on-surface-variant font-sans text-body-md">
                      No sales found for this filter.
                    </td>
                  </tr>
                </Show>
                <For each={filteredSales()}>
                  {(sale) => (
                    <tr class="hover:bg-surface-container-high transition-colors group">
                      <td class="px-6 py-3 font-mono text-mono-md text-on-surface font-medium">
                        {sale.id}
                      </td>
                      <td class="px-6 py-3 font-sans text-body-sm text-on-surface-variant">
                        {sale.time}
                      </td>
                      <td class="px-6 py-3 text-center">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-high border border-outline-variant text-label-sm text-on-surface">
                          {sale.items.length} items
                        </span>
                      </td>
                      <td class="px-6 py-3 font-sans text-body-sm text-on-surface-variant">
                        {sale.method}
                      </td>
                      <td class="px-6 py-3 text-right font-mono text-mono-md text-success font-medium tabular-nums">
                        Rs {sale.total.toLocaleString()}
                      </td>
                      <td class="px-6 py-3 text-center">
                        <button
                          onClick={() => setSelectedSale(sale)}
                          class="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                        >
                          <Eye size={16} />
                          <span class="text-label-sm font-medium">View</span>
                        </button>
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>

          {/* Sale Detail Drawer */}
          <SaleDetailDrawer />

        </div>
      </div>
    </Show>
  );
}
