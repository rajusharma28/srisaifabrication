export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="4"
          stroke={light ? '#FFFFFF' : '#0756B8'}
          strokeWidth="2.4"
        />
        <line
          x1="12"
          y1="2"
          x2="12"
          y2="30"
          stroke={light ? '#FFFFFF' : '#0756B8'}
          strokeWidth="2.2"
        />
        <line
          x1="12"
          y1="16"
          x2="30"
          y2="16"
          stroke={light ? '#FFFFFF' : '#0756B8'}
          strokeWidth="2.2"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight uppercase ${
          light ? 'text-white' : 'text-[#0756b8]'
        }`}
      >
        SRISA FABRICATION
      </span>
    </span>
  );
}
