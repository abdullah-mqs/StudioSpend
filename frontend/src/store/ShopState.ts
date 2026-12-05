import { createSignal } from "solid-js"
import type { Shop } from "../types/types";


export const [shopData, setShopData] = createSignal<Shop>({
  id: 1,
  shop_name: "",
  owner_name: "",
  phone: "",
  address: "",
  created_at: "",
  updated_at: "",
})
