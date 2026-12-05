import { createSignal } from "solid-js";

export type Tab = "dashboard" | "sales" | "expenses" | "reports" | "backup" | "settings";
export const [activeTab, setActiveTab] = createSignal<Tab>("dashboard");
