export type OrderStatus =
  | "placed"
  | "accepted"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type Chef = {
  id: string;
  user_id: string | null;
  name: string;
  kitchen_name: string;
  city: string;
  area: string;
  bio: string | null;
  avatar_url: string | null;
  is_veg_only: boolean;
  rating: number;
  active: boolean;
};

export type MenuItem = {
  id: string;
  chef_id: string;
  name: string;
  description: string | null;
  price: number;
  is_veg: boolean;
  image_url: string | null;
  available: boolean;
};

export type OrderItem = {
  id: string;
  order_id: string;
  menu_item_id: string;
  name_at_order: string;
  price_at_order: number;
  qty: number;
};

export type Order = {
  id: string;
  customer_id: string;
  chef_id: string;
  status: OrderStatus;
  delivery_address: string;
  contact_phone: string | null;
  total: number;
  placed_at: string;
};

export type CartLine = {
  itemId: string;
  chefId: string;
  name: string;
  price: number;
  isVeg: boolean;
  qty: number;
};
