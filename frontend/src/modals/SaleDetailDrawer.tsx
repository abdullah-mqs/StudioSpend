import { Show, For } from "solid-js";
import { X, Receipt, Trash2 } from "@lucide/solid";
import { selectedSale, setSelectedSale } from "../store/ModalState";

export default function SaleDetailDrawer() {
  return (
    <Show when={selectedSale()}>
      {(sale) => (
        <>
          {/* Dark Backdrop */}
          <div
            class="fixed inset-0 z-40 bg-scrim/50 animate-in fade-in duration-300"
            onClick={() => setSelectedSale(null)}
          />

          {/* Drawer */}
          <div class="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container border-l border-outline-variant shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

            {/* Header */}
            <header class="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-surface-low shrink-0">
              <div>
                <h2 class="font-display text-title-md text-on-surface">{sale().id}</h2>
                <p class="font-sans text-body-sm text-on-surface-variant mt-0.5">
                  {sale().date} at {sale().time}
                </p>
              </div>
              <button
                onClick={() => setSelectedSale(null)}
                class="p-2 rounded-lg text-on-surface-variant hover:bg-surface-high hover:text-on-surface transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </header>

            {/* Body - Items List */}
            <div class="flex-1 overflow-auto p-6 flex flex-col gap-4">
              <h3 class="font-sans text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">
                Items Purchased
              </h3>

              <For each={sale().items}>
                {(item) => (
                  <div class="flex items-start justify-between p-3 rounded-lg bg-surface-high border border-outline-variant">
                    <div class="flex flex-col gap-1">
                      <span class="font-sans text-body-md text-on-surface font-medium">{item.item.name}</span>
                      <span class="font-mono text-xs text-on-surface-variant">
                        {item.qty} x Rs {item.rate.toLocaleString()}
                      </span>
                    </div>
                    <span class="font-mono text-mono-md text-on-surface tabular-nums">
                      Rs {(item.qty * item.rate).toLocaleString()}
                    </span>
                  </div>
                )}
              </For>
            </div>

            {/* Footer */}
            <footer class="px-6 py-5 border-t border-outline-variant bg-surface-low flex flex-col gap-4 shrink-0">
              <div class="flex items-center justify-between">
                <span class="font-sans text-label-sm text-on-surface-variant">Payment Method</span>
                <span class="font-sans text-label-md text-on-surface bg-surface-high px-2 py-1 rounded border border-outline-variant">
                  {sale().method}
                </span>
              </div>

              <div class="flex items-center justify-between pb-4 border-b border-outline-variant">
                <span class="font-sans text-title-md text-on-surface font-semibold">Grand Total</span>
                <span class="font-display text-headline-md text-success font-bold tabular-nums">
                  Rs {sale().total.toLocaleString()}
                </span>
              </div>

              {/* Delete Button (Sudo Mode will go here later) */}
              <button
                onClick={() => console.log("Require Password to Delete")}
                class="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-error-container/20 border border-error/30 text-error font-sans text-label-lg hover:bg-error-container/40 transition-colors cursor-pointer"
              >
                <Trash2 size={18} />
                <span>Delete Sale (Requires Password)</span>
              </button>
            </footer>

          </div>
        </>
      )}
    </Show>
  );
}
