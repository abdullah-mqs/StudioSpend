import { createSignal, For } from "solid-js";
import { Plus, ChevronDown } from "@lucide/solid";
import { setTempExpenses, expenseCategories, type PaymentMethod } from "../../store/ExpensesState";
import { swal } from "../../lib/swal";

export default function NewExpenseEntry() {
  const [title, setTitle] = createSignal("");
  const [description, setDescription] = createSignal("");
  const [comment, setComment] = createSignal("");
  const [categoryId, setCategoryId] = createSignal(expenseCategories[0].id);
  const [amount, setAmount] = createSignal<number | "">("");
  const [method, setMethod] = createSignal<PaymentMethod>("cash");

  // Refs for Enter key navigation
  let amountRef: HTMLInputElement | undefined;
  let categoryRef: HTMLSelectElement | undefined;
  let methodRef: HTMLSelectElement | undefined;
  let descRef: HTMLInputElement | undefined;
  let commentRef: HTMLInputElement | undefined;
  let titleRef: HTMLInputElement | undefined;

  const addExpense = (e?: Event) => {
    e?.preventDefault();

    if (title().trim().length < 3) {
      swal.fire({ toast: true, position: "top-end", icon: "error", title: "Title must be at least 3 characters", showConfirmButton: false, timer: 3000 });
      return;
    }
    if (Number(amount()) <= 0) {
      swal.fire({ toast: true, position: "top-end", icon: "error", title: "Amount must be greater than 0", showConfirmButton: false, timer: 3000 });
      return;
    }

    const now = new Date().toISOString();

    const newExpense = {
      id: `EXP-${Math.floor(1000 + Math.random() * 9000)}`,
      title: title().trim(),
      description: description().trim(),
      comment: comment().trim(),
      category_id: categoryId(),
      amount: Number(amount()),
      payment_method: method(),
      spent_on: now.split("T")[0],
      created_at: now,
      updated_at: now,
      time: new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' }),
    };

    setTempExpenses(prev => [newExpense, ...prev]);

    swal.fire({ toast: true, position: "top-end", icon: "success", title: "Expense added to list", showConfirmButton: false, timer: 2000 });

    // Reset
    setTitle(""); setDescription(""); setComment(""); setAmount("");
    setCategoryId(expenseCategories[0].id); setMethod("cash");
    setTimeout(() => titleRef?.focus(), 10);
  };

  const inputClass = "w-full rounded-lg bg-surface-high border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

  return (
    <section class="bg-surface-container border border-outline-variant rounded-xl p-6 shrink-0">
      <h2 class="font-display text-title-md text-on-surface mb-4">Add Daily Expense</h2>

      <form onSubmit={addExpense} class="flex flex-col gap-4">

        {/* Row 1: Title, Amount, Category, Method */}
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div class="md:col-span-4 flex flex-col gap-1.5">
            <label class="font-sans text-label-sm text-on-surface-variant">Expense Title</label>
            <input ref={titleRef} type="text" value={title()} onInput={(e) => setTitle(e.currentTarget.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); amountRef?.focus(); } }} placeholder="e.g. Ink Purchase" class={inputClass} autofocus />
          </div>

          <div class="md:col-span-2 flex flex-col gap-1.5">
            <label class="font-sans text-label-sm text-on-surface-variant">Amount (Rs)</label>
            <input ref={amountRef} type="number" min="1" value={amount()} onInput={(e) => setAmount(Number(e.currentTarget.value))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); categoryRef?.focus(); } }} placeholder="0" class={`${inputClass} font-mono text-right tabular-nums`} />
          </div>

          <div class="md:col-span-3 flex flex-col gap-1.5">
            <label class="font-sans text-label-sm text-on-surface-variant">Category</label>
            <div class="relative">
              <select ref={categoryRef} value={categoryId()} onChange={(e) => setCategoryId(Number(e.currentTarget.value))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); methodRef?.focus(); } }} class={`${inputClass} appearance-none pr-8 cursor-pointer`}>
                <For each={expenseCategories}>{(cat) => <option value={cat.id}>{cat.name}</option>}</For>
              </select>
              <ChevronDown size={16} class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>
          </div>

          <div class="md:col-span-3 flex flex-col gap-1.5">
            <label class="font-sans text-label-sm text-on-surface-variant">Payment Method</label>
            <div class="relative">
              <select ref={methodRef} value={method()} onChange={(e) => setMethod(e.currentTarget.value as PaymentMethod)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); descRef?.focus(); } }} class={`${inputClass} appearance-none pr-8 cursor-pointer`}>
                <option value="cash">Cash</option><option value="jazzcash">JazzCash</option><option value="easypaisa">EasyPaisa</option><option value="bank">Bank</option>
              </select>
              <ChevronDown size={16} class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 2: Description & Comment */}
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div class="md:col-span-6 flex flex-col gap-1.5">
            <label class="font-sans text-label-sm text-on-surface-variant">Description <span class="opacity-50">(Optional)</span></label>
            <input ref={descRef} type="text" value={description()} onInput={(e) => setDescription(e.currentTarget.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); commentRef?.focus(); } }} placeholder="e.g. Epson L805 Cyan & Magenta" class={inputClass} />
          </div>

          <div class="md:col-span-6 flex flex-col gap-1.5">
            <label class="font-sans text-label-sm text-on-surface-variant">Comment / Paid To <span class="opacity-50">(Optional)</span></label>
            <input ref={commentRef} type="text" value={comment()} onInput={(e) => setComment(e.currentTarget.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addExpense(); } }} placeholder="e.g. Paid to Ali" class={inputClass} />
          </div>
        </div>

        <div class="flex justify-end pt-2">
          <button type="submit" class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary font-sans text-label-lg hover:bg-primary-container transition-colors cursor-pointer shadow-sm">
            <Plus size={18} />
            <span>Add to List</span>
          </button>
        </div>
      </form>
    </section>
  );
}
