"use client";
import Link from "next/link";
import StretchUnderline from "./stretch-underline";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function Header() {
  const path = usePathname();
  const [compact, setCompact] = useState(false);
  const home = useRef<HTMLAnchorElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let previous = Math.max(0, window.scrollY);
    function onScroll() {
      const y = Math.max(0, window.scrollY);
      // Ignore small reversals from trackpads and touch scrolling.
      if (y > 80 && Math.abs(y - previous) < 22) return;
      const collapse = y > 80 && y > previous;
      previous = y;
      if (collapse && document.activeElement?.matches("header a:focus-visible")) return;
      if (!collapse && document.activeElement === toggle.current) {
        requestAnimationFrame(() => home.current?.focus({ preventScroll: true }));
      }
      setCompact(collapse);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={compact ? "wrap compact" : "wrap"}>
      <button
        ref={toggle}
        className="brand expand-nav"
        aria-label="Show navigation"
        aria-controls="navigation"
        aria-expanded={!compact}
        inert={!compact}
        onClick={() => {
          setCompact(false);
          requestAnimationFrame(() => home.current?.focus({ preventScroll: true }));
        }}
      >
        r.
      </button>
      <Link ref={home} inert={compact} className="brand" href="/" aria-label="rely.studio">
        r<span>ely</span>.<span>studio</span>
      </Link>
      <nav id="navigation" inert={compact}>
        {["Work", "Lab", "About", "Contact"].map((label) => {
          const href = "/" + label.toLowerCase();
          return (
            <Link
              key={href}
              href={href}
              aria-current={
                path.split("/")[1] === href.slice(1) ? "page" : undefined
              }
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
