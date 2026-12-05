import { createSignal } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { Camera, ArrowRight, Database } from "@lucide/solid";
import { setShopData } from "../store/ShopState";
import { swal } from "../lib/swal";

export default function Welcome() {
  const navigate = useNavigate();

  const [shopName, setShopName] = createSignal("");
  const [ownerName, setOwnerName] = createSignal("");
  const [phone, setPhone] = createSignal("");
  const [address, setAddress] = createSignal("");

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    // Basic Validation Checks
    if (shopName().trim().length < 3) {
      swal.fire({
        toast: true,
        position: "top",
        icon: "error",
        title: "Shop name must be at least 3 characters long.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      return;
    }

    if (shopName().trim().length > 25) {
      swal.fire({
        toast: true,
        position: "top",
        icon: "error",
        title: "Shop name cannot exceed 25 characters.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      return;
    }

    if (phone().trim().length < 10) {
      swal.fire({
        toast: true,
        position: "top",
        icon: "error",
        title: "Please enter a valid phone number.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      return;
    }

    if (address().trim().length < 5) {
      swal.fire({
        toast: true,
        position: "top",
        icon: "error",
        title: "Please enter a complete address.",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      return;
    }
    // Agar sab theek hai toh data save karo
    setShopData((prev) => ({
      ...prev,
      shop_name: shopName().trim(),
      owner_name: ownerName().trim(),
      phone: phone().trim(),
      address: address().trim(),
    }));

    navigate("/dashboard");
  };


  return (
    <div class="h-screen w-full flex flex-col items-center justify-center p-6 bg-surface">
      <main class="w-full max-w-lg flex flex-col gap-6">
        <header class="flex flex-col items-center text-center gap-2">
          <div class="w-12 h-12 rounded-md bg-primary flex items-center justify-center text-on-primary">
            <Camera size={26} strokeWidth={2} />
          </div>
          <div class="flex flex-col gap-1">
            <h1 class="font-display text-headline-lg text-on-surface">
              Welcome to StudioSpend
            </h1>
            <p class="font-sans text-body-md text-on-surface-variant">
              Set up your photo studio details to start tracking daily sales
              and expenses offline.
            </p>
          </div>
        </header>

        <section class="bg-surface-container border border-outline-variant rounded-md p-8 flex flex-col gap-6">
          <form onSubmit={handleSubmit} class="flex flex-col gap-4">

            <label class="flex flex-col gap-1">
              <span class="font-sans text-label-sm text-on-surface">Studio / Shop Name</span>
              <input
                type="text"
                value={shopName()}
                onInput={(e) => setShopName(e.currentTarget.value)}
                placeholder="e.g. Noor Photo Studio"
                required
                maxlength={25}
                class="w-full rounded bg-surface-high border border-outline-variant px-4 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-100"
              />
            </label>

            <label class="flex flex-col gap-1">
              <span class="font-sans text-label-sm text-on-surface">Owner Name</span>
              <input
                type="text"
                value={ownerName()}
                onInput={(e) => setOwnerName(e.currentTarget.value)}
                placeholder="e.g. Hamza Tariq"
                required
                class="w-full rounded bg-surface-high border border-outline-variant px-4 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-100"
              />
            </label>

            <label class="flex flex-col gap-1">
              <span class="font-sans text-label-sm text-on-surface">Phone Number</span>
              <input
                type="tel"
                value={phone()}
                onInput={(e) => setPhone(e.currentTarget.value)}
                placeholder="e.g. 03001234567"
                required
                class="w-full rounded bg-surface-high border border-outline-variant px-4 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-100"
              />
            </label>

            <label class="flex flex-col gap-1">
              <span class="font-sans text-label-sm text-on-surface">Address</span>
              <input
                type="text"
                value={address()}
                onInput={(e) => setAddress(e.currentTarget.value)}
                placeholder="e.g. Main Market, Lahore"
                required
                class="w-full rounded bg-surface-high border border-outline-variant px-4 py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-100"
              />
            </label>

            <div class="pt-2">
              <button
                type="submit"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-primary text-on-primary font-sans text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-colors duration-100 cursor-pointer"
              >
                <span>Open Studio Dashboard</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </form>

          <footer class="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
            <div class="flex items-center gap-1 text-on-surface-variant">
              <Database size={18} class="text-secondary" />
              <span class="font-sans text-body-sm">Already have a backup?</span>
            </div>
            <button class="inline-flex items-center gap-1 font-sans text-label-sm text-primary hover:underline cursor-pointer">
              Restore .db file
            </button>
          </footer>
        </section>

        <p class="text-center font-sans text-body-sm text-on-surface-variant">
          100% offline desktop storage — all records stay in your local
          studiospend.db file.
        </p>
      </main>
    </div>
  );
}
