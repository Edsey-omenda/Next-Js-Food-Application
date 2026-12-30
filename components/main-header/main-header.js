"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import LogoImg from "@/assets/logo.png";
import styles from "./main-header.module.css";
import MainHeaderBackground from "@/components/main-header/main-header-background";
import NavLink from "./nav-link";

const links = [
  ["/meals", "Meals"],
  ["/guides", "Guides"],
  ["/community", "Community"],
  ["/planner", "Planner"],
  ["/shopping-list", "Shopping List"],
  ["/my-kitchen", "My Kitchen"],
  ["/about", "About"],
];

export default function MainHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <MainHeaderBackground />
      <header
        className={styles.header}
        onKeyDown={(event) => event.key === "Escape" && close()}
      >
        <Link className={styles.logo} href="/" onClick={close}>
          <Image src={LogoImg} alt="" sizes="5rem" priority />
          NextLevel Food
        </Link>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="main-menu"
          aria-label="Main"
          className={open ? `${styles.nav} ${styles.open}` : styles.nav}
        >
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <NavLink href={href} onClick={close}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
