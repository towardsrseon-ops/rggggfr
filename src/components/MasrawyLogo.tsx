interface MasrawyLogoProps {
  className?: string;
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'responsive';
}

export function MasrawyLogo({ className = '', inverted = true, size = 'md' }: MasrawyLogoProps) {
  const iconSize =
    size === 'responsive'
      ? 'h-8 w-8 sm:h-11 sm:w-11'
      : size === 'lg'
      ? 'h-11 w-11'
      : size === 'sm'
      ? 'h-8 w-8'
      : 'h-9 w-9';

  const textSize =
    size === 'responsive'
      ? 'text-[23px] sm:text-[32px]'
      : size === 'lg'
      ? 'text-[30px] sm:text-[34px]'
      : size === 'sm'
      ? 'text-[20px]'
      : 'text-[24px]';

  const gapClass = size === 'responsive' ? 'gap-2 sm:gap-2.5' : 'gap-2';

  return (
    <span className={`inline-flex items-center ${gapClass} select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer golden-orange ring */}
        <circle cx="32" cy="32" r="28" fill="none" stroke="#f59e0b" strokeWidth="4.5" />
        {/* Top red segment */}
        <path
          d="M15 24 C20 13, 44 13, 49 24 L32 33 Z"
          fill="#e03322"
        />
        {/* Bottom-left green segment */}
        <path
          d="M14 27 L30.5 36 L30.5 52 C19 50, 12 40, 14 27 Z"
          fill="#16a34a"
        />
        {/* Bottom-right blue segment */}
        <path
          d="M50 27 L33.5 36 L33.5 52 C45 50, 52 40, 50 27 Z"
          fill="#1d85d6"
        />
      </svg>

      <span
        className={`font-display font-extrabold leading-none tracking-tight ${textSize} ${
          inverted ? 'text-white' : 'text-[#1d1d1d]'
        }`}
      >
        مصراوي
      </span>
    </span>
  );
}
