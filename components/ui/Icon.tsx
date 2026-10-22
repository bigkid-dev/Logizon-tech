import {
  WifiOff,
  Sparkles,
  Radio,
  Save,
  Users,
  Smartphone,
  Layers,
  CreditCard,
  LifeBuoy,
  Fingerprint,
  Wallet,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

/** Maps the string icon keys used in lib/content.ts to lucide components. */
const icons = {
  "wifi-off": WifiOff,
  sparkles: Sparkles,
  radio: Radio,
  save: Save,
  users: Users,
  smartphone: Smartphone,
  layers: Layers,
  "credit-card": CreditCard,
  "life-buoy": LifeBuoy,
  fingerprint: Fingerprint,
  wallet: Wallet,
  "book-open": BookOpen,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export default function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Cmp = icons[name];
  return <Cmp className={className} aria-hidden />;
}
