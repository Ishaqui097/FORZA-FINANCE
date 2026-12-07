import {
  HeartPulse,
  Cpu,
  Factory,
  Zap,
  Flame,
  Radio,
  Truck,
  Building2,
} from 'lucide-react';

const INDUSTRY_ICONS = {
  HeartPulse,
  Cpu,
  Factory,
  Zap,
  Flame,
  Radio,
  Truck,
};

export default function IndustryIcon({ name, className = 'h-5 w-5' }) {
  const Icon = INDUSTRY_ICONS[name] || Building2;
  return <Icon className={className} />;
}
