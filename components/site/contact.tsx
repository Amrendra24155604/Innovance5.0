import { ArrowUpRight, Camera, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { contacts, site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
    accent: "text-wec-yellow",
  },
  {
    label: "Website",
    value: site.websiteLabel,
    href: site.website,
    icon: Globe2,
    accent: "text-wec-yellow",
  },
  {
    label: "Instagram",
    value: "@iotlabkiit",
    href: site.instagram,
    icon: Camera,
    accent: "text-wec-yellow",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-white/10 bg-wec-blue py-20 text-white sm:py-28"
    >
      <div className="absolute inset-0 bg-halftone opacity-15" />
      <div className="absolute inset-x-0 top-0 h-2 bg-wec-yellow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] font-bold tracking-[0.24em] text-wec-yellow">
                  08
                </span>
                <span className="h-px w-10 bg-wec-yellow" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">
                  Contact
                </span>
              </div>
              <h2 className="mt-5 font-display text-5xl font-black uppercase italic leading-[0.86] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
                Talk to
                <br />
                the <span className="text-wec-yellow">team.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
                Event, partnership or media enquiries — reach the right person directly.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-2">
                {channels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex min-h-14 items-center gap-4 border border-white/20 bg-navy/35 px-4 transition-colors hover:border-wec-yellow hover:bg-navy/55"
                  >
                    <channel.icon size={17} className={`shrink-0 ${channel.accent}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-white/50">
                        {channel.label}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-sm text-white/85">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-white/30 transition-colors group-hover:text-wec-yellow"
                    />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-3 flex items-start gap-3 border border-white/20 bg-navy/35 p-4">
                <MapPin size={17} className="mt-0.5 shrink-0 text-wec-yellow" />
                <div>
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-white/50">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{site.address}</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="flex items-end justify-between gap-4 border-b border-white/20 pb-3">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-wec-yellow">
                  Coordinators
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                  {String(contacts.length + 1).padStart(2, "0")} contacts
                </span>
              </div>
            </Reveal>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {contacts.map((contact, index) => (
                <Reveal key={contact.name} delay={index * 0.04}>
                  <a
                    href={contact.href}
                    className="group flex min-h-[100px] items-center justify-between gap-3 bg-cream p-4 text-navy transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-wec-red">
                        {contact.role}
                      </span>
                      <span className="mt-1 block font-display text-xl font-bold uppercase italic leading-tight">
                        {contact.name}
                      </span>
                      <span className="mt-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.04em] text-navy/60">
                        <Phone size={10} className="text-wec-red" />
                        {contact.phone}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-navy/25 transition-colors group-hover:text-wec-red"
                    />
                  </a>
                </Reveal>
              ))}

              <Reveal delay={contacts.length * 0.04}>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex min-h-[100px] items-center justify-between gap-3 bg-wec-yellow p-4 text-navy transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-wec-red">
                      General enquiries
                    </span>
                    <span className="mt-1 block font-display text-xl font-bold uppercase italic leading-tight">
                      IoT Lab, KIIT
                    </span>
                    <span className="mt-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.04em] text-navy/60">
                      <Mail size={10} className="text-wec-red" />
                      {site.email}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-navy/25 transition-colors group-hover:text-wec-red"
                  />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
