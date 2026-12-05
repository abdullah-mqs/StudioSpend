import { Wallet, ReceiptText, Landmark } from "@lucide/solid";

export default function DashboardStats() {
  return (
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">

      {/* Today's Sales Card */}
      <article class="bg-surface-container border border-outline-variant rounded-xl p-5 flex flex-col justify-between gap-5">
        <header class="flex items-center justify-between">
          <h2 class="font-sans text-label-sm text-on-surface-variant">
            Today's Sales
          </h2>
          <Wallet size={18} class="text-primary" />
        </header>
        <div class="flex items-end justify-between">
          <p class="font-display text-[28px] leading-none text-on-surface tabular-nums">
            Rs 24,500
          </p>
          <span class="font-sans text-label-sm text-success mb-0.5">
            6 orders
          </span>
        </div>
      </article>

      {/* Today's Expenses Card */}
      <article class="bg-surface-container border border-outline-variant rounded-xl p-5 flex flex-col justify-between gap-5">
        <header class="flex items-center justify-between">
          <h2 class="font-sans text-label-sm text-on-surface-variant">
            Today's Expenses
          </h2>
          <ReceiptText size={18} class="text-error" />
        </header>
        <div class="flex items-end justify-between">
          <p class="font-display text-[28px] leading-none text-on-surface tabular-nums">
            Rs 3,850
          </p>
          <span class="font-sans text-label-sm text-error mb-0.5">
            4 entries
          </span>
        </div>
      </article>

      {/* Net Cash Today Card */}
      <article class="bg-surface-container border border-outline-variant rounded-xl p-5 flex flex-col justify-between gap-5">
        <header class="flex items-center justify-between">
          <h2 class="font-sans text-label-sm text-on-surface-variant">
            Net Cash Today
          </h2>
          <Landmark size={18} class="text-secondary" />
        </header>
        <div class="flex items-end justify-between">
          <p class="font-display text-[28px] leading-none text-secondary tabular-nums">
            Rs 20,650
          </p>
          <span class="font-sans text-label-sm text-on-surface-variant mb-0.5">
            In drawer
          </span>
        </div>
      </article>

    </section>
  );
}
