import { Truck, RefreshCw, ShieldCheck, LucideIcon } from 'lucide-react';
import { Feature } from '@/types';

interface FeatureCardProps {
  feature: Feature;
}

// Maps the icon symbols used in data/index.ts to lucide components
const ICON_MAP: Record<string, LucideIcon> = {
  '✦': Truck,
  '◈': RefreshCw,
  '◇': ShieldCheck,
};

// Fallback icon if no mapping found
const DEFAULT_ICON: LucideIcon = ShieldCheck;

export function FeatureCard({ feature }: FeatureCardProps) {
  const { icon, title, description } = feature;
  const IconComponent = ICON_MAP[icon] ?? DEFAULT_ICON;

  return (
    <div className="flex flex-col items-center text-center gap-4 p-6">
      {/* Icon circle */}
      <div
        className="w-14 h-14 rounded-full bg-accent-light flex items-center justify-center flex-shrink-0"
        aria-hidden="true"
      >
        <IconComponent size={24} className="text-accent" />
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
