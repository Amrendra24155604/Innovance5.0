"use client";

import {
  Globe2,
  Hotel,
  Phone,
  Printer,
  Shirt,
} from "lucide-react";
import {
  contacts,
  experience,
  otherOptions,
  primaryBenefits,
  secondaryBenefits,
  secondaryTiers,
  story,
} from "@/lib/site";
import { DirectionalCard, StaggeredDeck } from "./MotionCard";

const optionIcons = {
  globe: Globe2,
  hotel: Hotel,
  printer: Printer,
  shirt: Shirt,
} as const;
/**
 * Missing Website 2 Cards — Section 02 Addition:
 * "The Story — Why, Who and What" (story.chapters 01–03)
 */
export function StoryChaptersAddition() {
  return (
    <div className="mx-auto mt-10 w-full max-w-7xl">
      <StaggeredDeck
        direction="up"
        className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3"
      >
        {story.chapters.map((chapter, idx) => {
          const surface =
            idx === 0
              ? "bg-ice/88 text-night border-navy/15 border-t-4 border-t-red"
              : idx === 1
                ? "bg-navy/88 text-white border-sky/25 border-t-4 border-t-electric"
                : "bg-royal/88 text-white border-white/20 border-t-4 border-t-yellow";
          const label = idx === 0 ? "WHY" : idx === 1 ? "WHO" : "WHAT";

          return (
            <article
              key={chapter.number}
              data-deck-item
              className={`card-text-outline card-surface clip-corner-sm flex flex-col justify-between border p-6 backdrop-blur-[3px] sm:p-7 ${surface}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${idx === 0 ? "text-red" : "text-yellow"
                      }`}
                  >
                    {chapter.number} {"//"} {label}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-black uppercase italic leading-none">
                  {chapter.title}
                </h3>
                <p
                  className={`mt-3 font-sans text-xs leading-relaxed sm:text-sm ${idx === 0 ? "text-navy" : "text-ice"
                    }`}
                >
                  {chapter.body}
                </p>
              </div>
            </article>
          );
        })}
      </StaggeredDeck>
    </div>
  );
}

/**
 * Missing Website 2 Cards — Section 06 Additions:
 * 1. The Payoff: Rewards & Judging
 * 2. Track Record: Recent Events (Encode 5.0, GreyHat [featured], Ideathon, E-MUN, Hacktoberfest '25)
 * 3. Partners: Secondary Tiers (Class A–D), Benefits & Other Options
 */
export function PayoffAndTrackRecordAdditions() {
  return (
    <div className="mx-auto mt-10 w-full max-w-7xl space-y-12">
      {/* 1. The Payoff: 4 Rewards + Judging */}
      <div>
        <StaggeredDeck
          direction="up"
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {experience.rewards.map((reward, idx) => {
            const surface =
              idx === 0
                ? "bg-red/88 text-white border-white/20"
                : idx === 1
                  ? "bg-navy/88 text-white border-sky/25"
                  : idx === 2
                    ? "bg-royal/88 text-white border-white/20"
                    : "bg-ice/88 text-night border-navy/15";
            return (
              <article
                key={reward.title}
                data-deck-item
                className={`card-text-outline card-surface clip-corner-sm flex flex-col justify-between border p-6 backdrop-blur-[3px] ${surface}`}
              >
                <div>
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${idx === 3 ? "text-red" : "text-yellow"
                      }`}
                  >
                    REWARD 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-black uppercase italic leading-tight">
                    {reward.title}
                  </h3>
                </div>
                <p
                  className={`mt-3 font-sans text-xs leading-relaxed ${idx === 3 ? "text-navy" : "text-ice"
                    }`}
                >
                  {reward.detail}
                </p>
              </article>
            );
          })}
        </StaggeredDeck>

        <DirectionalCard
          direction="up"
          className="card-text-outline card-surface clip-corner-sm mt-4 border border-sky/25 bg-night/88 px-6 py-4 backdrop-blur-[3px]"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky">
            {experience.judging}
          </p>
        </DirectionalCard>
      </div>

      {/* 2. Secondary Sponsorship Tiers, Benefits & Other Options */}
      <div className="space-y-5">
        <StaggeredDeck
          direction="up"
          className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4"
        >
          {secondaryTiers.map((st, idx) => (
            <article
              key={st.name}
              data-deck-item
              className="card-text-outline card-surface clip-corner-sm flex flex-col justify-between border border-sky/25 bg-night/88 p-3.5 backdrop-blur-[3px] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky">
                  0{idx + 1}
                </span>
                <span
                  className="h-2 w-5"
                  style={{ backgroundColor: st.accent }}
                />
              </div>
              <h3 className="mt-2.5 font-display text-xl font-black uppercase italic text-white sm:mt-3 sm:text-2xl">
                {st.name}
              </h3>
              <p className="mt-1 font-display text-xl font-bold italic text-yellow tabular-nums sm:text-2xl">
                {st.price}
              </p>
            </article>
          ))}
        </StaggeredDeck>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          <DirectionalCard
            direction="left"
            className="card-text-outline card-surface clip-corner-sm border border-sky/25 bg-navy/88 p-6 backdrop-blur-[3px]"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-yellow">
              PRIMARY TIER BENEFITS
            </p>
            <ul className="mt-3 space-y-2">
              {primaryBenefits.map((b) => (
                <li
                  key={b}
                  className="font-sans text-xs leading-relaxed text-ice sm:text-sm"
                >
                  · {b}
                </li>
              ))}
            </ul>
          </DirectionalCard>

          <DirectionalCard
            direction="right"
            className="card-text-outline card-surface clip-corner-sm border border-sky/25 bg-navy/88 p-6 backdrop-blur-[3px]"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-electric">
              SECONDARY TIER BENEFITS
            </p>
            <ul className="mt-3 space-y-2">
              {secondaryBenefits.map((b) => (
                <li
                  key={b}
                  className="font-sans text-xs leading-relaxed text-ice sm:text-sm"
                >
                  · {b}
                </li>
              ))}
            </ul>
          </DirectionalCard>
        </div>

        <StaggeredDeck
          direction="up"
          className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4"
        >
          {otherOptions.map((opt) => {
            const Icon = optionIcons[opt.icon];
            return (
              <article
                key={opt.name}
                data-deck-item
                className="card-text-outline card-surface group clip-corner-sm flex items-center gap-2.5 border border-sky/25 bg-ice/88 p-3.5 text-night backdrop-blur-[3px] sm:gap-3 sm:p-4"
              >
                <Icon className="h-4 w-4 shrink-0 text-red transition-transform duration-200 group-hover:scale-110" />
                <span className="font-display text-base font-black uppercase italic leading-tight sm:text-lg">
                  {opt.name}
                </span>
              </article>
            );
          })}
        </StaggeredDeck>
      </div>
    </div>
  );
}

/**
 * Missing Website 2 Cards — Section 07 Addition:
 * Remaining Coordinators (Om, Sai Suman, Aadyaaa)
 */
export function AdditionalCoordinators() {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      {contacts.slice(4).map((c) => (
        <a
          key={c.name}
          href={c.href}
          data-card-ready="true"
          className="card-text-outline card-surface card-interactive group flex items-center justify-between rounded-sm border border-white/15 bg-navy/88 p-4 backdrop-blur-[3px] hover:border-red"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
              {c.role}
            </p>
            <p className="mt-1 font-display text-xl font-bold uppercase italic text-white">
              {c.name}
            </p>
            <p className="mt-0.5 font-sans text-xs text-ice">{c.phone}</p>
          </div>
          <Phone className="h-4 w-4 text-red transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-12" />
        </a>
      ))}
    </div>
  );
}
