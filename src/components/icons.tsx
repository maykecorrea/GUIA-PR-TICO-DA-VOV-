import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" opacity="0.3" />
      <path d="M12 5c-3.87 0-7 3.13-7 7s3.13 7 7 7 7-3.13 7-7" />
      <path d="M15.5 12c0 1.93-1.57 3.5-3.5 3.5S8.5 13.93 8.5 12" />
      <path d="M12 5v14" />
      <path d="M18.36 7.64c-1.29-1.29-3.07-2.14-5.36-2.14" />
      <path d="M5.64 16.36c1.29 1.29 3.07 2.14 5.36 2.14" />
      <path d="M12 19c-3.87 0-7-3.13-7-7" />
    </svg>
  );
}
