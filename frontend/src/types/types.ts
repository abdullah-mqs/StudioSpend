export type PaymentMethod = 'cash' | 'jazzcash' | 'easypaisa' | 'bank';

export interface ExpenseCategory {
  id: number;
  name: string;
  createdAt: string;
}

export interface SalesCategory {
  id: number;
  name: string;
  createdAt: string;
}

export interface Expense {
  id: number;
  title: string;
  categoryId: number;
  amount: number; // paisa mein
  description: string;
  comment: string;
  paymentMethod: PaymentMethod;
  spentOn: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export interface Sale {
  id: number;
  title: string;
  categoryId: number;
  amount: number; // paisa mein
  description: string;
  comment: string;
  paymentMethod: PaymentMethod;
  receivedOn: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export interface Shop {
  id: number;
  shopName: string;
  ownerName: string;
  phone: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface Setting {
  key: string;
  value: string;
  updatedAt: string;
}
