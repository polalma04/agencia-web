import {
  Bell, Brain, Calendar, ChartColumn, Code, FileText, Gauge, Headphones, House,
  Languages, Layers, LayoutDashboard, MessageCircle, MessageSquare, Mic, Monitor,
  PenLine, Phone, PhoneIncoming, PhoneOutgoing, Plug, Rocket, Search, Shield,
  ShoppingBag, Smartphone, Sparkles, Stethoscope, UserCheck, Users, Utensils, Zap,
  type LucideProps,
} from "lucide-react";
import { InstagramIcon } from "./brand-icons";

/** Iconos disponibles desde los archivos de contenido (por nombre). */
const icons = {
  bell: Bell,
  brain: Brain,
  calendar: Calendar,
  "bar-chart": ChartColumn,
  code: Code,
  "file-text": FileText,
  gauge: Gauge,
  headphones: Headphones,
  home: House,
  instagram: InstagramIcon,
  languages: Languages,
  layers: Layers,
  "layout-dashboard": LayoutDashboard,
  "message-circle": MessageCircle,
  "message-square": MessageSquare,
  mic: Mic,
  monitor: Monitor,
  "pen-line": PenLine,
  phone: Phone,
  "phone-incoming": PhoneIncoming,
  "phone-outgoing": PhoneOutgoing,
  plug: Plug,
  rocket: Rocket,
  search: Search,
  shield: Shield,
  "shopping-bag": ShoppingBag,
  smartphone: Smartphone,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  "user-check": UserCheck,
  users: Users,
  utensils: Utensils,
  zap: Zap,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, size = 20, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name] as React.ComponentType<LucideProps>;
  return <Component size={size} aria-hidden="true" {...props} />;
}
