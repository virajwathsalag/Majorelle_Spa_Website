export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 21l1.7-4.6a9 9 0 1 1 3.6 3.3L3 21Z" />
      <path d="M8.8 8.6c.3-.7.9-.8 1.2-.2l.7 1.4c.2.4-.6 1-.5 1.4.5 1.2 1.4 2.1 2.6 2.6.4.1 1-.7 1.4-.5l1.4.7c.6.3.5.9-.2 1.2-2.6 1.2-7.8-4-6.6-6.6Z" />
    </svg>
  );
}

/** Eight-point star, simplified from the hammam wall tiles. */
export function StarRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 text-primary ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-current opacity-30" />
      <svg viewBox="-16 -16 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="-10" y="-10" width="20" height="20" />
        <rect x="-10" y="-10" width="20" height="20" transform="rotate(45)" />
        <circle r="3.6" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-30" />
    </div>
  );
}

export function TilePattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden>
      <defs>
        <pattern id="tiles" width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1" transform="translate(36 36)">
            <rect x="-21.5" y="-21.5" width="43" height="43" />
            <rect x="-21.5" y="-21.5" width="43" height="43" transform="rotate(45)" />
            <circle r="8.5" />
            <path d="M30.4 0H36M-36 0H-30.4M0 30.4V36M0-36V-30.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tiles)" />
    </svg>
  );
}
