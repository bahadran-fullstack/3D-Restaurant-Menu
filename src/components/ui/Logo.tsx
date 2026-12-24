export default function Logo({ size = 38 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="STACKD"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#171c26" stroke="#2a313d" />
        <path
          d="M13 27c0-8.3 8.5-14 19-14s19 5.7 19 14v2.5H13V27z"
          fill="#f05a28"
        />
        <rect x="13" y="32.5" width="38" height="5.5" rx="2.75" fill="#d9431f" />
        <rect x="13" y="41" width="38" height="10" rx="5" fill="#eef1f5" />
      </svg>
      <span className="font-display text-lg font-bold tracking-[0.18em] text-ink">
        STACKD
      </span>
    </span>
  );
}
