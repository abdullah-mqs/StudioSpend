import { Database, FileText, List, HardDrive, Clock, FolderOpen, DownloadCloud, RotateCcw } from "@lucide/solid"

export default function DatabaseStorage() {
  return (
    <div class="flex flex-col rounded-2xl bg-surface border border-border p-6 w-full">

      {/* Header */}
      <div class="mb-5 flex items-start justify-between border-b border-border pb-4">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <Database size={20} />
          </div>
          <div class="flex flex-col">
            <h2 class="font-display text-lg font-semibold text-text">Database & Local Storage</h2>
            <p class="font-body text-xs text-text-muted mt-0.5">Isolated offline data pipeline</p>
          </div>
        </div>
      </div>

      {/* Stats List */}
      <div class="flex flex-col mb-5">

        {/* Status */}
        <div class="flex items-center justify-between py-2.5 border-b border-border/50">
          <span class="font-body text-sm text-text-muted flex items-center gap-2">
            Engine Status
          </span>
          <span class="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 font-label text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/20">
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-primary"></span>
            Connected
          </span>
        </div>

        {/* Target File */}
        <div class="flex items-center justify-between py-2.5 border-b border-border/50">
          <span class="font-body text-sm text-text-muted flex items-center gap-2">
            <FileText size={14} /> Target File
          </span>
          <span class="font-mono text-xs text-text">studio_data.db</span>
        </div>

        {/* Total Transactions */}
        <div class="flex items-center justify-between py-2.5 border-b border-border/50">
          <span class="font-body text-sm text-text-muted flex items-center gap-2">
            <List size={14} /> Total Transactions
          </span>
          <span class="font-display text-sm font-semibold text-text">1,482 Entries</span>
        </div>

        {/* Database Size */}
        <div class="flex items-center justify-between py-2.5 border-b border-border/50">
          <span class="font-body text-sm text-text-muted flex items-center gap-2">
            <HardDrive size={14} /> Database Size
          </span>
          <span class="font-display text-sm font-semibold text-text">24.84 MB</span>
        </div>

        {/* Last Backup */}
        <div class="flex items-center justify-between py-2.5">
          <span class="font-body text-sm text-text-muted flex items-center gap-2">
            <Clock size={14} /> Last Backup
          </span>
          <span class="font-label text-xs text-text-muted">Today • 08:30 AM</span>
        </div>
      </div>

      {/* Auto Backup Directory */}
      <div class="mb-6 rounded-xl bg-background border border-border p-3.5">
        <div class="flex items-center justify-between mb-2">
          <span class="font-label text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Auto-Backup Directory
          </span>
          <button class="font-display text-xs font-semibold text-primary hover:underline transition-all">
            Change Path
          </button>
        </div>
        <div class="flex items-center gap-2 text-text-muted">
          <FolderOpen size={16} class="shrink-0" />
          <span class="truncate font-mono text-xs">C:\StudioSpend\Backups\</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div class="flex flex-col gap-3 mt-auto pt-2">
        {/* Create Backup Button */}
        <button class="flex w-full items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/30 py-3 font-display text-sm font-bold text-primary transition-all hover:bg-primary hover:text-neutral hover:shadow-[0_0_20px_rgba(0,229,153,0.3)]">
          <DownloadCloud size={18} />
          Create Local Backup (.sql / .db)
        </button>

        {/* Restore Backup Button */}
        <button class="flex w-full items-center justify-center gap-2 rounded-xl bg-surface-2 border border-border py-3 font-display text-sm font-semibold text-text transition-all hover:bg-border">
          <RotateCcw size={18} />
          Restore from Backup File
        </button>
      </div>

    </div>
  )
}
