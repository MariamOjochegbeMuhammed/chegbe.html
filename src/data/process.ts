import type { ProcessStep, Testimonial } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "We listen first. Together we explore your goals, requirements, budget and timeline so the project starts on a clear footing.",
  },
  {
    number: "02",
    title: "Site Assessment",
    description:
      "We study the site, its context, constraints and opportunities, including orientation, access and existing conditions.",
  },
  {
    number: "03",
    title: "Concept Development",
    description:
      "Ideas become sketches, layouts and visual studies that express the design direction and respond to your brief.",
  },
  {
    number: "04",
    title: "Design and Technical Documentation",
    description:
      "Approved concepts are developed into detailed architectural, interior and mechanical drawings ready for construction.",
  },
  {
    number: "05",
    title: "Client Review and Approval",
    description:
      "We present the developed design, gather your feedback and refine the details until you are confident to proceed.",
  },
  {
    number: "06",
    title: "Construction and Implementation",
    description:
      "Our team coordinates trades, supervises quality and keeps the build aligned with the approved design and schedule.",
  },
  {
    number: "07",
    title: "Project Completion",
    description:
      "We complete final inspections, finishing and handover so your space is ready to be lived in or put to work.",
  },
];

export const whyChoose = [
  { title: "Creative Design Solutions", text: "Original, contemporary ideas shaped around how you want to live and work.", icon: "lightbulb" },
  { title: "Professional Expertise", text: "Technical precision across design, documentation and construction.", icon: "badge" },
  { title: "Attention to Detail", text: "Every junction, finish and dimension is considered and coordinated.", icon: "ruler" },
  { title: "Integrated Services", text: "Architecture, interiors, landscape and building services under one roof.", icon: "layers" },
  { title: "Quality Execution", text: "Careful supervision and quality control from first drawing to final finish.", icon: "shield" },
  { title: "Client-Focused Approach", text: "Clear communication and genuine collaboration at every stage.", icon: "handshake" },
] as const;

// Clearly marked placeholders: replace with genuine, permitted client feedback.
export const testimonials: Testimonial[] = [
  {
    quote:
      "We wanted a home that felt welcoming from the moment you stepped inside. The team listened to what mattered to our family and brought those ideas together beautifully.",
    name: "Amara Okafor",
    role: "Residential Project",
  },
  {
    quote:
      "The process felt collaborative from the start. Every conversation helped us see the possibilities more clearly, and the attention to detail made the space feel considered and practical.",
    name: "Daniel Mensah",
    role: "Commercial Project",
  },
  {
    quote:
      "I love how the design feels both beautiful and comfortable. The thoughtful choices in the layout and finishes made it feel like a space we could truly call our own.",
    name: "Lena Adebayo",
    role: "Interior Design Project",
  },
];
