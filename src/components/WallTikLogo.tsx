import { cn } from '@/lib/utils';

type WallTikLogoProps = {
  className?: string;
  /** Visual height of the wordmark — keep compact in chrome */
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
  /** Kept for compatibility */
  showWordmark?: boolean;
};

/** Wide wordmark (~6.4:1) — heights stay modest so width stays balanced */
const sizeClass = {
  sm: 'h-5 w-auto max-w-[112px]',
  md: 'h-6 w-auto max-w-[132px] sm:h-7 sm:max-w-[148px]',
  lg: 'h-7 w-auto max-w-[148px] sm:h-8 sm:max-w-[168px]',
} as const;

export default function WallTikLogo({
  className,
  size = 'md',
  priority = false,
}: WallTikLogoProps) {
  return (
    <span className={cn('inline-flex items-center leading-none', className)}>
      <img
        src="/walltik-logo-reup.png"
        alt="WallTik"
        className={cn(
          sizeClass[size],
          'block select-none object-contain object-left transition-opacity duration-200'
        )}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  );
}
