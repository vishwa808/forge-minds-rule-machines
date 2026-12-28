/* BRAND LOCK: Official A2 Innovations theme-matched logos — NEVER replace, redraw, or swap */

interface BrandLogoProps {
  className?: string;
  alt?: string;
  loading?: "eager" | "lazy";
}

export function BrandLogo({
  className = "h-9 w-auto",
  alt = "A Square Innovations logo",
  loading = "eager",
}: BrandLogoProps) {
  return (
    <>
      <img
        src="/logo-white.png"
        alt={alt}
        width={320}
        height={256}
        loading={loading}
        decoding="async"
        draggable={false}
        className={`brand-logo-light shrink-0 object-contain ${className}`}
      />
      <img
        src="/logo-dark.png"
        alt={alt}
        width={320}
        height={256}
        loading={loading}
        decoding="async"
        draggable={false}
        className={`brand-logo-dark shrink-0 object-contain ${className}`}
      />
    </>
  );
}
