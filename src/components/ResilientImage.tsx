import { useState } from 'react';
import { Leaf, Recycle, Trash2, Cpu, ShieldAlert } from 'lucide-react';
import type { WasteCategoryId } from '../data/wasteData';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  category?: WasteCategoryId;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  category,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const styleMap: Record<WasteCategoryId, { bg: string; icon: typeof Leaf }> = {
      wet: { bg: 'bg-[#EAF5EE] text-[#1E6B42]', icon: Leaf },
      'dry-recyclable': { bg: 'bg-[#E8F3F6] text-[#1A5E73]', icon: Recycle },
      'dry-residual': { bg: 'bg-[#EFF1EE] text-[#434B46]', icon: Trash2 },
      'e-waste': { bg: 'bg-[#FBF1E3] text-[#8C510E]', icon: Cpu },
      hazardous: { bg: 'bg-[#FCECE9] text-[#8E2A1B]', icon: ShieldAlert },
    };

    const chosen = category ? styleMap[category] : styleMap.wet;
    const Icon = chosen.icon;

    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${chosen.bg} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Icon className="w-10 h-10 opacity-80" strokeWidth={1.6} />
        <span className="font-display text-sm font-semibold tracking-tight opacity-90">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
