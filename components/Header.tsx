"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#tentang", label: "Tentang" },
  { href: "#pilar", label: "Pendekatan" },
  { href: "#produk", label: "Produk" },
  { href: "#undangan", label: "Undangan" },
  { href: "#sosmed", label: "Sosmed" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`header ${scrolled ? "header--solid" : ""}`}>
      <div className="container header__bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <Image src="/img/ikan.webp" alt="" width={44} height={30} priority />
          <span>SIGEMBULOGIC</span>
        </a>

        <nav className="nav" aria-label="Menu utama">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn--gold btn--sm header__cta"
          href="https://lynk.id/sigembulogic"
          target="_blank"
          rel="noopener noreferrer"
        >
          Semua Link
        </a>

        <button
          className="burger"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`drawer ${open ? "drawer--open" : ""}`}>
        <nav aria-label="Menu mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            className="btn btn--gold"
            href="https://lynk.id/sigembulogic"
            target="_blank"
            rel="noopener noreferrer"
          >
            Semua Link @sigembulogic
          </a>
        </nav>
      </div>
    </header>
  );
}
