export default function SettingsHeader() {
  return (
    <section class="flex flex-col justify-between gap-5 md:flex-row md:items-center">

      {/* Left Side: Title & Subtitle */}
      <div class="flex flex-col gap-1.5">
        <h1 class="font-display text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Studio Settings
        </h1>
        <p class="max-w-2xl font-body text-sm text-text-muted">
          Manage your studio details, currency, and operating preferences for local receipts.
        </p>
      </div>

      {/* Right Side: Badges & Status */}
      <div class="flex shrink-0 items-center gap-3">

        {/* Version Badge (Stitch design se inspired) */}
        <span class="rounded-xl bg-surface-2 border border-border px-3.5 py-2 font-label text-[11px] font-bold uppercase tracking-wider text-text-muted shadow-sm">
          V4.2 Offline Core
        </span>

        {/* Status Indicator */}
        <div class="flex items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 px-3.5 py-2">
          <span class="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
          <span class="font-label text-[11px] font-bold uppercase tracking-wider text-primary">
            Auto-Save Enabled
          </span>
        </div>

      </div>
    </section>
  )
}
