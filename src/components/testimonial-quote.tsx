import { getTestimonialLocation, type Testimonial } from "@/lib/testimonials";

/** A single client quote set inline in a page, ruled on the left in apricot. */
export function TestimonialQuote({
  testimonial,
  className = "",
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  const location = getTestimonialLocation(testimonial);
  return (
    <figure className={`border-l-2 border-apricot pl-[clamp(18px,2vw,28px)] ${className}`}>
      <blockquote className="max-w-[58ch] text-pretty font-display text-[clamp(19px,1.6vw,24px)] leading-[1.4] font-semibold tracking-[-0.015em] text-white">
        <p>&ldquo;{testimonial.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 text-[15px] leading-[1.5] text-ink-600">
        {testimonial.role}, {testimonial.company}
        {location && <span className="block">{location}</span>}
      </figcaption>
    </figure>
  );
}
