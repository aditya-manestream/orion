"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FEATURED_TESTIMONIALS, getTestimonialLocation } from "@/lib/testimonials";
import { Reveal } from "./reveal";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Homepage: client quotes between Projects and Process.
 * Phones get a swipe row (CSS scroll-snap) with the next quote peeking in;
 * from lg up it becomes one lead quote over two shorter ones.
 */
export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = FEATURED_TESTIMONIALS.length;

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft + track.offsetLeft;
    let nearest = 0;
    cards.forEach((card, i) => {
      if (Math.abs(card.offsetLeft - left) < Math.abs(cards[nearest].offsetLeft - left)) {
        nearest = i;
      }
    });
    setActive(nearest);
  }

  return (
    <section id="testimonials" className="bg-navy-deep">
      <div className="mx-auto max-w-[1400px] px-6 py-[clamp(74px,9vw,140px)] sm:px-8 lg:px-16">
        <Reveal className="border-b border-white/[0.14] pb-[clamp(24px,2.6vw,34px)]">
          <span className="font-mono text-[clamp(11px,1vw,13px)] tracking-[0.3em] text-apricot uppercase">
            08 / Client words
          </span>
          <h2 className="mt-3 text-balance font-display text-[clamp(32px,4.2vw,64px)] leading-none font-semibold tracking-[-0.025em] text-white">
            From the people who signed off
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-[clamp(28px,3.4vw,48px)]">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            role="region"
            aria-label="Client testimonials"
            tabIndex={0}
            className="relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-[clamp(20px,2.2vw,30px)] lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {FEATURED_TESTIMONIALS.map((t, i) => {
              const lead = i === 0;
              return (
                <figure
                  key={t.slug}
                  className={`flex w-[86%] flex-none snap-start flex-col justify-between gap-8 bg-navy-mid p-[clamp(24px,3vw,48px)] sm:w-[70%] lg:w-auto ${
                    lead ? "lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(200px,280px)] lg:items-end lg:gap-16" : ""
                  }`}
                >
                  <blockquote
                    className={
                      lead
                        ? "max-w-[46ch] text-pretty text-[18px] leading-[1.6] text-ink-200 lg:font-display lg:text-[clamp(24px,2.2vw,34px)] lg:leading-[1.3] lg:font-semibold lg:tracking-[-0.02em] lg:text-white"
                        : "max-w-[60ch] text-pretty text-[clamp(17px,1.25vw,19px)] leading-[1.6] text-ink-200"
                    }
                  >
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="border-t border-white/[0.12] pt-5">
                    <div className="text-[16px] text-white">{t.role}</div>
                    <Link
                      href={`/projects/${t.slug}`}
                      className="inline-flex min-h-11 items-center font-mono text-[11px] tracking-[0.18em] text-apricot uppercase hover:text-white"
                    >
                      {t.company}
                    </Link>
                    {getTestimonialLocation(t) && (
                      <div className="-mt-1.5 text-[14px] text-ink-600">{getTestimonialLocation(t)}</div>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <p
            aria-hidden="true"
            className="mt-5 font-mono text-[11px] tracking-[0.24em] text-ink-800 uppercase lg:hidden"
          >
            {pad(active + 1)} / {pad(total)} · Swipe for more
          </p>
        </Reveal>
      </div>
    </section>
  );
}
