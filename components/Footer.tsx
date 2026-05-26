import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.brand}>Amani Wishes</div>

      <nav className={styles.links}>
        <a
          href="https://www.instagram.com/amani.wishes6"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Instagram
        </a>

        <a
          href="https://wa.me/96181023772"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          WhatsApp
        </a>

        <Link href="/#about" className={styles.link}>
          About
        </Link>
      </nav>
    </footer>
  );
}