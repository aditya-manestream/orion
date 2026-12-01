// Draft testimonials written with the client's approval (Nov 2026) until Orion
// supplies real ones. All six companies share Orion's owner, so quoting them
// by designation and company name was approved. Replace the wording, keep the
// slugs: each one matches a project in src/lib/projects.ts.
import { getProjectBySlug } from "./projects";

export type Testimonial = {
  slug: string;
  role: string;
  company: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    slug: "suryakiran-textile",
    role: "Project Manager",
    company: "Suryakiran Textile",
    quote:
      "Our loom layout was final before the building was. Orion's engineers worked the bay spacing back from our machine drawings, and they told us to keep crane gantry provision in the frame, which we had not even thought of. From the first meeting to handover the team was easy to reach and very professional.",
  },
  {
    slug: "akash-poultry",
    role: "Chief Production Engineer",
    company: "Akash Poultry",
    quote:
      "Ventilation was our biggest worry. Orion gave us two roof options with the cost of each and explained what the ridge ventilator would do for the birds. We went with their suggestion and the shed stays airy through the summer.",
  },
  {
    slug: "vkd-school",
    role: "Trustee",
    company: "VKD English Medium School & Jr. College",
    quote:
      "A school has different needs from a warehouse. The Orion team took time to understand ours: classroom sizes, daylight, safety for the children. Where our plan was costly they showed us a better alternative, and they kept us informed at every stage up to handover.",
  },
  {
    slug: "starwalk",
    role: "Director",
    company: "Starwalk Pvt Ltd",
    quote:
      "We cared about two things, storage volume and loading speed, and Orion understood that in the first meeting. Dock canopies and mezzanine provision were planned into the frame early, so our fit-out went in without touching the structure.",
  },
  {
    slug: "rajendra-agro",
    role: "Plant Head",
    company: "Rajendra Agro",
    quote:
      "We came with a rough layout and a column grid we had drawn ourselves. Their engineer visited the site twice before sending a drawing and suggested a clear span instead. That one change gave us the whole floor for the processing line.",
  },
  {
    slug: "vimal-textile-industries",
    role: "Factory Manager",
    company: "Vimal Textile Industries",
    quote:
      "We wanted daylight on the weaving floor but were worried about heat and leakage. Orion suggested skylight sheets set into the galvalume roof and explained how they would be fixed. The floor is bright through the day and the roof has stayed dry.",
  },
];

/** The three shown on the homepage, lead quote first. */
export const FEATURED_TESTIMONIALS = TESTIMONIALS.slice(0, 3);

export function getTestimonialBySlug(slug: string): Testimonial | undefined {
  return TESTIMONIALS.find((t) => t.slug === slug);
}

/** Site location for a quote, read from the matching project. */
export function getTestimonialLocation(t: Testimonial): string | undefined {
  return getProjectBySlug(t.slug)?.location;
}
