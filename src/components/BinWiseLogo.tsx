import { Leaf } from 'lucide-react';

interface BinWiseLogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function BinWiseLogo({ compact = false, dark = false }: BinWiseLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`flex items-center justify-center rounded-xl transition-colors ${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } ${dark ? 'bg-[#EAF5EE] text-[#143B28]' : 'bg-[#1F6E4A] text-white'}`}
        aria-hidden="true"
      >
        <Leaf className={compact ? 'w-4 h-4' : 'w-5 h-5'} strokeWidth={2.2} />
      </span>
      <span
        className={`font-display font-bold tracking-tight ${
          compact ? 'text-[1.15rem]' : 'text-[1.25rem]'
        } ${dark ? 'text-white' : 'text-[#162B20]'}`}
      >
        BinWise
      </span>
    </span>
  );
}
