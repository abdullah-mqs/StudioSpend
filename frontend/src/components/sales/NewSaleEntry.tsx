import { createSignal, For, Show } from "solid-js";
import { Plus } from "@lucide/solid";
import type { SalesItem } from "../../types/types";
import { salesItems, currentBill, setCurrentBill } from "../../store/SalesState";
import { swal } from "../../lib/swal";

export default function NewSaleEntry() {
  const [barcode, setBarcode] = createSignal("");
  const [description, setDescription] = createSignal("");
  const [selectedItem, setSelectedItem] = createSignal<SalesItem | null>(null);

  const [qty, setQty] = createSignal(1);
  const [amount, setAmount] = createSignal<number | "">("");

  const [showBarcodeList, setShowBarcodeList] = createSignal(false);
  const [showDescList, setShowDescList] = createSignal(false);
  const [barcodeIndex, setBarcodeIndex] = createSignal(0);
  const [descIndex, setDescIndex] = createSignal(0);

  let barcodeRef: HTMLInputElement | undefined;
  let descRef: HTMLInputElement | undefined;
  let qtyRef: HTMLInputElement | undefined;
  let amountRef: HTMLInputElement | undefined;

  const barcodeMatches = () => {
    const val = barcode().trim();
    if (!val) return [];
    return salesItems().filter((i) => i.barcode.includes(val));
  };

  const descMatches = () => {
    const val = description().trim().toLowerCase();
    if (!val) return [];
    return salesItems().filter((i) => i.name.toLowerCase().includes(val));
  };

  const selectItem = (item: SalesItem) => {
    setSelectedItem(item);
    setBarcode(item.barcode);
    setDescription(item.name);
    setAmount(item.default_price || 0);
    setShowBarcodeList(false);
    setShowDescList(false);
    qtyRef?.focus();
  };

  const handleBarcodeKeyDown = (e: KeyboardEvent) => {
    if (showBarcodeList() && barcodeMatches().length > 0) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setBarcodeIndex(prev => (prev + 1) % barcodeMatches().length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setBarcodeIndex(prev => (prev - 1 + barcodeMatches().length) % barcodeMatches().length); }
      else if (e.key === 'Enter') { e.preventDefault(); selectItem(barcodeMatches()[barcodeIndex()]); }
      else if (e.key === 'Escape') { setShowBarcodeList(false); }
    } else if (e.key === 'Enter') { e.preventDefault(); descRef?.focus(); }
  };

  const handleDescKeyDown = (e: KeyboardEvent) => {
    if (showDescList() && descMatches().length > 0) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setDescIndex(prev => (prev + 1) % descMatches().length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setDescIndex(prev => (prev - 1 + descMatches().length) % descMatches().length); }
      else if (e.key === 'Enter') { e.preventDefault(); selectItem(descMatches()[descIndex()]); }
      else if (e.key === 'Escape') { setShowDescList(false); }
    } else if (e.key === 'Enter') { e.preventDefault(); qtyRef?.focus(); }
  };

  const addToBill = () => {
    if (!selectedItem()) {
      swal.fire({ toast: true, position: "top-end", icon: "error", title: "Please select an item from the list", showConfirmButton: false, timer: 3000 });
      return;
    }
    if (qty() <= 0) {
      swal.fire({ toast: true, position: "top-end", icon: "error", title: "Quantity must be at least 1", showConfirmButton: false, timer: 3000 });
      return;
    }
    if (Number(amount()) <= 0) {
      swal.fire({ toast: true, position: "top-end", icon: "error", title: "Amount must be greater than 0", showConfirmButton: false, timer: 3000 });
      return;
    }

    const existingIndex = currentBill().findIndex(b => b.item.id === selectedItem()!.id);

    if (existingIndex !== -1) {
      const existingItem = currentBill()[existingIndex];
      if (existingItem.rate === Number(amount())) {
        setCurrentBill(prev => {
          const newBill = [...prev];
          newBill[existingIndex] = { ...newBill[existingIndex], qty: newBill[existingIndex].qty + qty() };
          return newBill;
        });
        swal.fire({ toast: true, position: "top-end", icon: "success", title: "Quantity updated in bill", showConfirmButton: false, timer: 2000 });
      } else {
        swal.fire({
          toast: true, position: "top-end", icon: "warning",
          title: "Item already in bill with different rate",
          text: "Remove old item first if you want to change rate.",
          showConfirmButton: false, timer: 4000
        });
        return;
      }
    } else {
      setCurrentBill(prev => [...prev, { item: selectedItem()!, qty: qty(), rate: Number(amount()) }]);
      swal.fire({ toast: true, position: "top-end", icon: "success", title: "Item added to bill", showConfirmButton: false, timer: 2000 });
    }

    setBarcode("");
    setDescription("");
    setSelectedItem(null);
    setQty(1);
    setAmount("");
    setTimeout(() => barcodeRef?.focus(), 10);
  };

  const inputClass = "w-full rounded bg-surface-high border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

  return (
    <section class="bg-surface-container border border-outline-variant rounded-xl p-5">
      <h2 class="font-display text-title-md text-on-surface mb-4">New Sale Entry</h2>

      <form onSubmit={(e) => { e.preventDefault(); addToBill(); }} class="flex flex-col gap-4">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

          {/* Barcode */}
          <div class="md:col-span-4 flex flex-col gap-1 relative">
            <label class="font-sans text-label-sm text-on-surface-variant">Barcode</label>
            <div class="relative">
              <input
                ref={barcodeRef} type="text" value={barcode()}
                onInput={(e) => { setBarcode(e.currentTarget.value); setSelectedItem(null); setShowBarcodeList(true); setBarcodeIndex(0); }}
                onFocus={() => setShowBarcodeList(true)}
                onBlur={() => setTimeout(() => setShowBarcodeList(false), 200)}
                onKeyDown={handleBarcodeKeyDown}
                placeholder="Scan or type..." class={inputClass} autofocus
              />
              <Show when={showBarcodeList() && barcodeMatches().length > 0}>
                <ul class="absolute z-20 w-full mt-1 bg-surface-high border border-outline-variant rounded-md shadow-lg max-h-48 overflow-auto py-1">
                  <For each={barcodeMatches()}>
                    {(item, index) => (
                      <li onClick={() => selectItem(item)} class={`px-3 py-2 cursor-pointer flex justify-between ${barcodeIndex() === index() ? 'bg-surface-highest' : 'hover:bg-surface-highest'}`}>
                        <span class="font-mono text-sm text-on-surface">{item.barcode}</span>
                        <span class="text-xs text-on-surface-variant">{item.name}</span>
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
            </div>
          </div>

          {/* Description */}
          <div class="md:col-span-5 flex flex-col gap-1 relative">
            <label class="font-sans text-label-sm text-on-surface-variant">Service / Item</label>
            <div class="relative">
              <input
                ref={descRef} type="text" value={description()}
                onInput={(e) => { setDescription(e.currentTarget.value); setSelectedItem(null); setShowDescList(true); setDescIndex(0); }}
                onFocus={() => setShowDescList(true)}
                onBlur={() => setTimeout(() => setShowDescList(false), 200)}
                onKeyDown={handleDescKeyDown}
                placeholder="e.g. Passport Photo..." class={inputClass}
              />
              <Show when={showDescList() && descMatches().length > 0}>
                <ul class="absolute z-20 w-full mt-1 bg-surface-high border border-outline-variant rounded-md shadow-lg max-h-48 overflow-auto py-1">
                  <For each={descMatches()}>
                    {(item, index) => (
                      <li onClick={() => selectItem(item)} class={`px-3 py-2 cursor-pointer flex flex-col ${descIndex() === index() ? 'bg-surface-highest' : 'hover:bg-surface-highest'}`}>
                        <span class="text-sm text-on-surface">{item.name}</span>
                        <span class="font-mono text-xs text-on-surface-variant">{item.barcode}</span>
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
            </div>
          </div>

          {/* Qty */}
          <div class="md:col-span-1 flex flex-col gap-1">
            <label class="font-sans text-label-sm text-on-surface-variant">Qty</label>
            <input ref={qtyRef} type="number" min="1" value={qty()} onInput={(e) => setQty(Number(e.currentTarget.value))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); amountRef?.focus(); } }} class={`${inputClass} text-center tabular-nums`} />
          </div>

          {/* Amount */}
          <div class="md:col-span-2 flex flex-col gap-1">
            <label class="font-sans text-label-sm text-on-surface-variant">Amount (Rs)</label>
            <input ref={amountRef} type="number" min="1" value={amount()} onInput={(e) => setAmount(Number(e.currentTarget.value))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addToBill(); } }} placeholder="0" class={`${inputClass} font-mono text-right tabular-nums`} />
          </div>

        </div>

        <div class="flex justify-end pt-2">
          <button type="submit" class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary font-sans text-label-lg hover:bg-primary-container transition-colors cursor-pointer">
            <Plus size={18} />
            <span>Add to Bill</span>
          </button>
        </div>
      </form>
    </section>
  );
}
