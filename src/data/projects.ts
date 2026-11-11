import type { Project, ProjectCategory } from "@/types";
import { referencePhotos } from "./reference-photos";

export const projectCategories: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "Architecture",
  "Interior Design",
  "Landscape",
  "Construction",
  "Mechanical Drawings",
  "Architectural Drawings",
  "3D Visualisation",
];

const SAMPLE_STATUS = "Illustrative sample";
const SAMPLE_LOCATION = "Location to be confirmed";

// Replace or extend these entries with real projects. Every entry here is an illustrative sample.
export const projects: Project[] = [
  {
    slug: "modern-residence-sample",
    title: "Modern Residence",
    category: "Architecture",
    summary: "A two-storey contemporary home with cantilevered volumes and warm glazing.",
    description:
      "An illustrative residential concept that explores stacked volumes, deep overhangs and large glazed openings. Natural stone cladding is balanced with dark metal framing and warm concealed lighting.",
    concept:
      "Contrasting solid and transparent masses create privacy to the street and openness to the garden, while the cantilevered upper floor shades the terrace below.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: {
      type: "photo",
      src: "/images/xyz-building-facade.jpg",
      alt: "Contemporary two-storey residence with stone cladding and warm glazing at dusk",
      width: 1048,
      height: 1016,
    },
    gallery: [
      {
        type: "photo",
        src: "/images/xyz-building-roofline.jpg",
        alt: "Roofline of a modern building with illuminated eaves at dusk",
        width: 1900,
        height: 321,
      },
      referencePhotos.residence,
      referencePhotos.living,
    ],
  },
  {
    slug: "luxury-living-interior-sample",
    title: "Luxury Living Interior",
    category: "Interior Design",
    summary: "A refined open-plan living space with layered lighting and tailored finishes.",
    description:
      "An illustrative interior concept for an open-plan living and dining area, focusing on balanced proportions, bespoke joinery and a warm, layered lighting scheme.",
    concept: "A neutral palette with gold accents lets materials and light shape the atmosphere throughout the day.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.living,
    gallery: [
      referencePhotos.room,
      referencePhotos.residence,
    ],
  },
  {
    slug: "corporate-office-sample",
    title: "Corporate Office Building",
    category: "Construction",
    summary: "A mid-rise commercial building shown at structural frame stage.",
    description:
      "An illustrative commercial construction project showing coordination between structure, services and finishing trades through each phase of delivery.",
    concept: "A modular structural grid keeps floor plates flexible for future tenant fit-outs.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.construction,
    gallery: [
      referencePhotos.commercial,
      referencePhotos.building,
    ],
  },
  {
    slug: "courtyard-garden-sample",
    title: "Courtyard Garden",
    category: "Landscape",
    summary: "A layered garden with paved walkways, planting beds and soft outdoor lighting.",
    description:
      "An illustrative landscape scheme linking a residence to its garden through curved walkways, seating areas and evening lighting.",
    concept: "Planting layers frame views from inside while paths guide movement through the site.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.garden,
    gallery: [
      referencePhotos.residence,
      referencePhotos.architecture,
    ],
  },
  {
    slug: "hvac-layout-sample",
    title: "HVAC Services Layout",
    category: "Mechanical Drawings",
    summary: "Coordinated ventilation and air-conditioning layout for a commercial floor.",
    description:
      "An illustrative mechanical drawing set showing duct routes, diffuser positions and equipment placement coordinated with the architectural plan.",
    concept: "Clear routing and tagged equipment keep installation straightforward and maintenance accessible.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.construction,
    gallery: [referencePhotos.architecture],
  },
  {
    slug: "residential-plan-set-sample",
    title: "Residential Plan Set",
    category: "Architectural Drawings",
    summary: "Floor plans, elevations and sections for a family home.",
    description:
      "An illustrative drawing package demonstrating the clarity and detail of our architectural documentation, from plans and elevations to schedules and construction details.",
    concept: "Consistent graphic standards and dimensioning make drawings quick to read on site.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.architecture,
    gallery: [
      referencePhotos.residence,
      referencePhotos.living,
    ],
  },
  {
    slug: "skyline-visualisation-sample",
    title: "Skyline Tower Visualisation",
    category: "3D Visualisation",
    summary: "A 3D massing study exploring form, orientation and light.",
    description:
      "An illustrative visualisation study that tests building form and facade rhythm early in the design process so clients can respond to the concept with confidence.",
    concept: "Simple massing moves create distinctive silhouettes without complicating construction.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.commercial,
    gallery: [referencePhotos.building],
  },
  {
    slug: "commercial-facade-sample",
    title: "Commercial Facade",
    category: "Architecture",
    summary: "A rhythmic glazed facade for a mixed-use commercial building.",
    description:
      "An illustrative commercial architecture concept exploring a repeating vertical fin system that shades glazing and gives the building a strong identity.",
    concept: "Vertical fins modulate light and privacy while keeping a clean, contemporary silhouette.",
    location: SAMPLE_LOCATION,
    status: SAMPLE_STATUS,
    media: referencePhotos.building,
    gallery: [referencePhotos.commercial],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
