// StudioSpend — DB types (SQLite schema ke mutabiq)

export interface ExpenseCategory {
  id: number;
  name: string;
  created_at: string;
}

export interface SalesItem {
  id: number;
  name: string;
  barcode: string;
  default_price: number | null;
  is_active: number;
  created_at: string;
}


export type PaymentMethod = "cash" | "jazzcash" | "easypaisa" | "bank";

export interface Expense {
  id: number;
  title: string;
  category_id: number;
  amount: number;
  description: string;
  comment: string;
  payment_method: PaymentMethod;
  spent_on: string;
  created_at: string;
  updated_at: string;
}

export interface Sale {
  id: number;
  description: string;
  comment: string;
  payment_method: PaymentMethod;
  received_on: string;
  created_at: string;
  updated_at: string;
}

export interface SaleItem {
  id: number;
  sale_id: number;
  item_id: number;
  quantity: number;
  unit_price: number;
  created_at: string;
}

export interface Shop {
  id: number;
  shop_name: string;
  owner_name: string;
  phone: string;
  address: string;
  created_at: string;
  updated_at: string;
}

export interface Setting {
  key: string;
  value: string;
  updated_at: string;
}

export interface RecentActivity {
  id: number;
  type: "sale" | "expense";
  time: string;
  description: string;
  items?: string[]; // Sale ke multiple items ke liye
  method: string;
  amount: number;
}
