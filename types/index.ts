// ─── Product ────────────────────────────────────────────────
export type Category = "women" | "men" | "body" | "hair" | "makeup";

export type MakeupSub =
  | "eyes"
  | "lips"
  | "eyeshadow"
  | "lipstick"
  | "lipgloss";

export interface ProductVariant {
  size: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  sub?: MakeupSub | null;
  description: string;
  price: number;
  sizes: string[];
  variants?: ProductVariant[];
  badge?: string | null;
  image?: string | null;
  icon: string;
}

// ─── Cart ────────────────────────────────────────────────────
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  category: string;
  price: number;
  size: string;
  quantity: number;
  giftWrap: boolean;
  image?: string | null;
  icon: string;
}

// ─── Order ───────────────────────────────────────────────────
export type OrderStatus =
  | "new"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  category: string;
  size: string;
  quantity: number;
  price: number;
  giftWrap: boolean;
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  customer: CustomerInfo;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
}

// ─── Supabase row shape ─────────────────────────────────────
export interface OrderRow {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_notes: string | null;
  items: OrderItem[];
  total_price: number;
  status: OrderStatus;
  created_at: string;
}
