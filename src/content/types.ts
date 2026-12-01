import type { ImageKey } from "./images";

export type Cta = { label: string; href: string };

export type ListItem = { title: string; text?: string };

export type Plan = {
  name: string;
  price: string;
  note?: string;
  features: string[];
  bestFor?: string;
  cta?: Cta;
  featured?: boolean;
};

export type Section =
  | { type: "list"; eyebrow?: string; title: string; intro?: string; items: ListItem[]; tone?: "light" | "navy" }
  | { type: "pricing"; eyebrow?: string; title: string; intro?: string; plans: Plan[]; footnote?: string }
  | { type: "steps"; eyebrow?: string; title: string; steps: ListItem[] }
  | { type: "faq"; eyebrow?: string; title: string; items: { q: string; a: string }[] }
  | { type: "gallery"; title?: string; images: ImageKey[] }
  | { type: "statement"; text: string; sub?: string }
  | { type: "split"; eyebrow?: string; title: string; text: string[]; image: ImageKey; bullets?: string[]; reverse?: boolean };

export type VenueSlug = "big-barn" | "community-sports-barn" | "event-field" | "longhorn-lanes";

export type Page = {
  slug: string;
  title: string;
  shortTitle?: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  heroImage: ImageKey;
  badge?: ImageKey;
  comingSoon?: boolean;
  intro: string[];
  book?: Cta;
  secondary?: Cta;
  venues?: VenueSlug[];
  sections: Section[];
  closing?: { title: string; text?: string; cta: Cta; secondary?: Cta };
};
