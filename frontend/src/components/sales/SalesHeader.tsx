import { createSignal, Show } from "solid-js";
import { shopData } from "../../store/ShopState";
import { Eye, EyeOff, Wallet, List } from "@lucide/solid";
import { setIsAllSalesOpen } from "../../store/ModalState";

export default function SalesHeader() {
  const [showTotal, setShowTotal] = createSignal(false);

  const dateStr = () => {
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());
  };

  return (
    <header class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant">
      <div class="flex flex-col gap-1">
        <h1 class="font-display text-headline-lg text-on-surface">Sales (POS)</h1>
        <p class="font-sans text-body-sm text-on-surface-variant">
          Log digital studio sales for {shopData().shop_name || "Your Studio"} — {dateStr()}
        </p>
      </div>

      <div class="flex items-center gap-3">
        {/* All Sales Button */}
        <button
          onClick={() => setIsAllSalesOpen(true)}
          class="flex items-center justify-center gap-2.5 h-11 px-5 rounded-lg bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-high hover:border-outline transition-all duration-200 cursor-pointer shadow-sm"
        >
          <List size={18} />
          <span class="font-sans text-label-lg">All Sales</span>
          <span class="ml-1 px-1.5 py-0.5 rounded bg-surface-low border border-outline-variant text-[10px] font-mono font-medium tracking-wide">
            F2
          </span>
        </button>

        {/* Morphing Total Button */}
        <button
          onClick={() => setShowTotal(!showTotal())}
          class={`flex items-center justify-center gap-2.5 h-11 rounded-lg border transition-all duration-300 cursor-pointer shadow-sm
            ${showTotal()
              ? "bg-success-container/20 border-success/30 text-success px-5"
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
              <Wallet size={18} class="opacity-80" />
              <span class="font-display text-title-md font-bold tabular-nums tracking-wide">
                Rs 24,500
              </span>
              <EyeOff size={16} class="ml-1 opacity-60" />
            </>
          </Show>
        </button>
      </div>
    </header>
  );
}
