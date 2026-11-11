import { Armchair, Trees, HardHat, Wind, DraftingCompass, Lightbulb, BadgeCheck, Ruler, Layers, ShieldCheck, Handshake } from "lucide-react";
import type { IconKey } from "@/types";

const map = {
  interior: Armchair,
  landscape: Trees,
  construction: HardHat,
  mechanical: Wind,
  drawings: DraftingCompass,
  lightbulb: Lightbulb,
  badge: BadgeCheck,
  ruler: Ruler,
  layers: Layers,
  shield: ShieldCheck,
  handshake: Handshake,
} as const;

export function Icon({ name, className }: { name: IconKey | keyof typeof map; className?: string }) {
  const C = map[name];
  return <C className={className} strokeWidth={1.4} aria-hidden="true" />;
}
