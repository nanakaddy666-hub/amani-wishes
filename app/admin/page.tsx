"use client";

import { useState, useEffect, useCallback } from "react";
import type { OrderStatus } from "@/types/index";

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = "women" | "men" | "body" | "hair" | "makeup";
type MakeupSub = "eyes" | "lips" | "eyeshadow" | "lipstick" | "lipgloss";
type Tab = "orders" | "products";

interface ProductVariant {
  size: string;
  price: number;
}

interface AdminProduct {
  id: string;
  name: string;
  category: Category;
  sub?: MakeupSub | null;
  description: string;
  price: number;
  sizes: string[];
  variants?: ProductVariant[];
  badge?: string | null;
  icon: string;
  image?: string | null;
}

interface AdminOrder {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_notes?: string;
  items: Array<{
    name: string;
    category: string;
    size: string;
    quantity: number;
    price: number;
    giftWrap: boolean;
  }>;
  total_price: number;
  status: OrderStatus;
  created_at: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "body", label: "Body" },
  { id: "hair", label: "Hair" },
  { id: "makeup", label: "Makeup" },
];

const MAKEUP_SUBS: { id: MakeupSub; label: string }[] = [
  { id: "eyes", label: "Eyes" },
  { id: "lips", label: "Lips" },
  { id: "eyeshadow", label: "Eyeshadow" },
  { id: "lipstick", label: "Lipstick" },
  { id: "lipgloss", label: "Lip Gloss" },
];

const STATUS_OPTIONS: { id: OrderStatus; label: string }[] = [
  { id: "new", label: "New" },
  { id: "in_progress", label: "In Progress" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

const ICONS = ["✿", "❀", "✾", "✽", "❋", "◈", "◇", "◆", "◉", "◎", "✦", "◐"];

const EMPTY_PRODUCT: Omit<AdminProduct, "id"> = {
  name: "",
  category: "women",
  sub: null,
  description: "",
  price: 0,
  sizes: [],
  badge: "",
  icon: "✿",
  image: "",
  variants: [],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function statusClass(s: OrderStatus) {
  return `status-badge status-${s}`;
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

// ─── Toast ────────────────────────────────────────────────────────────────────

function Toast({ msg, type }: { msg: string; type: "success" | "error" }) {
  return <div className={`admin-toast ${type}`}>{msg}</div>;
}

// ─── Product Modal ────────────────────────────────────────────────────────────

function ProductModal({
  product,
  onClose,
  onSave,
}: {
  product: Partial<AdminProduct> | null;
  onClose: () => void;
  onSave: (p: Partial<AdminProduct>) => Promise<void>;
}) {
  const isEdit = !!(product && product.id);

  const [form, setForm] = useState<Omit<AdminProduct, "id">>(() => {
    const base = product ? { ...EMPTY_PRODUCT, ...product } : { ...EMPTY_PRODUCT };

    if ((!base.variants || base.variants.length === 0) && base.sizes?.length) {
      base.variants = base.sizes.map((size) => ({
        size,
        price: base.price || 0,
      }));
    }

    return base;
  });

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = (k: keyof typeof form, v: unknown) =>
    setForm((f) => ({ ...f, [k]: v }));

  const addVariant = () => {
    const next = [...(form.variants || []), { size: "", price: 0 }];
    set("variants", next);
  };

  const updateVariant = (
    index: number,
    field: "size" | "price",
    value: string | number
  ) => {
    const next = [...(form.variants || [])];

    next[index] = {
      ...next[index],
      [field]: field === "price" ? Number(value) : value,
    };

    set("variants", next);
    set(
      "sizes",
      next
        .map((v) => v.size.trim())
        .filter(Boolean)
    );
  };

  const removeVariant = (index: number) => {
    const next = (form.variants || []).filter((_, i) => i !== index);

    set("variants", next);
    set(
      "sizes",
      next
        .map((v) => v.size.trim())
        .filter(Boolean)
    );
  };

  const uploadImage = async (file: File) => {
    try {
      setUploading(true);

      const data = new FormData();
      data.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (result.success) {
        set("image", result.url);
        alert("Image uploaded successfully.");
      } else {
        alert(result.message || "Image upload failed.");
        console.error(result);
      }
    } catch (error) {
      alert("Image upload failed.");
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.name.trim()) return alert("Product name is required.");
    if (!form.description.trim()) return alert("Description is required.");
    if (!form.category) return alert("Category is required.");

    if (!form.variants || form.variants.length === 0) {
      return alert("Add at least one size and price.");
    }

    if (form.variants.some((v) => !v.size.trim() || v.price <= 0)) {
      return alert("Each size must have a valid size and price.");
    }

    const cleanVariants = form.variants.map((v) => ({
      size: v.size.trim(),
      price: Number(v.price),
    }));

    const sizes = cleanVariants.map((v) => v.size);
    const basePrice = cleanVariants[0].price;

    setSaving(true);

    await onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      price: basePrice,
      sizes,
      variants: cleanVariants,
      image: form.image || null,
      icon: form.icon || "✿",
      id: (product as AdminProduct)?.id,
    });

    setSaving(false);
  };

  return (
    <div
      className="admin-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="admin-modal">
        <div className="admin-modal-head">
          <span className="admin-modal-title">
            {isEdit ? "Edit Product" : "Add New Product"}
          </span>
          <button className="admin-modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="admin-modal-body">
          <div className="admin-form">
            <div className="admin-form-group admin-form-full">
              <label className="admin-form-label">Product Name *</label>
              <input
                className="admin-form-input"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Rose Oud Intense"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Category *</label>
              <select
                className="admin-form-select"
                value={form.category}
                onChange={(e) => {
                  set("category", e.target.value);
                  set("sub", null);
                }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {form.category === "makeup" && (
              <div className="admin-form-group">
                <label className="admin-form-label">Makeup Subcategory</label>
                <select
                  className="admin-form-select"
                  value={form.sub ?? ""}
                  onChange={(e) => set("sub", e.target.value || null)}
                >
                  <option value="">— None —</option>
                  {MAKEUP_SUBS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="admin-form-group">
              <label className="admin-form-label">Badge</label>
              <input
                className="admin-form-input"
                value={form.badge ?? ""}
                onChange={(e) => set("badge", e.target.value || null)}
                placeholder="New, Bestseller, Limited"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Icon</label>
              <input
                className="admin-form-input"
                value={form.icon}
                onChange={(e) => set("icon", e.target.value || "✿")}
                placeholder="✿"
              />
            </div>

            <div className="admin-form-group admin-form-full">
              <label className="admin-form-label">Image URL or Upload</label>

              <input
                className="admin-form-input"
                value={form.image ?? ""}
                onChange={(e) => set("image", e.target.value || null)}
                placeholder="/img/product.jpg or https://..."
              />

              <input
                className="admin-form-input"
                type="file"
                accept="image/*"
                style={{ marginTop: "0.5rem" }}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  await uploadImage(file);
                }}
              />

              {uploading && (
                <p
                  style={{
                    fontSize: "0.7rem",
                    color: "var(--muted)",
                    marginTop: "0.4rem",
                  }}
                >
                  Uploading image...
                </p>
              )}

              {form.image && (
                <img
                  src={form.image}
                  alt="Preview"
                  style={{
                    marginTop: "0.75rem",
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    border: "1px solid var(--border)",
                  }}
                />
              )}
            </div>

            <div className="admin-form-group admin-form-full">
              <label className="admin-form-label">Description *</label>
              <textarea
                className="admin-form-textarea"
                rows={3}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Short product description..."
              />
            </div>

            <div className="admin-form-group admin-form-full">
              <label className="admin-form-label">Sizes & Prices *</label>

              {(form.variants || []).map((v, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "center",
                    marginBottom: "0.5rem",
                  }}
                >
                  <input
                    className="size-input"
                    value={v.size}
                    onChange={(e) =>
                      updateVariant(index, "size", e.target.value)
                    }
                    placeholder="3ml"
                  />

                  <input
                    className="size-input"
                    type="number"
                    min="0"
                    step="0.01"
                    value={v.price || ""}
                    onChange={(e) =>
                      updateVariant(index, "price", e.target.value)
                    }
                    placeholder="Price"
                  />

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeVariant(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <button
                type="button"
                className="btn btn-gold btn-sm"
                onClick={addVariant}
              >
                + Add Size Price
              </button>

              <p
                style={{
                  fontSize: "0.62rem",
                  color: "var(--muted)",
                  marginTop: "0.35rem",
                }}
              >
                Example: 3ml = 5$, 5ml = 8$, 10ml = 12$
              </p>
            </div>
          </div>
        </div>

        <div className="admin-modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-gold"
            onClick={handleSave}
            disabled={saving || uploading}
          >
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

function OrderModal({
  order,
  onClose,
  onStatusChange,
}: {
  order: AdminOrder;
  onClose: () => void;
  onStatusChange: (id: string, status: OrderStatus) => Promise<void>;
}) {
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<OrderStatus>(order.status);

  const save = async () => {
    setSaving(true);
    await onStatusChange(order.id, status);
    setSaving(false);
  };

  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal">
        <div className="admin-modal-head">
          <span className="admin-modal-title">
            Order #{order.id.slice(0, 8).toUpperCase()}
          </span>
          <button className="admin-modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="admin-modal-body">
          <div className="order-detail-grid">
            <div className="order-detail-box">
              <p className="order-detail-box-label">Customer</p>
              <div className="order-detail-row">
                <span className="order-detail-key">Name</span>
                <span className="order-detail-val">{order.customer_name}</span>
              </div>
              <div className="order-detail-row">
                <span className="order-detail-key">Phone</span>
                <span className="order-detail-val">{order.customer_phone}</span>
              </div>
              <div className="order-detail-row">
                <span className="order-detail-key">Address</span>
                <span className="order-detail-val">{order.customer_address}</span>
              </div>
              {order.customer_notes && (
                <div className="order-detail-row">
                  <span className="order-detail-key">Notes</span>
                  <span className="order-detail-val">{order.customer_notes}</span>
                </div>
              )}
            </div>

            <div className="order-detail-box">
              <p className="order-detail-box-label">Order Info</p>
              <div className="order-detail-row">
                <span className="order-detail-key">Date</span>
                <span className="order-detail-val">{fmtDate(order.created_at)}</span>
              </div>
              <div className="order-detail-row">
                <span className="order-detail-key">Total</span>
                <span className="order-detail-val" style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem" }}>
                  ${order.total_price.toFixed(2)}
                </span>
              </div>
              <div className="order-detail-row" style={{ marginTop: "0.5rem", flexDirection: "column", gap: "0.4rem" }}>
                <span className="order-detail-key">Status</span>
                <select
                  className="admin-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as OrderStatus)}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <p style={{ fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--teal)", marginBottom: "0.75rem" }}>
            Items
          </p>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Size</th>
                  <th>Qty</th>
                  <th>Gift</th>
                  <th style={{ textAlign: "right" }}>Price</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, i) => (
                  <tr key={i}>
                    <td className="admin-table-name">{item.name}</td>
                    <td><span className="cat-pill">{item.category}</span></td>
                    <td>{item.size}</td>
                    <td>{item.quantity}</td>
                    <td>{item.giftWrap ? "🎁 Yes" : "—"}</td>
                    <td style={{ textAlign: "right" }}>${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ textAlign: "right", marginTop: "1rem", paddingTop: "0.75rem", borderTop: "2px solid var(--ink)", fontFamily: "Georgia, serif", fontSize: "1.3rem" }}>
            Total: ${order.total_price.toFixed(2)}
          </div>
        </div>

        <div className="admin-modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
          <button className="btn btn-gold" onClick={save} disabled={saving}>
            {saving ? "Saving..." : "Update Status"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("orders");

  // Orders state
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [orderFilter, setOrderFilter] = useState<OrderStatus | "all">("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  // Products state
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productSearch, setProductSearch] = useState("");
  const [productCatFilter, setProductCatFilter] = useState<Category | "all">("all");
  const [editProduct, setEditProduct] = useState<Partial<AdminProduct> | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);

  // Toast
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Fetch Orders ────────────────────────────────────────────────────────────

  const fetchOrders = useCallback(async () => {
    setOrdersLoading(true);
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      if (data.success) setOrders(data.orders);
    } catch {
      showToast("Failed to load orders", "error");
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  // ── Fetch Products ──────────────────────────────────────────────────────────

  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (data.success) setProducts(data.products);
    } catch {
      showToast("Failed to load products", "error");
    } finally {
      setProductsLoading(false);
    }
  }, []);

  useEffect(() => { fetchOrders(); fetchProducts(); }, [fetchOrders, fetchProducts]);

  // ── Order status update ──────────────────────────────────────────────────────
  const deleteOrder = async (id: string) => {
  if (!confirm("Delete this order permanently?")) return;

  try {
    const res = await fetch("/api/admin/orders", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();

    if (data.success) {
      setOrders((prev) => prev.filter((o) => o.id !== id));
      setSelectedOrder(null);
      showToast("Order deleted");
    } else {
      showToast(data.message || "Failed to delete order", "error");
    }
  } catch {
    showToast("Failed to delete order", "error");
  }
};
  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
        setSelectedOrder(null);
        showToast("Order status updated");
      } else throw new Error();
    } catch {
      showToast("Failed to update order", "error");
    }
  };

  // ── Save product ─────────────────────────────────────────────────────────────

  const saveProduct = async (p: Partial<AdminProduct>) => {
    const isEdit = !!p.id;
    try {
      const res = await fetch("/api/admin/products", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p),
      });
      const data = await res.json();
      if (data.success) {
        await fetchProducts();
        setShowProductModal(false);
        setEditProduct(null);
        showToast(isEdit ? "Product updated" : "Product added");
      } else throw new Error();
    } catch {
      showToast("Failed to save product", "error");
    }
  };

  // ── Delete product ────────────────────────────────────────────────────────────

  const deleteProduct = async (id: string) => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    try {
      const res = await fetch("/api/admin/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        showToast("Product deleted");
      } else throw new Error();
    } catch {
      showToast("Failed to delete product", "error");
    }
  };

  // ── Filtered lists ────────────────────────────────────────────────────────────

  const filteredOrders = orders.filter((o) => {
    if (orderFilter !== "all" && o.status !== orderFilter) return false;
    if (orderSearch) {
      const q = orderSearch.toLowerCase();
      return (
        o.customer_name.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.customer_phone.includes(q)
      );
    }
    return true;
  });

  const filteredProducts = products.filter((p) => {
    if (productCatFilter !== "all" && p.category !== productCatFilter) return false;
    if (productSearch) {
      const q = productSearch.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return true;
  });

  // ── Stats ─────────────────────────────────────────────────────────────────────

  const stats = {
    total: orders.length,
    newOrders: orders.filter((o) => o.status === "new").length,
    revenue: orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total_price, 0),
    products: products.length,
  };

  // ── Logout ────────────────────────────────────────────────────────────────────

  const logout = () => {
    sessionStorage.removeItem("amani_admin");
    window.location.reload();
  };

  // ─── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <div className="admin-sidebar-brand-name">Amani Wishes</div>
          <div className="admin-sidebar-brand-sub">Admin Panel</div>
        </div>

        <nav className="admin-sidebar-nav">
          <button
            className={`admin-sidebar-item ${tab === "orders" ? "active" : ""}`}
            onClick={() => setTab("orders")}
          >
            <span className="admin-sidebar-icon">📦</span>
            Orders
            {stats.newOrders > 0 && (
              <span className="admin-sidebar-badge">{stats.newOrders}</span>
            )}
          </button>

          <button
            className={`admin-sidebar-item ${tab === "products" ? "active" : ""}`}
            onClick={() => setTab("products")}
          >
            <span className="admin-sidebar-icon">✦</span>
            Products
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-sidebar-logout" onClick={logout}>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        <div className="admin-topbar">
          <span className="admin-topbar-title">
            {tab === "orders" ? "Orders" : "Products"}
          </span>
          <span className="admin-topbar-meta">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </span>
        </div>

        <div className="admin-content">
          {/* Stats */}
          <div className="admin-stats">
            <div className="admin-stat">
              <span className="admin-stat-icon">📦</span>
              <p className="admin-stat-label">Total Orders</p>
              <p className="admin-stat-val">{stats.total}</p>
            </div>
            <div className="admin-stat">
              <span className="admin-stat-icon">🆕</span>
              <p className="admin-stat-label">New Orders</p>
              <p className="admin-stat-val teal">{stats.newOrders}</p>
            </div>
            <div className="admin-stat">
              <span className="admin-stat-icon">💰</span>
              <p className="admin-stat-label">Revenue</p>
              <p className="admin-stat-val">${stats.revenue.toFixed(0)}</p>
            </div>
            <div className="admin-stat">
              <span className="admin-stat-icon">✦</span>
              <p className="admin-stat-label">Products</p>
              <p className="admin-stat-val">{stats.products}</p>
            </div>
          </div>

          {/* ── ORDERS TAB ─────────────────────────────────────────────── */}
          {tab === "orders" && (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <span className="admin-panel-title">All Orders</span>
                <div className="admin-filter-bar">
                  <input
                    className="admin-search"
                    placeholder="Search name, phone, ID..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                  <select
                    className="admin-select"
                    value={orderFilter}
                    onChange={(e) => setOrderFilter(e.target.value as OrderStatus | "all")}
                  >
                    <option value="all">All Status</option>
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                  <button className="btn btn-ghost btn-sm" onClick={fetchOrders}>↻ Refresh</button>
                </div>
              </div>

              {ordersLoading ? (
                <div className="admin-loading">Loading orders</div>
              ) : filteredOrders.length === 0 ? (
                <div className="admin-empty">
                  <div className="admin-empty-icon">📭</div>
                  <p className="admin-empty-text">No orders found</p>
                </div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.id}>
                          <td style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "var(--muted)" }}>
                            #{order.id.slice(0, 8).toUpperCase()}
                          </td>
                          <td>
                            <div className="admin-table-name">{order.customer_name}</div>
                            <div className="admin-table-sub" style={{ maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {order.customer_address}
                            </div>
                          </td>
                          <td style={{ fontSize: "0.8rem" }}>{order.customer_phone}</td>
                          <td style={{ fontSize: "0.8rem" }}>{order.items.length} item{order.items.length !== 1 ? "s" : ""}</td>
                          <td style={{ fontFamily: "Georgia, serif", fontSize: "1rem" }}>
                            ${order.total_price.toFixed(2)}
                          </td>
                          <td>
                            <span className={statusClass(order.status)}>
                              {order.status.replace("_", " ")}
                            </span>
                          </td>
                          <td style={{ fontSize: "0.72rem", color: "var(--muted)", whiteSpace: "nowrap" }}>
                            {fmtDate(order.created_at)}
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: "0.4rem" }}>
                              <button
                                className="btn btn-ink btn-sm"
                                onClick={() => setSelectedOrder(order)}
                              >
                                View
                              </button>
                              <button
  className="btn btn-danger btn-sm"
  onClick={() => deleteOrder(order.id)}
>
  Delete
</button>
                              <select
                                className="admin-select"
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                              >
                                {STATUS_OPTIONS.map((s) => (
                                  <option key={s.id} value={s.id}>{s.label}</option>
                                ))}
                              </select>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ── PRODUCTS TAB ───────────────────────────────────────────── */}
          {tab === "products" && (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <span className="admin-panel-title">Product Catalog</span>
                <div className="admin-filter-bar">
                  <input
                    className="admin-search"
                    placeholder="Search products..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                  />
                  <select
                    className="admin-select"
                    value={productCatFilter}
                    onChange={(e) => setProductCatFilter(e.target.value as Category | "all")}
                  >
                    <option value="all">All Categories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                  <button
                    className="btn btn-gold"
                    onClick={() => { setEditProduct({}); setShowProductModal(true); }}
                  >
                    + Add Product
                  </button>
                </div>
              </div>

              {productsLoading ? (
                <div className="admin-loading">Loading products</div>
              ) : filteredProducts.length === 0 ? (
                <div className="admin-empty">
                  <div className="admin-empty-icon">✦</div>
                  <p className="admin-empty-text">No products found</p>
                </div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Icon</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Sizes</th>
                        <th>Badge</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((p) => (
                        <tr key={p.id}>
                          <td style={{ fontSize: "1.5rem", textAlign: "center" }}>{p.icon}</td>
                          <td>
                            <div className="admin-table-name">{p.name}</div>
                            <div className="admin-table-sub" style={{ maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {p.description}
                            </div>
                          </td>
                          <td>
                            <span className="cat-pill">{p.category}</span>
                            {p.sub && <span className="cat-pill" style={{ marginLeft: "0.3rem", background: "rgba(201,168,76,0.1)", color: "var(--gold-deep)" }}>{p.sub}</span>}
                          </td>
                          <td style={{ fontFamily: "Georgia, serif", fontSize: "1rem" }}>
                            ${p.price.toFixed(2)}
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", maxWidth: 180 }}>
                              {p.sizes.map((s) => (
                                <span key={s} style={{ fontSize: "0.6rem", padding: "0.15rem 0.45rem", border: "1px solid var(--border2)", borderRadius: 999, color: "var(--muted)" }}>
                                  {s}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td>
                            {p.badge ? (
                              <span style={{ fontSize: "0.58rem", padding: "0.2rem 0.5rem", background: "var(--ink)", color: "var(--gold)", letterSpacing: "0.1em" }}>
                                {p.badge}
                              </span>
                            ) : "—"}
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: "0.4rem" }}>
                              <button
                                className="btn btn-ghost btn-sm"
                                onClick={() => { setEditProduct(p); setShowProductModal(true); }}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => deleteProduct(p.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {selectedOrder && (
        <OrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={updateOrderStatus}
        />
      )}

      {showProductModal && (
        <ProductModal
          product={editProduct}
          onClose={() => { setShowProductModal(false); setEditProduct(null); }}
          onSave={saveProduct}
        />
      )}

      {/* Toast */}
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  );
}
