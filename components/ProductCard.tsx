"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Product, ProductVariant } from "@/types/index";
import { useCartStore } from "@/store/cart-store";
import { nanoid } from "@/lib/nanoid";
import styles from "./ProductCard.module.css";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCartStore();

  const variants: ProductVariant[] =
    product.variants && product.variants.length > 0
      ? product.variants
      : product.sizes.map((size) => ({
          size,
          price: product.price,
        }));

  const [selectedSize, setSelectedSize] = useState(variants[0]?.size || "");
  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [added, setAdded] = useState(false);

  const selectedVariant = useMemo(() => {
    return variants.find((v: ProductVariant) => v.size === selectedSize) || variants[0];
  }, [variants, selectedSize]);

  const selectedPrice = selectedVariant?.price || product.price;

  const handleAdd = () => {
    addItem({
      id: nanoid(),
      productId: product.id,
      name: product.name,
      category: product.category,
      price: selectedPrice,
      size: selectedSize,
      quantity,
      giftWrap,
      icon: product.icon,
      image: product.image || undefined,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}

        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={styles.image}
            sizes="(max-width:768px) 50vw, 25vw"
          />
        ) : (
          <span className={styles.placeholder}>{product.icon}</span>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.category}>
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          {product.sub &&
            ` · ${product.sub.charAt(0).toUpperCase() + product.sub.slice(1)}`}
        </p>

        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>
      </div>

      <div className={styles.footer}>
        <div className={styles.price}>
          ${selectedPrice}
          <span className={styles.priceSub}> / bottle</span>
        </div>

        <div className={styles.sizes}>
          {variants.map((v: ProductVariant) => (
            <button
              key={v.size}
              className={`${styles.sizePill} ${
                selectedSize === v.size ? styles.sizeActive : ""
              }`}
              onClick={() => setSelectedSize(v.size)}
            >
              {v.size}
            </button>
          ))}
        </div>

        <div className={styles.controls}>
          <div className={styles.qty}>
            <button
              className={styles.qtyBtn}
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              −
            </button>

            <span className={styles.qtyVal}>{quantity}</span>

            <button
              className={styles.qtyBtn}
              onClick={() => setQuantity(Math.min(99, quantity + 1))}
            >
              +
            </button>
          </div>

          <button
            className={`${styles.gift} ${giftWrap ? styles.giftOn : ""}`}
            onClick={() => setGiftWrap(!giftWrap)}
          >
            <span className={styles.giftBox} />
            Gift wrap
          </button>
        </div>

        <button
          className={`${styles.addBtn} ${added ? styles.addedBtn : ""}`}
          onClick={handleAdd}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}