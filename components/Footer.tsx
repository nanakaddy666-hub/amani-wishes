import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.brand}>Amani Wishes</div>
      <nav className={styles.links}>
        <Link href="https://instagram.com" target="_blank" className={styles.link}>Instagram</Link>
        <Link href="/#contact" className={styles.link}>Contact</Link>
        <Link href="/#about" className={styles.link}>About</Link>
      </nav>
      <p className={styles.copy}>© {new Date().getFullYear()} Amani Wishes. All rights reserved.</p>
    </footer>
  );
}