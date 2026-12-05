import { For, Show, createSignal } from "solid-js";
import { Trash2, Receipt, CheckCircle2, Minus, Plus, ChevronDown } from "@lucide/solid";
import { currentBill, setCurrentBill, setCompletedSales, type CompletedSale } from "../../store/SalesState";
import { swal } from "../../lib/swal";

export default function CurrentBill() {
  const [paymentMethod, setPaymentMethod] = createSignal("Cash");

  const updateQty = (index: number, change: number) => {
    setCurrentBill(prev => {
      const newBill = [...prev];
      const newQty = newBill[index].qty + change;
      if (newQty <= 0) return newBill.filter((_, i) => i !== index);
      newBill[index] = { ...newBill[index], qty: newQty };
      return newBill;
    });
  };

  const removeItem = (index: number) => {
    setCurrentBill(prev => prev.filter((_, i) => i !== index));
  };

  const total = () => currentBill().reduce((sum, item) => sum + (item.qty * item.rate), 0);

  const handleCompleteSale = () => {
    if (currentBill().length === 0) return;

    const newSale: CompletedSale = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...currentBill()],
      total: total(),
      time: new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split("T")[0],
      method: paymentMethod(), // Yahan method save ho raha hai
    };

    setCompletedSales(prev => [newSale, ...prev]);
    setCurrentBill([]);
    setPaymentMethod("Cash"); // Reset method for next customer

    swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `Sale Completed! Bill: ${newSale.id}`,
      showConfirmButton: false,
      timer: 3000,
    });
  };

  return (
    <section class="bg-surface-container border border-outline-variant rounded-xl flex flex-col flex-1 min-h-0 overflow-hidden mt-6">
      <header class="px-5 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-low shrink-0">
        <div class="flex items-center gap-2">
          <Receipt size={18} class="text-primary" />
          <h2 class="font-display text-title-md text-on-surface">Current Bill</h2>
        </div>
        <span class="font-sans text-label-sm text-on-surface-variant">
          {currentBill().length} Items
        </span>
      </header>

      <div class="flex-1 overflow-auto">
        <table class="w-full text-left border-collapse">
          <thead class="sticky top-0 z-10 shadow-sm">
            <tr>
              <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Item</th>
              <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-center">Qty</th>
              <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-right">Rate</th>
              <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-right">Total</th>
              <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-center">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-outline-variant">
            <Show when={currentBill().length === 0}>
              <tr>
                <td colspan="5" class="px-4 py-8 text-center text-on-surface-variant font-sans text-body-sm">
                  Koi item add nahi kiya gaya. Upar se item add karein.
                </td>
              </tr>
            </Show>
            <For each={currentBill()}>
              {(row, index) => (
                <tr class="hover:bg-surface-container-high transition-colors group">
                  <td class="px-4 py-3">
                    <p class="text-body-md text-on-surface font-medium">{row.item.name}</p>
                    <p class="font-mono text-xs text-on-surface-variant">{row.item.barcode}</p>
                  </td>
                  <td class="px-4 py-3">
                    <div class="flex items-center justify-center gap-2">
                      <button onClick={() => updateQty(index(), -1)} class="p-1 rounded bg-surface-high border border-outline-variant hover:bg-surface-highest cursor-pointer transition-colors">
                        <Minus size={14} />
                      </button>
                      <span class="font-mono text-mono-md text-on-surface tabular-nums w-6 text-center">
                        {row.qty}
                      </span>
                      <button onClick={() => updateQty(index(), 1)} class="p-1 rounded bg-surface-high border border-outline-variant hover:bg-surface-highest cursor-pointer transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-right font-mono text-mono-md text-on-surface-variant tabular-nums">
                    {row.rate.toLocaleString()}
                  </td>
                  <td class="px-4 py-3 text-right font-mono text-mono-md text-on-surface font-medium tabular-nums">
                    {(row.qty * row.rate).toLocaleString()}
                  </td>
                  <td class="px-4 py-3 text-center">
                    <button onClick={() => removeItem(index())} class="inline-flex items-center justify-center p-2 rounded-lg bg-surface-high border border-outline-variant text-on-surface-variant hover:bg-error-container hover:text-error hover:border-error/30 transition-colors cursor-pointer" title="Remove Item">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>

      <footer class="px-5 py-4 border-t border-outline-variant bg-surface-low shrink-0 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-col">
          <span class="font-sans text-label-sm text-on-surface-variant">Grand Total</span>
          <span class="font-display text-headline-md text-success font-bold tabular-nums">
            Rs {total().toLocaleString()}
          </span>
        </div>

        <div class="flex items-center gap-3">
          {/* Payment Method Select */}
          <div class="relative">
            <select
              value={paymentMethod()}
              onChange={(e) => setPaymentMethod(e.currentTarget.value)}
              class="appearance-none rounded-lg bg-surface-high border border-outline-variant pl-3 pr-8 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
            >
              <option value="Cash">Cash</option>
              <option value="JazzCash">JazzCash</option>
              <option value="EasyPaisa">EasyPaisa</option>
              <option value="Bank">Bank</option>
            </select>
            <ChevronDown size={16} class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
          </div>

          <button
            onClick={handleCompleteSale}
            disabled={currentBill().length === 0}
            class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary font-sans text-label-lg hover:bg-primary-container transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CheckCircle2 size={18} />
            <span>Complete Sale</span>
          </button>
        </div>
      </footer>
    </section>
  );
}
