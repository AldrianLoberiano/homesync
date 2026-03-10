export function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="HomeSync"
      width={size}
      height={size}
      className={`dark:invert ${className}`}
      style={{ objectFit: "contain" }}
    />
  );
}

export function LogoText({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Logo size={56} />
      <span className="text-[22px] font-bold text-gray-900 dark:text-white tracking-tight">HomeSync</span>
    </div>
  );
}
