export function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* House shape */}
      <path
        d="M24 4L4 20H10V40H20V28H28V40H38V20H44L24 4Z"
        fill="#4F46E5"
      />
      {/* Roof accent */}
      <path
        d="M24 4L4 20H10L24 8.5L38 20H44L24 4Z"
        fill="#3730A3"
      />
      {/* Sync circle arrows */}
      <circle cx="24" cy="22" r="6" fill="white" />
      <path
        d="M22 19.5C22.8 18.7 24 18.5 25 19L27 20L25.5 20.5L23.5 19.5C23 19.2 22.3 19.3 22 19.5Z"
        fill="#4F46E5"
      />
      <path
        d="M26 24.5C25.2 25.3 24 25.5 23 25L21 24L22.5 23.5L24.5 24.5C25 24.8 25.7 24.7 26 24.5Z"
        fill="#4F46E5"
      />
      {/* Sync arrows */}
      <path
        d="M26.5 19.5L27.5 18L28 20.5L25.5 20L26.5 19.5Z"
        fill="#4F46E5"
      />
      <path
        d="M21.5 24.5L20.5 26L20 23.5L22.5 24L21.5 24.5Z"
        fill="#4F46E5"
      />
    </svg>
  );
}

export function LogoText({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Logo size={36} />
      <div className="flex flex-col">
        <span className="text-[18px] font-semibold tracking-tight text-gray-900">
          HomeSync
        </span>
        <span className="text-[10px] font-normal text-gray-500 -mt-0.5 tracking-wide uppercase">
          Household Manager
        </span>
      </div>
    </div>
  );
}
