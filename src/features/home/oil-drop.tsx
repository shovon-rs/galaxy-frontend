/** Still image of the first scene. Phase 2 fades the 3D drop in over it. */
export function OilDrop({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 340" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="drop-body" cx="0.6" cy="0.76" r="0.72">
          <stop offset="0" stopColor="#f0b264" />
          <stop offset="0.32" stopColor="#cf7a26" />
          <stop offset="0.68" stopColor="#9a5216" />
          <stop offset="1" stopColor="#4a2308" />
        </radialGradient>
        <linearGradient id="drop-light" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="drop-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <path
        d="M120 6C126 62 218 142 218 226a98 98 0 0 1-196 0C22 142 114 62 120 6Z"
        fill="url(#drop-body)"
      />
      <path
        d="M96 98C70 136 44 176 42 222c-1 22 6 40 16 52-3-60 14-118 38-176Z"
        fill="url(#drop-light)"
        filter="url(#drop-soft)"
      />
      <path
        d="M92 300c44 16 92-8 106-52-20 30-58 48-106 52Z"
        fill="#ffdca6"
        opacity="0.6"
        filter="url(#drop-soft)"
      />
    </svg>
  );
}
