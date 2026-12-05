import { createSignal } from "solid-js";
import type { SalesItem } from "../types/types";

export interface BillItem {
  item: SalesItem;
  qty: number;
  rate: number; // Jo rate cashier ne set kiya
}

export const [currentBill, setCurrentBill] = createSignal<BillItem[]>([]);
