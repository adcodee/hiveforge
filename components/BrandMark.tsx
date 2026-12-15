export default function BrandMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <span className={`relative block shrink-0 ${className}`}>
      <img
        src="/brand/mark-dark.jpg"
        alt=""
        className={`theme-dark object-cover ${className}`}
      />
      <img
        src="/brand/mark-light.jpg"
        alt=""
        className={`theme-light object-cover ${className}`}
      />
    </span>
  );
}
