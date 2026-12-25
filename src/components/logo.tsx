import { useId } from "react";

/** A drop of oil with a ring around it, like a planet. */
export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}gold`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#f8dfb2" />
          <stop offset="0.5" stopColor="#d9a962" />
          <stop offset="1" stopColor="#a86c2c" />
        </linearGradient>
        {/* Leaves a thin gap where the ring passes in front of the drop. */}
        <mask id={`${id}gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
          <path fill="#fff" d="M0 0h40v40H0z" />
          <path
            d="M2 24a18 5.4 0 0 0 36 0"
            transform="rotate(-20 20 24)"
            fill="none"
            stroke="#000"
            strokeWidth="4.6"
          />
        </mask>
        <mask id={`${id}behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
          <path fill="#fff" d="M0 0h40v40H0z" />
          <path
            d="M20 2.5c.8 8.5 11 15 11 23.5a11 11 0 0 1-22 0c0-8.5 10.2-15 11-23.5Z"
            stroke="#000"
            strokeWidth="2.6"
          />
        </mask>
      </defs>
      <path
        d="M20 2.5c.8 8.5 11 15 11 23.5a11 11 0 0 1-22 0c0-8.5 10.2-15 11-23.5Z"
        fill={`url(#${id}gold)`}
        mask={`url(#${id}gap)`}
      />
      <g fill="none" stroke="#e9c388" strokeWidth="1.7">
        <g mask={`url(#${id}behind)`}>
          <path d="M2 24a18 5.4 0 0 1 36 0" transform="rotate(-20 20 24)" />
        </g>
        <path d="M2 24a18 5.4 0 0 0 36 0" transform="rotate(-20 20 24)" />
      </g>
    </svg>
  );
}

/** The name, drawn for the logo. Its two As have no crossbar. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 141 20" aria-hidden="true" className={className}>
      <path
        d="M16.9 4.2A9 9 0 1 0 19 10H12M29 19 37 1.6 45 19M56 1V19H67M75 19 83 1.6 91 19M102 1 116 19M116 1 102 19M125 1 132.5 10.5 140 1M132.5 10.5V19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeMiterlimit="10"
      />
    </svg>
  );
}
