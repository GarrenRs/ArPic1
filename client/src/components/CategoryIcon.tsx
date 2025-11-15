import {
  Brain, Heart, Users, Target, Scale, TrendingUp,
  Zap, Lock, Infinity, Star, Eye, Shield, Layers,
  Wind, CheckSquare, Flag, Mountain, Award, Swords, Coins,
  Archive, Pause, MoonStar, Timer, Repeat, HeartHandshake,
  CloudLightning, KeyRound, Flower, TimerOff, Sunrise, Waves,
  Laugh, Sparkles, Frown, Feather, Badge, HeartPulse, Angry,
  HeartCrack, BrainCircuit, MessageSquare, HandHeart, Building2,
  Sparkle, LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  // الفئات الرئيسية
  brain: Brain,
  heart: Heart,
  users: Users,
  target: Target,
  scale: Scale,
  "trending-up": TrendingUp,
  zap: Zap,
  lock: Lock,
  infinity: Infinity,
  star: Star,
  eye: Eye,
  shield: Shield,
  layers: Layers,
  wind: Wind,
  "check-square": CheckSquare,

  // تناقضات الذات
  archive: Archive,
  pause: Pause,
  "moon-star": MoonStar,
  timer: Timer,
  repeat: Repeat,

  // تناقضات العاطفة
  "heart-handshake": HeartHandshake,
  "cloud-lightning": CloudLightning,
  sparkle: Sparkle,
  candle: Sparkle,
  key: KeyRound,
  flower: Flower,
  "timer-off": TimerOff,
  sunrise: Sunrise,
  waves: Waves,
  laugh: Laugh,
  sparkles: Sparkles,
  frown: Frown,
  feather: Feather,
  badge: Badge,
  "heart-pulse": HeartPulse,

  // تناقضات العلاقات
  angry: Angry,
  "heart-crack": HeartCrack,
  "brain-circuit": BrainCircuit,
  "message-square": MessageSquare,
  "hand-heart": HandHeart,
  pillar: Building2,

  // تناقضات الطموح
  flag: Flag,
  mountain: Mountain,
  award: Award,
  swords: Swords,
  coins: Coins,
};

interface CategoryIconProps {
  icon: string;
  className?: string;
}

export function CategoryIcon({ icon, className = "w-6 h-6" }: CategoryIconProps) {
  const IconComponent = iconMap[icon] || Brain;
  return <IconComponent className={className} />;
}