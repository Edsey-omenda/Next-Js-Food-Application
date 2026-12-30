"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./nav-link.module.css";

export default function NavLink({ href, children, onClick }) {
  const path = usePathname();
  const active = path === href || path.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={path === href ? "page" : undefined}
      className={active ? `${styles.link} ${styles.active}` : styles.link}
    >
      {children}
    </Link>
  );
}
