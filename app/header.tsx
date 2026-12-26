"use client";
import Link from "next/link";
import StretchUnderline from "./stretch-underline";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
export default function Header() {
  const path = usePathname();
  const [open, set] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
    >
      <Link className="brand" href="/" onClick={() => set(false)}>
        rely.studio
      </Link>
      <button
        ref={button}
        className="md:hidden p-2"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={open ? "open" : ""}>
        {["Work", "Lab", "About", "Contact"].map((label) => {
          const href = "/" + label.toLowerCase();
          return (
            <Link
              key={href}
              href={href}
              aria-current={
                path.split("/")[1] === href.slice(1) ? "page" : undefined
              }
              onClick={() => set(false)}
            >
              {label}
              {label === "Contact" && <ArrowUpRight size={17} />}
            </Link>
          );
        })}
        <StretchUnderline />
      </nav>
    </header>
  );
}
