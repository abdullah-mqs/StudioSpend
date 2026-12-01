import { createSignal } from "solid-js"
import { Store, Coins, Phone, MapPin, Save } from "@lucide/solid"

export default function StudioInfo() {
  // Form ki values ke liye signals
  const [studioName, setStudioName] = createSignal("Azeem Photo Studio")
  const [phone, setPhone] = createSignal("+92 (300) 489-2104")
  const [address, setAddress] = createSignal("Shop #14, Royal Commercial Plaza, Saddar Road, Karachi")

  return (
    <div class="flex flex-col rounded-2xl bg-surface border border-border p-6 w-full">

      {/* Header */}
      <div class="mb-6 flex items-start justify-between border-b border-border pb-4">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <Store size={20} />
          </div>
          <div class="flex flex-col">
            <h2 class="font-display text-lg font-semibold text-text">Studio Information</h2>
            <p class="font-body text-xs text-text-muted mt-0.5">Printed on receipts and local billing exports</p>
          </div>
        </div>
      </div>

      {/* Form Grid */}
      <div class="flex flex-col gap-5">

        {/* Row 1: Name & Currency */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Studio Name */}
          <div class="flex flex-col gap-1.5">
            <label class="font-label text-xs font-medium text-text-muted">Studio Name</label>
            <div class="relative">
              <Store size={18} class="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={studioName()}
                onInput={(e) => setStudioName(e.currentTarget.value)}
                class="w-full h-11 rounded-xl bg-surface-2 border border-border pl-10 pr-4 font-body text-sm text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
          </div>

          {/* Operating Currency (Read Only) */}
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between">
              <label class="font-label text-xs font-medium text-text-muted">Operating Currency</label>
              <span class="rounded bg-surface-2 px-1.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-primary border border-border">
                Immutable
              </span>
            </div>
            <div class="relative">
              <Coins size={18} class="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value="Pakistani Rupee (PKR)"
                disabled
                class="w-full h-11 rounded-xl bg-background border border-border pl-10 pr-4 font-body text-sm text-text-muted cursor-not-allowed opacity-80"
              />
            </div>
          </div>

        </div>

        {/* Row 2: Contact Phone */}
        <div class="flex flex-col gap-1.5">
          <label class="font-label text-xs font-medium text-text-muted">Contact Phone / WhatsApp</label>
          <div class="relative">
            <Phone size={18} class="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={phone()}
              onInput={(e) => setPhone(e.currentTarget.value)}
              class="w-full h-11 rounded-xl bg-surface-2 border border-border pl-10 pr-4 font-body text-sm text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Row 3: Address */}
        <div class="flex flex-col gap-1.5">
          <label class="font-label text-xs font-medium text-text-muted">Studio Address (Optional for footer imprint)</label>
          <div class="relative">
            <MapPin size={18} class="absolute left-3.5 top-3.5 text-text-muted" />
            <textarea
              value={address()}
              onInput={(e) => setAddress(e.currentTarget.value)}
              rows={3}
              class="w-full rounded-xl bg-surface-2 border border-border pl-10 pr-4 py-3 font-body text-sm text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
            ></textarea>
          </div>
        </div>

      </div>

      {/* Footer Action */}
      <div class="mt-6 flex justify-end border-t border-border pt-4">
        <button class="cursor-pointer flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 font-display text-sm font-bold text-neutral shadow-[0_0_24px_rgba(0,229,153,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,229,153,0.4)]">
          <Save size={18} />
          Save Changes
        </button>
      </div>

    </div>
  )
}
