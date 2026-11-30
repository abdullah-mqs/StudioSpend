import { HardDriveDownload, ShieldCheck } from "@lucide/solid"

export default function BackupHeader() {
  return (
    <section class="flex flex-col justify-between gap-5 md:flex-row md:items-center">

      {/* Left Side: Title & Subtitle */}
      <div class="flex flex-col gap-1.5">
        <h1 class="font-display text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Data & Backup
        </h1>
        <p class="max-w-2xl font-body text-sm text-text-muted">
          Manage local SQLite storage, create encrypted snapshots, and restore your studio data.
        </p>
      </div>

      {/* Right Side: Status & Action */}
      <div class="flex shrink-0 items-center gap-3">

        {/* Status Pill (Stitch design inspired) */}
        <div class="flex items-center gap-2 rounded-xl bg-surface-2 border border-border px-3.5 py-2">
          <ShieldCheck size={16} class="text-primary" />
          <span class="font-label text-xs font-bold uppercase tracking-wider text-text">
            Local DB Active
          </span>
        </div>

        {/* Primary Action Button */}
        <button class="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 font-display text-sm font-bold text-neutral shadow-[0_0_24px_rgba(0,229,153,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,229,153,0.5)]">
          <HardDriveDownload size={18} />
          Create Snapshot
        </button>
      </div>

    </section>
  )
}
