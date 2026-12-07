import { ArrowUpRight, Camera, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { contacts, site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Spotlight } from "@/components/ui/spotlight";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-b border-white/10 bg-[#070b13] py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid-fine opacity-[0.12]" />
      <Spotlight className="-left-40 top-0" color="rgba(30,91,255,0.16)" />
      <Spotlight className="-right-40 bottom-0" color="rgba(225,6,0,0.16)" delay={1.3} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              index="06"
              kicker="Contact us"
              title={
                <>
                  Talk to the <span className="text-wec-red">Innovance team</span>
                </>
              }
              description="For event, partnership or media enquiries, reach the team directly. We will point you to the right person."
            />

            <Reveal delay={0.12}>
              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex min-h-14 items-center gap-4 border border-white/10 bg-white/[0.025] px-4 transition-colors hover:border-wec-red"
                >
                  <Mail size={17} className="shrink-0 text-wec-red" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-sm text-white/80 group-hover:text-white">
                      {site.email}
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-white/25 group-hover:text-wec-yellow" />
                </a>

                <a
                  href={site.website}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-14 items-center gap-4 border border-white/10 bg-white/[0.025] px-4 transition-colors hover:border-wec-blue"
                >
                  <Globe2 size={17} className="shrink-0 text-wec-blue" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                      Website
                    </span>
                    <span className="mt-0.5 block font-mono text-sm text-white/80 group-hover:text-white">
                      {site.websiteLabel}
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-white/25 group-hover:text-wec-yellow" />
                </a>

                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-14 items-center gap-4 border border-white/10 bg-white/[0.025] px-4 transition-colors hover:border-wec-yellow"
                >
                  <Camera size={17} className="shrink-0 text-wec-yellow" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                      Instagram
                    </span>
                    <span className="mt-0.5 block font-mono text-sm text-white/80 group-hover:text-white">
                      @iotlabkiit
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-white/25 group-hover:text-wec-yellow" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-4 flex items-start gap-3 border border-white/10 bg-white/[0.025] p-4">
                <MapPin size={17} className="mt-0.5 shrink-0 text-wec-red" />
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{site.address}</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wec-yellow">
                  Team contacts
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                  {String(contacts.length).padStart(2, "0")} contacts
                </span>
              </div>
            </Reveal>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {contacts.map((contact, index) => (
                <Reveal key={contact.name} delay={index * 0.05}>
                  <a
                    href={contact.href}
                    className="group flex min-h-[104px] items-center justify-between gap-3 border border-white/10 bg-white/[0.025] p-4 transition-colors hover:border-wec-red"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-wec-yellow/80">
                        {contact.role}
                      </span>
                      <span className="mt-1 block font-display text-xl font-bold uppercase italic leading-tight text-white/85 group-hover:text-white">
                        {contact.name}
                      </span>
                      <span className="mt-1.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-white/55">
                        <Phone size={11} className="text-wec-red" />
                        {contact.phone}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-white/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wec-yellow"
                    />
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-4 border border-white/10 bg-white/[0.025] p-5">
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-white/45">
                  Prefer a single conversation? Write to{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-wec-yellow underline decoration-wec-yellow/40 underline-offset-4 hover:text-white"
                  >
                    {site.email}
                  </a>{" "}
                  and we will route you to the right lead.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
