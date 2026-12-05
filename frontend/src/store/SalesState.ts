import { createSignal } from "solid-js";
import type { SalesItem } from "../types/types";

export const [salesItems, setSalesItems] = createSignal<SalesItem[]>([
  { id: 1, name: "Photo Shoot", barcode: "00001", default_price: 1500, is_active: 1, created_at: "" },
  { id: 2, name: "Passport Photo", barcode: "00002", default_price: 300, is_active: 1, created_at: "" },
  { id: 3, name: "PVC Card Printing", barcode: "00021", default_price: 400, is_active: 1, created_at: "" },
  { id: 4, name: "Photo Album", barcode: "00034", default_price: 3500, is_active: 1, created_at: "" },
  { id: 5, name: "Photo Frame", barcode: "00045", default_price: 1200, is_active: 1, created_at: "" },
]);

export interface BillItem {
  item: SalesItem;
  qty: number;
  rate: number;
}

export const [currentBill, setCurrentBill] = createSignal<BillItem[]>([]);

export interface CompletedSale {
  id: string;
  items: BillItem[];
  total: number;
  time: string;
  date: string;
  method: string;
}

// Dummy completed sales for testing the UI
export const [completedSales, setCompletedSales] = createSignal<CompletedSale[]>([
  {
    id: "INV-9021",
    items: [
      { item: salesItems()[0], qty: 1, rate: 1500 },
      { item: salesItems()[3], qty: 1, rate: 3500 }
    ],
    total: 5000,
    time: "02:30 PM",
    date: new Date().toISOString().split("T")[0],
    method: "Cash"
  },
  {
    id: "INV-9020",
    items: [
      { item: salesItems()[1], qty: 4, rate: 300 }
    ],
    total: 1200,
    time: "01:15 PM",
    date: new Date().toISOString().split("T")[0],
    method: "EasyPaisa"
  },
  {
    id: "INV-9019",
    items: [
      { item: salesItems()[4], qty: 2, rate: 1200 },
      { item: salesItems()[2], qty: 3, rate: 400 }
    ],
    total: 3600,
    time: "11:45 AM",
    date: new Date().toISOString().split("T")[0],
    method: "Bank"
  }
]);
