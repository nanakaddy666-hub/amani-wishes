"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const { totalItems, openCart } = useCartStore();
  const count = totalItems();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          Amani <em>Wishes</em>
        </Link>

        <div className={styles.links}>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </Link>
          ))}
        </div>

        <button className={styles.cartBtn} onClick={openCart} aria-label="Open cart">
          Cart
          {count > 0 && (
            <span className={styles.cartBadge}>{count}</span>
          )}
        </button>
      </nav>
    </header>
  );
}