import type { SVGProps } from "react";

export function HogwartsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 21h18"></path>
      <path d="M5 21V7l7-4 7 4v14"></path>
      <path d="M12 7v14"></path>
      <path d="M9 21v-8a3 3 0 0 1 6 0v8"></path>
    </svg>
  );
}
