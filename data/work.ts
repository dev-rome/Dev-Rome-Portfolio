export type Project = {
  slug: string;
  name: string;
  year: string;
  /** Says what kind of work this is, or which site set the challenge. */
  label?: string;
  summary: string;
  stack: string[];
  image: { src: string; alt: string };
  video?: string;
  liveUrl?: string;
  codeUrl?: string;
  caseStudyUrl?: string;
};

export type TabId = "personal" | "shopify" | "challenges";

export type Tab = {
  id: TabId;
  label: string;
  layout: "rows" | "grid";
  intro?: string;
  projects: Project[];
};

export const tabs: Tab[] = [
  {
    id: "personal",
    label: "Personal",
    layout: "rows",
    projects: [
      {
        slug: "sitecheckup",
        name: "SiteCheckup",
        year: "2026",
        label: "Concept project",
        summary:
          "A free website audit for local businesses. It runs 22 checks alongside Google Lighthouse, then returns a grade and the three fixes that matter most. Accuracy was the priority: anything the audit can't confirm is reported as not checked, never guessed.",
        stack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Cheerio",
          "Upstash Redis",
        ],
        image: {
          src: "/images/sitecheckup.jpg",
          alt: "SiteCheckup home page: a website address form beside a sample report graded D",
        },
        liveUrl: "https://sitecheckup-delta.vercel.app",
        codeUrl: "https://github.com/dev-rome/sitecheckup",
        caseStudyUrl:
          "https://github.com/dev-rome/sitecheckup/blob/main/docs/case-study.md",
      },
      {
        slug: "cadence",
        name: "Cadence",
        year: "2026",
        label: "Fictional product",
        summary:
          "A marketing site for a fictional incident-response product. I built the design system from scratch and connected it to a CMS, so editors can update the page without a developer. Types are generated from the content schema, which catches mistakes at build time.",
        stack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Sanity",
          "GraphQL",
          "Storybook",
        ],
        image: {
          src: "/images/cadence.jpg",
          alt: "Cadence home page with the headline “Know first. Fix faster. Tell everyone.” and a live incident timeline",
        },
        liveUrl: "https://cadence-chi-seven.vercel.app",
        codeUrl: "https://github.com/dev-rome/Cadence",
      },
      {
        slug: "sterling-vane",
        name: "Sterling & Vane",
        year: "2026",
        label: "Concept project",
        summary:
          "A website for a fictional barbershop, with a multi-step booking flow and an AI concierge. The concierge recommends services and barbers using the shop's own data, then opens the booking form with those choices filled in.",
        stack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Vercel AI SDK",
          "Zod",
        ],
        image: {
          src: "/images/sterling-vane.jpg",
          alt: "Sterling & Vane home page: a dim brick barbershop behind the headline “Not a haircut. An appointment with yourself.”",
        },
        liveUrl: "https://sterling-vane-lyart.vercel.app",
        codeUrl: "https://github.com/dev-rome/Sterling-Vane",
        caseStudyUrl:
          "https://github.com/dev-rome/Sterling-Vane/blob/main/docs/case-study.md",
      },
      {
        slug: "archive-dex",
        name: "Archive Dex",
        year: "2026",
        summary:
          "A Pokédex reimagined as a natural history archive, with more than 1,000 entries. Visitors can search in plain language, read short AI-written notes based on real stats, and check a team for shared weaknesses.",
        stack: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Vercel AI SDK",
          "Motion",
        ],
        image: {
          src: "/images/archive-dex.jpg",
          alt: "Archive Dex index: a dark grid of numbered Pokédex specimen cards with type filters",
        },
        liveUrl: "https://archive-dex.vercel.app",
        codeUrl: "https://github.com/dev-rome/Archive-Dex",
      },
      {
        slug: "morrow",
        name: "Morrow",
        year: "2026",
        label: "Fictional product",
        summary:
          "A landing page for a fictional AI planning tool. As you scroll, scattered notes sort themselves into a clear plan for the next day. The animation is written in native CSS, with no animation library.",
        stack: ["Astro", "CSS", "Playwright"],
        image: {
          src: "/images/morrow.jpg",
          alt: "Morrow home page with scattered notes sorting into a ranked plan for tomorrow",
        },
        liveUrl: "https://landing-lab-01-morrow.vercel.app",
        codeUrl: "https://github.com/dev-rome/landing-lab-01-morrow",
      },
      {
        slug: "kanban-board",
        name: "Kanban Board",
        year: "2026",
        label: "Design by Frontend Mentor",
        summary:
          "This began as a front-end challenge, and I extended it into a full-stack application. It has user accounts, multiple boards, a PostgreSQL database and a layered backend that validates every request.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Zod"],
        image: {
          src: "/images/kanban-board.jpg",
          alt: "Kanban board in dark mode with tasks in To do, In progress and Done columns",
        },
        liveUrl: "https://task-manager-five-khaki-48.vercel.app",
        codeUrl: "https://github.com/dev-rome/task-manager",
      },
      {
        slug: "lumen-lane",
        name: "Lumen Lane Photography",
        year: "2026",
        label: "Fictional business",
        summary:
          "An editorial website for a fictional photographer. Large serif type, generous spacing and restrained scroll animation keep the attention on the photographs.",
        stack: ["Astro", "TypeScript", "Tailwind CSS", "GSAP"],
        image: {
          src: "/images/lumen-lane.jpg",
          alt: "Lumen Lane home page: a family at sunset behind the headline “Honest, timeless photos of the moments that matter.”",
        },
        codeUrl: "https://github.com/dev-rome/lumen-lane-photography",
      },
      {
        slug: "summit-peak",
        name: "Summit Peak Roofing",
        year: "2026",
        label: "Fictional business",
        summary:
          "A one-page website for a fictional roofing company, designed to turn visitors into estimate requests. It is built with plain HTML, CSS and JavaScript, with no framework.",
        stack: ["HTML", "CSS", "JavaScript"],
        image: {
          src: "/images/summit-peak.jpg",
          alt: "Summit Peak home page: a house at dusk behind the headline “We build roofs that last.”",
        },
        liveUrl: "https://summit-peak-roof.netlify.app",
        codeUrl: "https://github.com/dev-rome/summit-peak-roofing",
      },
    ],
  },
  {
    id: "shopify",
    label: "Shopify",
    layout: "rows",
    projects: [
      {
        slug: "pawform",
        name: "PAWFORM",
        year: "2026",
        label: "Portfolio theme",
        summary:
          "A Shopify theme for a modern pet store. Shoppers can filter products without a page reload, search with instant suggestions, check a size guide and see how close they are to free shipping in a slide-out cart.",
        stack: ["Liquid", "CSS", "JavaScript", "Shopify Skeleton"],
        image: {
          src: "/images/pawform.jpg",
          alt: "PAWFORM store home page: a dog on a cushion and a cat in a basket beside the headline “Good things for dogs and cats.”",
        },
      },
      {
        slug: "forma-living",
        name: "FORMA Living",
        year: "2026",
        label: "Portfolio theme",
        summary:
          "A Shopify theme for a home and lifestyle brand. Shop-the-room sections let customers buy directly from a styled space, supported by product dimensions, predictive search and a slide-out cart.",
        stack: ["Liquid", "CSS", "JavaScript", "Shopify Skeleton"],
        image: {
          src: "/images/forma-living.jpg",
          alt: "FORMA Living store home page: a sofa against a brick wall with the headline “Made for the way you live.” beside a yellow accent chair",
        },
      },
      {
        slug: "noir-atelier",
        name: "Noir Atelier",
        year: "2026",
        label: "Portfolio theme",
        summary:
          "A black and gold Shopify theme for lash studios. A service menu, before-and-after section and clear booking prompts guide clients from browsing to making an appointment.",
        stack: ["Liquid", "CSS", "JavaScript", "Shopify Skeleton"],
        image: {
          src: "/images/noir-atelier.jpg",
          alt: "Noir Atelier store home page: a close-up of an eye with long lashes in an arched gold frame beside the headline “The art of the lash.”",
        },
      },
    ],
  },
  {
    id: "challenges",
    label: "Challenges",
    layout: "grid",
    intro:
      "Front-end challenges where the design was provided and I built it from scratch.",
    projects: [
      {
        slug: "button-component",
        name: "Button Component",
        year: "2026",
        label: "GreatFrontEnd",
        summary:
          "A button system with six styles and four sizes, including text, icon and icon-only versions.",
        stack: ["HTML", "CSS"],
        image: {
          src: "/images/button-component.jpg",
          alt: "Six rows of buttons in different styles, each shown in several sizes and with icons",
        },
        liveUrl: "https://gf-button-component.netlify.app",
        codeUrl: "https://github.com/dev-rome/Great-Frontend-Button-Component",
      },
      {
        slug: "profile-card",
        name: "Profile Card",
        year: "2026",
        label: "GreatFrontEnd",
        summary:
          "A responsive profile card with a short bio, contact button and social links.",
        stack: ["HTML", "CSS"],
        image: {
          src: "/images/profile-card.jpg",
          alt: "Profile card with a photo, job title, short bio, contact button and social icons",
        },
        liveUrl: "https://gf-profile-card.netlify.app",
        codeUrl: "https://github.com/dev-rome/Great-Frontend-Profile-Card",
      },
      {
        slug: "blog-card",
        name: "Blog Card",
        year: "2026",
        label: "GreatFrontEnd",
        summary:
          "A responsive article card with link text that makes sense to screen reader users.",
        stack: ["HTML", "CSS"],
        image: {
          src: "/images/blog-card.jpg",
          alt: "Blog card with a living room photo, category tag, title and a read more link",
        },
        liveUrl: "https://gf-blog-card-project.netlify.app",
        codeUrl: "https://github.com/dev-rome/Great-Frontend-Blog-Card",
      },
      {
        slug: "testimonial-card",
        name: "Testimonial Card",
        year: "2026",
        label: "GreatFrontEnd",
        summary:
          "A responsive testimonial card, styled with reusable design tokens.",
        stack: ["HTML", "CSS"],
        image: {
          src: "/images/testimonial-card.jpg",
          alt: "Testimonial card with a customer photo, name, handle and quote",
        },
        liveUrl: "https://gf-testimonial-card-project.netlify.app",
        codeUrl: "https://github.com/dev-rome/Great-Frontend-Testimonial-Card",
      },
    ],
  },
];

/** Matches a `?tab=` value to a tab. Anything unknown opens Personal. */
export function parseTab(value: string | null): TabId {
  const id = value?.toLowerCase();
  // The Challenges tab's old name, so links shared before the change still work.
  if (id === "greatfrontend") return "challenges";
  return tabs.find((tab) => tab.id === id)?.id ?? "personal";
}
