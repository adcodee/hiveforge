interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

// Content stays visible. The old scroll-fade hid sections until they entered
// the viewport, and hid them again once you scrolled past.
export default function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
