import {
  Accessibility,
  Activity,
  Compass,
  Droplets,
  Feather,
  Flower2,
  Hand,
  Heart,
  HeartHandshake,
  Home,
  Layers,
  Leaf,
  Shield,
  Snowflake,
  Sparkles,
  Sun,
  UserCheck,
  Waves,
  Wind,
  Zap,
} from 'lucide-react';
import type { DifferentialItem, ProcedureItem } from '../data/clinic';

export function ProcedureIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: ProcedureItem['iconKey'];
  className?: string;
}) {
  const props = { className, strokeWidth: 1.4 };

  switch (iconKey) {
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'feather':
      return <Feather {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'wind':
      return <Wind {...props} />;
    case 'snowflake':
      return <Snowflake {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'flower':
      return <Flower2 {...props} />;
    case 'hand':
      return <Hand {...props} />;
    case 'waves':
      return <Waves {...props} />;
  }
}

export function DifferentialIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: DifferentialItem['iconKey'];
  className?: string;
}) {
  const props = { className, strokeWidth: 1.4 };

  switch (iconKey) {
    case 'user':
      return <UserCheck {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'heart-handshake':
      return <HeartHandshake {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'accessibility':
      return <Accessibility {...props} />;
  }
}
