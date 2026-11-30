import { createSignal } from "solid-js"
import { SlidersHorizontal, HardDrive, Camera, Volume2 } from "@lucide/solid"

export default function StudioPreferences() {
  // Toggles ki state
  const [autoBackup, setAutoBackup] = createSignal(true)
  const [gearTracking, setGearTracking] = createSignal(true)
  const [soundAlert, setSoundAlert] = createSignal(false)

  return (
    <div class="flex flex-col rounded-2xl bg-surface border border-border p-6 w-full">

      {/* Header */}
      <div class="mb-6 flex items-start justify-between border-b border-border pb-4">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-text-muted border border-border">
            <SlidersHorizontal size={20} />
          </div>
          <div class="flex flex-col">
            <h2 class="font-display text-lg font-semibold text-text">Studio Preferences</h2>
            <p class="font-body text-xs text-text-muted mt-0.5">Expert workflow automations</p>
          </div>
        </div>
      </div>

      {/* Toggles List */}
      <div class="flex flex-col gap-6">

        {/* Toggle 1: Auto Backup */}
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <div class="mt-0.5 text-text-muted"><HardDrive size={18} /></div>
            <div class="flex flex-col">
              <span class="font-display text-sm font-semibold text-text">Auto-Backup on Daily Exit</span>
              <span class="font-body text-xs text-text-muted mt-0.5 max-w-70">
                Generate a timestamped SQL snapshot whenever application is closed.
              </span>
            </div>
          </div>

          <button
            onClick={() => setAutoBackup(!autoBackup())}
            class={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${autoBackup() ? "bg-primary" : "bg-surface-2 border border-border"
              }`}
          >
            <span class={`inline-block h-4 w-4 transform rounded-full shadow ring-0 transition duration-200 ease-in-out ${autoBackup() ? "translate-x-6 bg-neutral" : "translate-x-1 bg-text-muted"
              }`} />
          </button>
        </div>

        {/* Toggle 2: Gear Tracking */}
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <div class="mt-0.5 text-text-muted"><Camera size={18} /></div>
            <div class="flex flex-col">
              <span class="font-display text-sm font-semibold text-text">Camera Gear Depreciation Tracking</span>
              <span class="font-body text-xs text-text-muted mt-0.5 max-w-70">
                Flag lenses and camera body equipment purchases for monthly amortized calculation.
              </span>
            </div>
          </div>

          <button
            onClick={() => setGearTracking(!gearTracking())}
            class={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${gearTracking() ? "bg-primary" : "bg-surface-2 border border-border"
              }`}
          >
            <span class={`inline-block h-4 w-4 transform rounded-full shadow ring-0 transition duration-200 ease-in-out ${gearTracking() ? "translate-x-6 bg-neutral" : "translate-x-1 bg-text-muted"
              }`} />
          </button>
        </div>

        {/* Toggle 3: Sound Alert */}
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <div class="mt-0.5 text-text-muted"><Volume2 size={18} /></div>
            <div class="flex flex-col">
              <span class="font-display text-sm font-semibold text-text">Sound Alert on Transaction Save</span>
              <span class="font-body text-xs text-text-muted mt-0.5 max-w-70">
                Play cash register confirmation tone for offline operators.
              </span>
            </div>
          </div>

          <button
            onClick={() => setSoundAlert(!soundAlert())}
            class={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${soundAlert() ? "bg-primary" : "bg-surface-2 border border-border"
              }`}
          >
            <span class={`inline-block h-4 w-4 transform rounded-full shadow ring-0 transition duration-200 ease-in-out ${soundAlert() ? "translate-x-6 bg-neutral" : "translate-x-1 bg-text-muted"
              }`} />
          </button>
        </div>

      </div>

    </div>
  )
}
