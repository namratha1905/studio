import type { SVGProps } from "react";

export function SnitchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M12 6V3"></path>
      <path d="M12 21v-3"></path>
      <path d="M16.24 7.76l2.12-2.12"></path>
      <path d="M5.64 18.36l2.12-2.12"></path>
      <path d="M21 12h-3"></path>
      <path d="M6 12H3"></path>
      <path d="M18.36 18.36l-2.12-2.12"></path>
      <path d="M7.76 7.76L5.64 5.64"></path>
      <path d="M2.49 10.5A9.06 9.06 0 0 1 8 5.5"></path>
      <path d="M16 18.5a9.06 9.06 0 0 1-13.51-5"></path>
    </svg>
  );
}
