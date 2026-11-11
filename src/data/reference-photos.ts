import type { Media } from "@/types";

export const referencePhotos = {
  residence: { type: "photo", src: "/images/reference-residence.jpg", alt: "Contemporary residence with an illuminated terrace", width: 1600, height: 1067 },
  living: { type: "photo", src: "/images/reference-living.jpg", alt: "Open-plan living room and kitchen in a contemporary home", width: 1600, height: 1088 },
  room: { type: "photo", src: "/images/reference-room.jpg", alt: "Bright living room with a timber staircase", width: 1600, height: 1067 },
  construction: { type: "photo", src: "/images/reference-construction.jpg", alt: "Construction team standing beside a reinforced concrete slab", width: 1600, height: 1067 },
  garden: { type: "photo", src: "/images/reference-garden.jpg", alt: "Garden path bordered by flowering hedges", width: 1600, height: 900 },
  commercial: { type: "photo", src: "/images/reference-commercial.jpg", alt: "Modern glass office towers viewed from below", width: 1600, height: 1067 },
  building: { type: "photo", src: "/images/reference-building.jpg", alt: "Glazed commercial buildings reflecting their surroundings", width: 1600, height: 1067 },
  architecture: { type: "photo", src: "/images/reference-architecture.jpg", alt: "Architect working on a building drawing", width: 1600, height: 900 },
} satisfies Record<string, Media>;