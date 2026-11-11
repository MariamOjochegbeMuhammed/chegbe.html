import type { Post } from "@/types";
import { referencePhotos } from "./reference-photos";

export const blogCategories = [
  "Architecture",
  "Interior Design",
  "Landscape Design",
  "Construction",
  "Building Technology",
  "Design Inspiration",
] as const;

// Sample educational content. Structure is CMS-ready: swap this module for a CMS fetch later.
export const posts: Post[] = [
  {
    slug: "how-to-brief-an-architect",
    title: "How to Brief an Architect: Starting a Project With Confidence",
    category: "Architecture",
    excerpt: "A clear brief saves time and cost. Here is what to prepare before your first design conversation.",
    date: "2025-01-10",
    readingMinutes: 4,
    media: referencePhotos.architecture,
    body: [
      "Every successful building begins with a clear brief. Before meeting a designer, write down how the space will be used, who will use it, and what matters most: budget, timeline, style or sustainability.",
      "Collect reference images that capture the mood you like, and note anything you dislike just as clearly. This helps a design team interpret your taste quickly.",
      "Share practical constraints early: site boundaries, planning requirements, existing structures and future plans. Constraints are not obstacles; they are the starting points of good design.",
      "Finally, be open to refinement. The best briefs set direction while leaving room for creative ideas that you had not yet imagined.",
    ],
  },
  {
    slug: "lighting-layers-in-interior-design",
    title: "Lighting Layers: The Secret Behind Warm, Welcoming Interiors",
    category: "Interior Design",
    excerpt: "Ambient, task and accent lighting work together to shape how a room feels after dark.",
    date: "2025-01-24",
    readingMinutes: 4,
    media: referencePhotos.room,
    body: [
      "Great interior lighting is layered. Ambient light provides overall illumination, task light supports activities like cooking or reading, and accent light highlights textures and artwork.",
      "Warm colour temperatures between 2700K and 3000K create a calm, inviting atmosphere in living areas, while slightly cooler light can suit workspaces.",
      "Dimmers and separate circuits let you adapt a room to the time of day. Plan lighting alongside the layout, not after the furniture arrives.",
    ],
  },
  {
    slug: "planning-a-low-maintenance-garden",
    title: "Planning a Low-Maintenance Garden That Still Feels Rich",
    category: "Landscape Design",
    excerpt: "Smart planting, hard landscaping and lighting can deliver beauty without constant upkeep.",
    date: "2025-02-07",
    readingMinutes: 3,
    media: referencePhotos.garden,
    body: [
      "A low-maintenance garden begins with the right plant choices. Select species suited to your climate and soil, and group plants with similar watering needs.",
      "Durable paving, defined edges and mulched beds reduce weeding and keep the design crisp year-round.",
      "Add outdoor lighting to extend usable hours and highlight key features after sunset.",
    ],
  },
  {
    slug: "what-happens-on-a-construction-site",
    title: "Quality Control on Site: What Good Construction Supervision Looks Like",
    category: "Construction",
    excerpt: "Regular inspections, clear coordination and documented decisions keep builds on track.",
    date: "2025-02-21",
    readingMinutes: 5,
    media: referencePhotos.construction,
    body: [
      "Quality is built in stages. Foundations, structure, services and finishes each need inspection before the next trade proceeds.",
      "Clear drawings, a coordinated programme and regular site meetings prevent conflicts between trades and reduce rework.",
      "Documenting decisions and changes protects both client and contractor, and keeps the final result aligned with the approved design.",
    ],
  },
  {
    slug: "why-mechanical-drawings-matter",
    title: "Why Coordinated Mechanical Drawings Matter Before Construction Starts",
    category: "Building Technology",
    excerpt: "Early coordination of HVAC and building services prevents costly clashes on site.",
    date: "2025-03-07",
    readingMinutes: 4,
    media: referencePhotos.construction,
    body: [
      "Ducts, pipes and equipment compete for space with structure and ceilings. Coordinating them at the drawing stage avoids expensive changes later.",
      "Good mechanical drawings show routes, sizes, equipment positions and access for maintenance, all aligned with the architectural plan.",
      "Involve building services early so the design can reserve the right space for plant, risers and ceiling voids.",
    ],
  },
  {
    slug: "using-3d-visualisation-to-decide-faster",
    title: "Using 3D Visualisation to Make Design Decisions Faster",
    category: "Design Inspiration",
    excerpt: "Seeing a design in three dimensions helps clients respond confidently before construction begins.",
    date: "2025-03-21",
    readingMinutes: 3,
    media: referencePhotos.commercial,
    body: [
      "Plans and sections are precise but not always intuitive. 3D visualisations show proportions, materials and light in a way anyone can understand.",
      "Early massing studies let you compare options quickly, while detailed renders help finalise finishes and furniture.",
      "Treat visualisation as a conversation tool: the more feedback you give, the better the final design becomes.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
