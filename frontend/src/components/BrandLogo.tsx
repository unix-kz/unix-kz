import React, { useId } from "react";

export function BrandLogo({ className = "h-9 w-9" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `unix-bird-${uid}`;
  const maskId = `unix-bird-eye-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#58a6ff" />
          <stop offset="100%" stopColor="#8957e5" />
        </linearGradient>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          <circle cx="44.5" cy="21" r="2" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`} fill={`url(#${gradId})`}>
        <path d="M18.2 6.2C20.4 12.2 25.4 17.2 31.6 20.6C24.8 18.2 19.6 13.8 16.5 8.8C16.8 7.7 17.4 6.8 18.2 6.2Z" />
        <path d="M12.4 8.2C14.8 15.6 20.4 20.6 28.4 22.8C22.2 22.2 17.4 19.6 14.2 15.8C14.4 21.8 18.4 26.8 25.6 28.2C22.4 29.2 19.4 28.8 17.2 27.6C18.8 33.4 23.8 37.2 30.8 36.4C26.4 38.6 22.8 39.2 19.8 38.4C17.8 44.2 14.4 51.4 8.8 57.6C15.8 56.2 21.4 51.2 25.4 43.2C26.8 43.4 28.4 43.4 30.2 43.1C40.4 41.4 46.8 33.4 46.8 24.4C46.8 23.6 46.7 22.8 46.6 22.1L54.2 19.8C53.2 15.2 48.2 12.8 42.4 13.2C41.2 13.3 40.2 12.4 39.4 11.1C39.2 13.4 39.8 15.2 41.4 16.4C38.6 17.6 36.8 20.2 36.2 23.2C32.4 19.4 26.4 16.8 20.2 14.6C16.8 13.4 14.2 11.1 12.4 8.2Z" />
        <path d="M47.6 23.4H53.4C52.6 26.8 50.2 28.8 47.6 29.2V23.4Z" />
      </g>
    </svg>
  );
}
