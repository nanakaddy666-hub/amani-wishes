export type Category = "women" | "men" | "body" | "hair" | "makeup";

export type MakeupSub =
  | "eyes"
  | "lips"
  | "eyeshadow"
  | "lipstick"
  | "lipgloss";

export interface Product {
  id: string;
  name: string;
  category: Category;
  sub?: MakeupSub;
  description: string;
  price: number;
  badge?: string | null;
  icon: string;
  image?: string;
  sizes: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  category: Category;
  price: number;
  size: string;
  quantity: number;
  giftWrap: boolean;
  icon: string;
  image?: string;
}

export type OrderItem = CartItem;

export interface CustomerInfo {
  fullName: string;
  phone: string;
  address: string;
  notes?: string;
}