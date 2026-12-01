import { createSignal } from "solid-js"
import { Calendar, Download, Printer } from "@lucide/solid"

export default function MonthlyHeader() {
  // 1. Aaj ki date default set ki (YYYY-MM-DD format mein, jo input type="date" ko chahiye)
  const [selectedDate, setSelectedDate] = createSignal(
    new Date().toISOString().split("T")[0]
  )

  // 2. Date se sirf Year aur Month nikalne ke liye (YYYY-MM)
  // const selectedMonth = createMemo(() => selectedDate().slice(0, 7))

  return (
    <section class="flex flex-col justify-between gap-5 md:flex-row md:items-center">

      {/* Left Side: Title & Subtitle */}
      <div class="flex flex-col gap-1.5">
        <h1 class="font-display text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Monthly Report
        </h1>
        <p class="max-w-2xl font-body text-sm text-text-muted">
          Comprehensive cost distribution & printable financial summary for Azeem Studio.
        </p>
      </div>

      {/* Right Side: Controls & Actions */}
      <div class="flex shrink-0 items-center gap-3">

        {/* Native Date Picker (Jahan se hum month extract karenge) */}
        <div class="relative">
          <input
            type="date"
            value={selectedDate()}
            onInput={(e) => {
              if (e.currentTarget.value) {
                setSelectedDate(e.currentTarget.value)
              }
            }}
            // h-11 diya hai taake baqi buttons ke barabar height ho, aur scheme-dark se calendar dark mode mein khulega
            class="h-11 rounded-xl bg-surface-2 border border-border pl-10 pr-3.5 font-display text-sm font-medium text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all scheme-dark cursor-pointer"
          />
          {/* Input ke andar Calendar ka icon dikhane ke liye */}
          <Calendar
            size={18}
            class="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
          />
        </div>

        {/* Print Button */}
        <button class=" cursor-pointer flex h-11 items-center gap-2 rounded-xl bg-surface-2 border border-border px-4 font-display text-sm font-medium text-text transition-all hover:bg-border">
          <Printer size={18} class="text-text-muted" />
          Print
        </button>

        {/* Primary Export Button */}
        <button class="cursor-pointer flex h-11 items-center gap-2 rounded-xl bg-primary px-5 font-display text-sm font-bold text-neutral shadow-[0_0_24px_rgba(0,229,153,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,229,153,0.5)]">
          <Download size={18} />
          Export PDF
        </button>

      </div>
    </section>
  )
}
