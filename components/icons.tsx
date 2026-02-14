export const Icon = ({ path, className = "w-5 h-5" }: { path: string; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
    <path d={path} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
