import { createSignal, createEffect } from "solid-js";
import { shopData } from "../../store/ShopState";
import { Calendar, Clock } from "@lucide/solid";

export default function DashboardHeader() {
  const [now, setNow] = createSignal(new Date());

  createEffect(
    () => null,
    () => {
      const timer = setInterval(() => setNow(new Date()), 1000);
      return () => clearInterval(timer);
    }
  );

  const dateStr = () => {
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(now());
  };

  const timeStr = () => {
    return now().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <header class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant">

      {/* Left Side: Title & Subtitle */}
      <div class="flex flex-col gap-1">
        <h1 class="font-display text-headline-lg text-on-surface">Dashboard</h1>
        <p class="font-sans text-body-sm text-on-surface-variant">
          Today's summary for {shopData().shop_name || "Your Studio"}
        </p>
      </div>

      {/* Right Side: Date & Time (Exact Button Style) */}
      <div class="flex items-center gap-3">

        {/* Date (Dark Button) */}
        <div class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-high border border-outline-variant text-on-surface text-label-lg transition-colors cursor-default">
          <Calendar size={18} class="text-on-surface-variant" />
          <span>{dateStr()}</span>
        </div>

        {/* Time (Primary Blue Button) */}
        <div class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary text-label-lg transition-colors cursor-default">
          <Clock size={18} class="opacity-90" />
          <span class="tabular-nums tracking-wide">{timeStr()}</span>
        </div>

      </div>
    </header>
  );
}
