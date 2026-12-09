import Link from "next/link";
import { ArrowUpRight, Camera, Globe, Mail, MapPin, Phone } from "lucide-react";
import { contacts, navLinks, site } from "@/lib/site";
import { Marquee } from "@/components/ui/marquee";
import { Countdown } from "./countdown";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-x-0 top-0 h-2 bg-wec-red" />

      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_0.55fr_0.85fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center overflow-hidden bg-wec-red">
                <span className="font-display text-2xl font-black italic leading-none text-white">05</span>
                <span className="absolute bottom-0 left-0 h-1.5 w-full bg-wec-yellow" />
              </span>
              <div>
                <p className="font-display text-2xl font-black uppercase italic leading-none">
                  Innovance <span className="text-wec-yellow">5.0</span>
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-white/50">
                  IoT Lab · KIIT
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Two days of building, shipping and showing up: a hackathon, game dev, EDM night
              and a social close at KIIT University.
            </p>
            <div className="mt-6">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/50">
                The countdown is on
              </p>
              <Countdown compact />
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
              Explore
            </p>
            <ul className="mt-4 space-y-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex min-h-9 items-center gap-2 font-display text-lg font-bold uppercase italic text-white/65 transition-colors hover:text-wec-yellow"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/55">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-wec-red" />
                <span>{site.address}</span>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex min-h-10 items-center gap-3 hover:text-white"
                >
                  <Mail size={15} className="shrink-0 text-wec-yellow" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-3 hover:text-white"
                >
                  <Globe size={15} className="shrink-0 text-wec-blue" />
                  {site.websiteLabel}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-3 hover:text-white"
                >
                  <Camera size={15} className="shrink-0 text-wec-red" />
                  @iotlabkiit
                </a>
              </li>
              <li>
                <a
                  href={contacts[0].href}
                  className="inline-flex min-h-10 items-center gap-3 hover:text-white"
                >
                  <Phone size={15} className="shrink-0 text-wec-yellow" />
                  {contacts[0].name} · {contacts[0].phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 IoT Lab KIIT · Event brochure</p>
          <p>Innovance 5.0 · 9 &amp; 10 January 2027 · KIIT University</p>
        </div>
      </div>

      <Marquee duration={36} className="pointer-events-none select-none border-t border-white/10 py-3">
        <div className="flex items-center gap-8 pr-8">
          {["Innovance 5.0", "Make something real", "IoT Lab KIIT", "9—10 Jan 2027"].map(
            (word, index) => (
              <span
                key={`${word}-${index}`}
                className="text-outline-faint whitespace-nowrap font-display text-7xl font-black uppercase italic leading-none sm:text-9xl"
              >
                {word}
                <span className="ml-8 text-wec-red">✦</span>
              </span>
            ),
          )}
        </div>
      </Marquee>
    </footer>
  );
}
