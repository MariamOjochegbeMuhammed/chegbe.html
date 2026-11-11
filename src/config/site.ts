// Central company configuration. Edit values here (or via NEXT_PUBLIC_* env vars) to update the whole site.
const env = (value: string | undefined, fallback: string) => (value && value.trim() ? value.trim() : fallback);

const PHONE = env(process.env.NEXT_PUBLIC_CONTACT_PHONE, "08078870693");
const WHATSAPP = env(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP, "+234 702 594 1898");
const EMAIL = env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "mariamojochegbemuhammed@gmail.com");

const digits = (v: string) => v.replace(/[^\d]/g, "");

export const siteConfig = {
  name: "XYZ.Ltd",
  legalName: "XYZ.Ltd",
  slogan: "DESIGN. PLAN. BUILD.",
  tagline: "YOUR VISION. OUR EXPERTISE.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000").replace(/\/$/, ""),
  description:
    "XYZ.Ltd is an architectural design and construction-oriented firm delivering architectural design, interior design, landscape design, building construction, architectural drawings and mechanical drawings.",
  headline: ["DESIGNING SPACES.", "BUILDING VISIONS.", "CREATING THE FUTURE."],
  supporting:
    "At XYZ.Ltd, we transform ideas into remarkable spaces through innovative architectural design, sophisticated interiors, beautiful landscapes, and quality construction solutions.",
  values: [
    "Innovation",
    "Creativity",
    "Professionalism",
    "Quality",
    "Integrity",
    "Functionality",
    "Attention to detail",
    "Client satisfaction",
    "Excellence in execution",
  ],
  mission:
    "To provide innovative, functional, and professional architectural and construction solutions that respond to client requirements while maintaining high standards of design quality, technical accuracy, and project execution.",
  vision:
    "To become a recognised architectural and construction firm known for innovative designs, quality project delivery, and the creation of exceptional built environments.",
  contact: {
    phone: PHONE,
    phoneHref: `tel:${PHONE.startsWith("+") ? "+" : ""}${digits(PHONE)}`,
    whatsapp: WHATSAPP,
    whatsappHref: `https://wa.me/${digits(WHATSAPP)}?text=${encodeURIComponent(
      "Hello XYZ.Ltd, I would like to discuss a project."
    )}`,
    email: EMAIL,
    emailHref: `mailto:${EMAIL}`,
    address: env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS, "NO. 100 PW Kubwa, Abuja FCT"),
    hours: "Monday to Saturday, 6:00 AM to 11:00 PM",
    isPlaceholder: PHONE === "+00 000 000 0000" || EMAIL === "hello@your-domain.example",
  },
  social: [
    { label: "Facebook", href: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK, "https://www.facebook.com/") },
    { label: "Instagram", href: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM, "https://www.instagram.com/") },
    { label: "LinkedIn", href: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN, "https://www.linkedin.com/") },
    { label: "X", href: env(process.env.NEXT_PUBLIC_SOCIAL_X, "https://x.com/") },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Our Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;
