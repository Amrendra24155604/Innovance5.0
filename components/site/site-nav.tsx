"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, Ticket, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

function Logo() {
  return (
    <Link
      href="/#top"
      className="group flex items-center gap-3"
      aria-label={`${site.name} ${site.edition} home`}
    >
      <span className="relative grid h-11 w-11 place-items-center overflow-hidden bg-wec-red">
        <span className="font-display text-2xl font-black italic leading-none text-white">05</span>
        <span className="absolute bottom-0 left-0 h-1.5 w-full bg-wec-yellow" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl font-black uppercase italic tracking-wide text-white sm:text-2xl">
          Innovance <span className="text-wec-yellow">5.0</span>
        </span>
        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.24em] text-white/60">
          IoT Lab · KIIT
        </span>
      </span>
    </Link>
  );
}

export function SiteNav() {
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

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled
          ? "border-white/10 bg-navy/95 shadow-[0_14px_40px_rgba(2,10,30,0.35)] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative px-2 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white"
            >
              <span className="mr-1.5 text-wec-yellow/80">{link.index}</span>
              {link.label}
              <span className="absolute inset-x-2 bottom-0.5 h-0.5 origin-left scale-x-0 bg-wec-yellow transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/#experience"
            className="hidden min-h-10 items-center gap-2 bg-wec-yellow px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-white xl:inline-flex"
          >
            <Ticket size={14} />
            Passes ₹259
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center border border-white/20 text-white transition-colors hover:border-wec-yellow hover:text-wec-yellow lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "grid overflow-hidden border-t border-white/10 bg-navy transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-transparent opacity-0",
        )}
      >
        <div className="min-h-0">
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/8 py-3 font-display text-2xl font-bold uppercase italic text-white/90"
              >
                <span>
                  <span className="mr-3 font-mono text-[10px] not-italic tracking-widest text-wec-yellow">
                    {link.index}
                  </span>
                  {link.label}
                </span>
                <ArrowUpRight size={18} className="text-white/45" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
