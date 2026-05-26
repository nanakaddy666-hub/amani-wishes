"use client";

import {
  Suspense,
  useMemo,
  useState,
  useEffect,
} from "react";

import { useSearchParams } from "next/navigation";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";

import type {
  Category,
  MakeupSub,
  Product,
} from "@/types";

import styles from "./page.module.css";

const CATS: { id: Category; label: string }[] = [
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "body", label: "Body" },
  { id: "hair", label: "Hair" },
  { id: "makeup", label: "Makeup" },
];

const CAT_IMAGES: Record<Category, string> = {
  women: "/img1.png",
  men: "/img2.png",
  body: "/img3.png",
  hair: "/img4.png",
  makeup: "/img5.png",
};

const MAKEUP_SUBS: {
  id: MakeupSub | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "eyes", label: "Eyes" },
  { id: "lips", label: "Lips" },
  { id: "eyeshadow", label: "Eyeshadow" },
  { id: "lipstick", label: "Lipstick" },
  { id: "lipgloss", label: "Lip Gloss" },
];

const CAT_META: Record<
  Category,
  { eyebrow: string; title: string }
> = {
  women: {
    eyebrow: "Women's Collection",
    title: "Perfumes for Her",
  },
  men: {
    eyebrow: "Men's Collection",
    title: "Perfumes for Him",
  },
  body: {
    eyebrow: "Body Collection",
    title: "Skincare & Mists",
  },
  hair: {
    eyebrow: "Hair Collection",
    title: "Hair Perfumes & Oils",
  },
  makeup: {
    eyebrow: "Makeup Collection",
    title: "Beauty Essentials",
  },
};

const STRIP_ITEMS = [
  "Women's Perfume",
  "Men's Perfume",
  "Body Collection",
  "Hair Mist",
  "Makeup",
  "Luxury Gifting",
];

function isCategory(
  value: string | null
): value is Category {
  return (
    value === "women" ||
    value === "men" ||
    value === "body" ||
    value === "hair" ||
    value === "makeup"
  );
}

function CollectionsInner() {
  const searchParams = useSearchParams();

  const catParam = searchParams.get("cat");

  const startCat: Category = isCategory(catParam)
    ? catParam
    : "women";

  const [activeCat, setActiveCat] =
    useState<Category>(startCat);

  const [activeSub, setActiveSub] =
    useState<MakeupSub | "all">("all");

  const [allProducts, setAllProducts] = useState<
    Product[]
  >([]);

  const [loading, setLoading] = useState(true);

  // ── FETCH PRODUCTS FROM ADMIN API ──────────
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(
          "/api/admin/products"
        );

        const data = await res.json();

        if (data.success) {
          setAllProducts(data.products);
        }
      } catch (error) {
        console.error(
          "Failed to load products",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // ── FILTER PRODUCTS ────────────────────────
  const products = useMemo(() => {
    return allProducts.filter((p) => {
      if (p.category !== activeCat) {
        return false;
      }

      if (
        activeCat === "makeup" &&
        activeSub !== "all"
      ) {
        return p.sub === activeSub;
      }

      return true;
    });
  }, [allProducts, activeCat, activeSub]);

  const meta = CAT_META[activeCat];

  return (
    <main>
      <Navbar />
      <CartDrawer />

      <section className={styles.heroStrip}>
        <img
          src="/logo2.png"
          alt="Amani Wishes Collection"
          className={styles.heroBanner}
        />
      </section>

      <div className={styles.strip}>
        <div className={styles.stripTrack}>
          {[...STRIP_ITEMS, ...STRIP_ITEMS].map(
            (item, i) => (
              <span
                key={`${item}-${i}`}
                className={styles.stripItem}
              >
                {item}
                <span className={styles.stripDot} />
              </span>
            )
          )}
        </div>
      </div>

      <div className={styles.catTabsImages}>
        {CATS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`${styles.catImageCard} ${
              activeCat === cat.id
                ? styles.catImageActive
                : ""
            }`}
            onClick={() => {
              setActiveCat(cat.id);
              setActiveSub("all");
            }}
          >
            <img
              src={CAT_IMAGES[cat.id]}
              alt={cat.label}
              className={styles.catImage}
            />

            <span className={styles.catOverlay}>
              View Collection
            </span>
          </button>
        ))}
      </div>

      {activeCat === "makeup" && (
        <div className={styles.subBar}>
          {MAKEUP_SUBS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`${styles.subChip} ${
                activeSub === s.id
                  ? styles.subChipActive
                  : ""
              }`}
              onClick={() =>
                setActiveSub(s.id)
              }
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <section className={styles.sectionHead}>
        <div>
          <p className={styles.secEyebrow}>
            {meta.eyebrow}
          </p>

          <h2 className={styles.secTitle}>
            {meta.title}
          </h2>
        </div>

        <span className={styles.productCount}>
          {products.length} products
        </span>
      </section>

      {loading ? (
        <div
          style={{
            padding: "4rem",
            textAlign: "center",
          }}
        >
          Loading products...
        </div>
      ) : (
        <section className={styles.productGrid}>
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
            />
          ))}
        </section>
      )}

      <Footer />
    </main>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={null}>
      <CollectionsInner />
    </Suspense>
  );
}