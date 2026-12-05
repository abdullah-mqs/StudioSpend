import { For, Show, createSignal } from "solid-js";
import { ChevronDown, ChevronUp } from "@lucide/solid";
import type { RecentActivity } from "../../types/types";

// 10 Latest Fake Records
const dummyData: RecentActivity[] = [
  {
    id: 1,
    type: "sale",
    time: "04:45 PM",
    description: "Photo Frames & Prints",
    items: ["Wooden Frame 12x18", "Glossy Print 4x6", "Crystal Frame 8x10"],
    method: "Cash",
    amount: 2800,
  },
  {
    id: 2,
    type: "expense",
    time: "04:10 PM",
    description: "Epson L805 Cyan & Magenta Ink",
    method: "Cash",
    amount: 2200,
  },
  {
    id: 3,
    type: "sale",
    time: "03:45 PM",
    description: "Cinematic Videography",
    method: "Bank Transfer",
    amount: 25000,
  },
  {
    id: 4,
    type: "expense",
    time: "03:00 PM",
    description: "Tea & Snacks for Staff",
    method: "Cash",
    amount: 450,
  },
  {
    id: 5,
    type: "sale",
    time: "02:30 PM",
    description: "PVC Card Print",
    method: "Cash",
    amount: 300,
  },
  {
    id: 6,
    type: "expense",
    time: "01:45 PM",
    description: "Electricity Bill (LESCO)",
    method: "JazzCash",
    amount: 3500,
  },
  {
    id: 7,
    type: "sale",
    time: "01:00 PM",
    description: "Wedding Album Package",
    items: ["Wedding Album 12x36", "2x Photo Frames", "DVD Set"],
    method: "Bank Transfer",
    amount: 12500,
  },
  {
    id: 8,
    type: "sale",
    time: "12:15 PM",
    description: "Passport Photos (Set of 8)",
    method: "EasyPaisa",
    amount: 800,
  },
  {
    id: 9,
    type: "expense",
    time: "11:30 AM",
    description: "Glossy Photo Paper 4x6 (2 Packs)",
    method: "Cash",
    amount: 1100,
  },
  {
    id: 10,
    type: "sale",
    time: "11:05 AM",
    description: "Studio Portrait Session",
    method: "Cash",
    amount: 4500,
  },
];

export default function RecentActivityTable() {
  const [expandedRow, setExpandedRow] = createSignal<number | null>(null);

  const toggleRow = (id: number) => {
    setExpandedRow(expandedRow() === id ? null : id);
  };

  return (
    <section class="flex flex-col gap-4 flex-1 min-h-0">

      {/* Header */}
      <div class="flex items-center justify-between shrink-0">
        <h2 class="font-display text-headline-md text-on-surface">
          Today's Recent Activity
        </h2>
        <button class="font-sans text-label-sm text-primary hover:underline cursor-pointer">
          View all sales
        </button>
      </div>

      {/* Table Container (Scrollable Area) */}
      <div class="w-full bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex-1 flex flex-col min-h-0">
        <div class="overflow-auto flex-1">
          <table class="w-full text-left border-collapse">

            {/* Sticky Header with Solid Background */}
            <thead class="sticky top-0 z-10 shadow-sm">
              <tr>
                <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Time</th>
                <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Type</th>
                <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Description</th>
                <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant">Method</th>
                <th class="bg-surface-low px-4 py-3 font-sans text-label-sm text-on-surface-variant border-b border-outline-variant text-right">Amount</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-outline-variant">
              <For each={dummyData}>
                {(row) => {
                  const isSale = row.type === "sale";
                  const hasMultipleItems = row.items && row.items.length > 1;

                  return (
                    <tr class="hover:bg-surface-container-high transition-colors group">
                      <td class="px-4 py-3 font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                        {row.time}
                      </td>
                      <td class="px-4 py-3 whitespace-nowrap">
                        <span class={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm ${isSale ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"
                          }`}>
                          {isSale ? "Sale" : "Expense"}
                        </span>
                      </td>
                      <td class="px-4 py-3 text-body-md text-on-surface">
                        <div class="flex items-center gap-2">
                          <span>{row.description}</span>

                          {/* Multiple Items Dropdown Button */}
                          <Show when={hasMultipleItems}>
                            <button
                              onClick={() => toggleRow(row.id)}
                              class="inline-flex items-center gap-1 px-2 py-1 rounded bg-surface-high border border-outline-variant text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-highest transition-colors cursor-pointer"
                            >
                              {expandedRow() === row.id ? "Hide Items" : `${row.items?.length} Items`}
                              {expandedRow() === row.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          </Show>
                        </div>

                        {/* Expanded Items List */}
                        <Show when={hasMultipleItems && expandedRow() === row.id}>
                          <ul class="mt-2 pl-3 border-l-2 border-outline-variant flex flex-col gap-1">
                            <For each={row.items}>
                              {(item) => (
                                <li class="text-body-sm text-on-surface-variant flex items-center gap-2">
                                  <div class="w-1 h-1 rounded-full bg-outline"></div>
                                  {item}
                                </li>
                              )}
                            </For>
                          </ul>
                        </Show>
                      </td>
                      <td class="px-4 py-3 text-body-sm text-on-surface-variant whitespace-nowrap">
                        {row.method}
                      </td>
                      <td class={`px-4 py-3 font-mono text-mono-md text-right tabular-nums font-medium whitespace-nowrap ${isSale ? "text-success" : "text-error"
                        }`}>
                        {isSale ? "+" : "-"} Rs {row.amount.toLocaleString()}
                      </td>
                    </tr>
                  );
                }}
              </For>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
