interface MasrawyLogoProps {
  className?: string;
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function MasrawyLogo({ className = '', inverted = true, size = 'md' }: MasrawyLogoProps) {
  const iconSize = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const textSize =
    size === 'lg'
      ? 'text-[30px] sm:text-[34px]'
      : size === 'sm'
      ? 'text-[20px]'
      : 'text-[26px]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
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
        {/* Bottom-left (RTL visually right/left) green segment */}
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
