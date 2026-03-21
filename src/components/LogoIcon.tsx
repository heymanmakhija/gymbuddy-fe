interface LogoIconProps {
  size?: number;
  className?: string;
}

export default function LogoIcon({ size = 28, className = '' }: LogoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="16" fill="#1F3B2B" />
      <rect x="8" y="18" width="12" height="28" rx="3" fill="#33C17C" />
      <rect x="44" y="18" width="12" height="28" rx="3" fill="#33C17C" />
      <rect x="20" y="26" width="24" height="16" rx="4" fill="#33C17C" />
      <rect x="26" y="22" width="12" height="20" rx="3" fill="#0A1C13" />
    </svg>
  );
}
