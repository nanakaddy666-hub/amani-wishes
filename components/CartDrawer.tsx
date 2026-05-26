"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart-store";
import styles from "./CartDrawer.module.css";

type Step = "cart" | "checkout" | "thankyou";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalPrice,
    clearCart,
  } = useCartStore();

  const [step, setStep] = useState<Step>("cart");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const subtotal = totalPrice();
const deliveryFee = items.length > 0 ? 3 : 0;
const total = subtotal + deliveryFee;

  const validate = () => {
    const e: Partial<typeof form> = {};

    if (!form.fullName.trim()) e.fullName = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.address.trim()) e.address = "Required";

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      const orderId = crypto.randomUUID();

      const response = await fetch("/api/send-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          orderId,

          customer: form,

          items: items.map((i) => ({
            id: i.id,
            productId: i.productId,
            name: i.name,
            category: i.category,
            size: i.size,
            quantity: i.quantity,
            price: i.price,
            giftWrap: i.giftWrap,
          })),

          total,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error("Order failed");
      }

      clearCart();

      setStep("thankyou");
    } catch (error) {
      console.error(error);

      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    closeCart();

    setTimeout(() => {
      if (step === "thankyou") {
        setStep("cart");

        setForm({
          fullName: "",
          phone: "",
          address: "",
          notes: "",
        });
      }
    }, 400);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`${styles.overlay} ${
          isOpen ? styles.overlayOpen : ""
        }`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <aside
        className={`${styles.drawer} ${
          isOpen ? styles.drawerOpen : ""
        }`}
      >
        {/* Header */}
        <div className={styles.head}>
          <span className={styles.headTitle}>
            {step === "cart" && "Your Cart"}
            {step === "checkout" && "Checkout"}
            {step === "thankyou" && "Order Placed"}
          </span>

          <button
            className={styles.closeBtn}
            onClick={handleClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* CART */}
        {step === "cart" && (
          <>
            <div className={styles.items}>
              {items.length === 0 ? (
                <div className={styles.empty}>
                  <span className={styles.emptyIcon}>◇</span>

                  <p>Your cart is empty</p>

                  <small>Add products to get started</small>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className={styles.item}>
                    <div className={styles.itemImg}>
                      {item.icon}
                    </div>

                    <div className={styles.itemInfo}>
                      <p className={styles.itemName}>
                        {item.name}
                      </p>

                      <p className={styles.itemMeta}>
                        Size: {item.size}{" "}
                        {item.giftWrap &&
                          "· 🎁 Gift wrap"}
                      </p>

                      <div className={styles.itemQtyRow}>
                        <div className={styles.qtyWrap}>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1
                              )
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>

                        <span className={styles.itemPrice}>
                          $
                          {(
                            item.price * item.quantity
                          ).toFixed(2)}
                        </span>
                      </div>

                      <button
                        className={styles.removeBtn}
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className={styles.cartFooter}>
                <div className={styles.totalRow}>
  <span>Subtotal</span>

  <span className={styles.totalVal}>
    ${subtotal.toFixed(2)}
  </span>
</div>

<div className={styles.totalRow}>
  <span>Delivery</span>

  <span className={styles.totalVal}>
    ${deliveryFee.toFixed(2)}
  </span>
</div>

<div className={styles.totalRow}>
  <span>Total</span>

  <span className={styles.totalVal}>
    ${total.toFixed(2)}
  </span>
</div>

                <button
                  className={styles.checkoutBtn}
                  onClick={() => setStep("checkout")}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* CHECKOUT */}
        {step === "checkout" && (
          <div className={styles.checkoutWrap}>
            <button
              className={styles.backBtn}
              onClick={() => setStep("cart")}
            >
              ← Back to Cart
            </button>

            <div className={styles.orderSummary}>
              <p className={styles.summaryLabel}>
                Order Summary
              </p>

              {items.map((i) => (
                <div
                  key={i.id}
                  className={styles.summaryRow}
                >
                  <span>
                    {i.name} × {i.quantity}
                  </span>

                  <span>
                    $
                    {(
                      i.price * i.quantity
                    ).toFixed(2)}
                  </span>
                </div>
              ))}

              <div className={styles.summaryRow}>
  <span>Subtotal</span>

  <span>${subtotal.toFixed(2)}</span>
</div>

<div className={styles.summaryRow}>
  <span>Delivery</span>

  <span>${deliveryFee.toFixed(2)}</span>
</div>

<div
  className={`${styles.summaryRow} ${styles.summaryTotal}`}
>
  <span>Total</span>

  <span>${total.toFixed(2)}</span>
</div>
            </div>

            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>
                  Full Name *
                </label>

                <input
                  className={`${styles.formInput} ${
                    errors.fullName
                      ? styles.inputError
                      : ""
                  }`}
                  placeholder="e.g. Lara Khalil"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      fullName: e.target.value,
                    })
                  }
                />

                {errors.fullName && (
                  <span className={styles.errMsg}>
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>
                  Phone Number *
                </label>

                <input
                  className={`${styles.formInput} ${
                    errors.phone
                      ? styles.inputError
                      : ""
                  }`}
                  placeholder="+961 70 000 000"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                />

                {errors.phone && (
                  <span className={styles.errMsg}>
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>
                  Address / Location *
                </label>

                <input
                  className={`${styles.formInput} ${
                    errors.address
                      ? styles.inputError
                      : ""
                  }`}
                  placeholder="Beirut, Hamra Street..."
                  value={form.address}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      address: e.target.value,
                    })
                  }
                />

                {errors.address && (
                  <span className={styles.errMsg}>
                    {errors.address}
                  </span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>
                  Notes (optional)
                </label>

                <textarea
                  className={styles.formTextarea}
                  placeholder="Any special requests..."
                  rows={3}
                  value={form.notes}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      notes: e.target.value,
                    })
                  }
                />
              </div>

              <button
                className={styles.submitBtn}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading
                  ? "Placing Order..."
                  : "Submit Order"}
              </button>
            </div>
          </div>
        )}

        {/* THANK YOU */}
        {step === "thankyou" && (
          <div className={styles.thankyou}>
            <div className={styles.thankyouIcon}>
              ✦
            </div>

            <h3 className={styles.thankyouTitle}>
              Thank You!
            </h3>

            <p className={styles.thankyouText}>
              Your order was received.
              <br />
              We will contact you soon.
            </p>

            <button
              className={styles.checkoutBtn}
              onClick={handleClose}
              style={{ marginTop: "2rem" }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}