import { createSignal, Show } from "solid-js";
import { shopData } from "../../store/ShopState";
import { Eye, EyeOff, Receipt, List } from "@lucide/solid";
import { setIsAllExpensesOpen } from "../../store/ModalState";

export default function ExpensesHeader() {
  const [showTotal, setShowTotal] = createSignal(false);

  const dateStr = () => {
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "short", day: "2-digit", month: "short", year: "numeric",
    }).format(new Date());
  };

  return (
    <header class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant">
      <div class="flex flex-col gap-1">
        <h1 class="font-display text-headline-lg text-on-surface">Expenses</h1>
        <p class="font-sans text-body-sm text-on-surface-variant">
          Track daily studio costs for {shopData().shop_name || "Your Studio"} — {dateStr()}
        </p>
      </div>

      <div class="flex items-center gap-3">
        {/* All Expenses Button */}
        <button
          onClick={() => setIsAllExpensesOpen(true)}
          class="flex items-center justify-center gap-2.5 h-11 px-5 rounded-lg bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-high hover:border-outline transition-all duration-200 cursor-pointer shadow-sm"
        >
          <List size={18} />
          <span class="font-sans text-label-lg">All Expenses</span>
          <span class="ml-1 px-1.5 py-0.5 rounded bg-surface-low border border-outline-variant text-[10px] font-mono font-medium tracking-wide">
            F3
          </span>
        </button>

        {/* Morphing Total Button */}
        <button
          onClick={() => setShowTotal(!showTotal())}
          class={`flex items-center justify-center gap-2.5 h-11 rounded-lg border transition-all duration-300 cursor-pointer shadow-sm
            ${showTotal()
              ? "bg-error-container/20 border-error/30 text-error px-5"
              : "bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-high px-4"
            }
          `}
        >
          <Show when={showTotal()} fallback={
            <>
              <Eye size={18} />
              <span class="font-sans text-label-lg">Show Total</span>
            </>
          }>
            <>
              <Receipt size={18} class="opacity-80" />
              <span class="font-display text-title-md font-bold tabular-nums tracking-wide">
                Rs 3,850
              </span>
              <EyeOff size={16} class="ml-1 opacity-60" />
            </>
          </Show>
        </button>
      </div>
    </header>
  );
}
