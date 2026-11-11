import type { Service } from "@/types";
import { referencePhotos } from "./reference-photos";

export const services: Service[] = [
  {
    slug: "interior-design",
    number: "01",
    title: "Interior Design",
    icon: "interior",
    summary:
      "We create beautiful, functional, and sophisticated interior environments through thoughtful space planning, elegant finishes, lighting, and contemporary design solutions.",
    intro:
      "From private residences to commercial workplaces, our interior design service shapes spaces that feel considered, comfortable and distinctly yours.",
    items: [
      "Residential interior design",
      "Commercial interior design",
      "Living room design",
      "Bedroom design",
      "Kitchen design",
      "Office design",
      "Space planning",
      "Furniture arrangement",
      "Lighting concepts",
      "Colour selection",
      "Ceiling and wall designs",
      "Interior finishing",
    ],
    media: referencePhotos.living,
  },
  {
    slug: "landscape-design",
    number: "02",
    title: "Landscape Design",
    icon: "landscape",
    summary:
      "We transform outdoor environments into attractive and functional spaces through creative landscape planning, greenery, outdoor features, and modern landscape solutions.",
    intro:
      "Outdoor spaces deserve the same rigour as the buildings they surround. We plan gardens, paths and gathering areas that complement the architecture.",
    items: [
      "Residential landscape design",
      "Commercial landscape design",
      "Garden planning",
      "Outdoor seating",
      "Walkways",
      "Green spaces",
      "Planting arrangements",
      "Outdoor lighting",
      "Landscape layouts",
      "Exterior improvements",
    ],
    media: referencePhotos.garden,
  },
  {
    slug: "building-construction",
    number: "03",
    title: "Building Construction",
    icon: "construction",
    summary:
      "We provide building construction solutions focused on quality execution, professional coordination, functionality, and excellent finishing.",
    intro:
      "Our construction service turns approved designs into finished buildings with disciplined planning, coordination and quality control on site.",
    items: [
      "Residential construction",
      "Commercial construction",
      "Construction planning",
      "Project coordination",
      "Renovation",
      "Remodelling",
      "Finishing",
      "Quality control",
      "Construction supervision",
    ],
    media: referencePhotos.construction,
  },
  {
    slug: "mechanical-drawings",
    number: "04",
    title: "Mechanical Drawings",
    icon: "mechanical",
    summary:
      "We prepare mechanical building services documentation, including HVAC layouts, ventilation systems, equipment positioning, and relevant technical drawings.",
    intro:
      "Clear, coordinated mechanical documentation keeps building services accurate, buildable and aligned with the architectural design.",
    items: [
      "HVAC layouts",
      "Ventilation layouts",
      "Air-conditioning layouts",
      "Mechanical installation details",
      "Equipment positioning",
      "Building services coordination",
      "Relevant plumbing and drainage layouts where included in the agreed scope",
    ],
    media: referencePhotos.construction,
  },
  {
    slug: "architectural-drawings",
    number: "05",
    title: "Architectural Drawings",
    icon: "drawings",
    summary:
      "We develop architectural plans, elevations, sections, technical details, construction drawings, and 3D visualisations that bring building concepts to life.",
    intro:
      "Precise drawings are the foundation of every successful build. We produce complete documentation sets from concept sketches to construction packages.",
    items: [
      "Floor plans",
      "Elevations",
      "Sections",
      "Site plans",
      "Roof plans",
      "Door and window schedules",
      "Architectural details",
      "2D drawings",
      "3D visualisations",
      "Construction documentation",
    ],
    media: referencePhotos.architecture,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
