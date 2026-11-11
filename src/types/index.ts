export type IconKey = "interior" | "landscape" | "construction" | "mechanical" | "drawings";
export type IllustrationKind = "facade" | "interior" | "landscape" | "construction" | "mechanical" | "drawing" | "render";

export type Media =
  | { type: "photo"; src: string; alt: string; width: number; height: number }
  | { type: "art"; kind: IllustrationKind; variant?: number; alt: string };

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: IconKey;
  summary: string;
  intro: string;
  items: string[];
  media: Media;
};

export type ProjectCategory =
  | "Architecture"
  | "Interior Design"
  | "Landscape"
  | "Construction"
  | "Mechanical Drawings"
  | "Architectural Drawings"
  | "3D Visualisation";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  concept: string;
  location: string;
  status: string;
  media: Media;
  gallery: Media[];
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  media: Media;
  body: string[];
};

export type ProcessStep = { number: string; title: string; description: string };
export type Testimonial = { quote: string; name: string; role: string };
