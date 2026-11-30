import { createSignal, onCleanup } from "solid-js"
import { Clock } from "@lucide/solid"

export default function Header() {
  // Time live chalega
  const [now, setNow] = createSignal(new Date())

  const timer = setInterval(() => setNow(new Date()), 1000 * 30)
  onCleanup(() => clearInterval(timer))

  const timeText = () =>
    now().toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }) +
    " • " +
    now().toLocaleTimeString("en-PK", {
      hour: "numeric",
      minute: "2-digit",
    })

  return (
    // 1. 'fixed left-64 right-0 top-0 z-40' hata diya.
    // 'shrink-0' aur 'w-full' lagaya taake flex layout mein height na toote.
    <header class="flex h-16 w-full shrink-0 items-center justify-between border-b border-border bg-surface px-6">

      {/* Left - Studio Name */}
      <div class="flex items-center gap-2">
        {/* 2. Broken text- classes ko fix kiya (text-sm, text-xs) */}
        <span class="font-body text-sm font-semibold text-text">
          Azeem Photo Studio
        </span>
        <span class="text-text-muted">•</span>
        <span class="font-label text-xs text-text-muted">
          Offline Edition
        </span>
      </div>

      {/* Right - Status + Time + Avatar */}
      <div class="flex items-center gap-5">

        {/* Status Pill */}
        <div class="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1">
          <span class="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
          <span class="font-label text-[10px] uppercase tracking-wider text-primary">
            Offline Active
          </span>
        </div>

        {/* Live Clock */}
        <div class="flex items-center gap-2 font-label text-xs text-text-muted">
          <Clock size={16} />
          <span>{timeText()}</span>
        </div>
      </div>
    </header>
  )
}
