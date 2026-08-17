import type { BagVariant } from "../data/products";

interface BagIllustrationProps {
  variant: BagVariant;
  className?: string;
  showTag?: boolean;
}

/**
 * A consistent, hand-drawn-feeling set of flat carry-bag illustrations.
 * Standing in for product photography so the brand identity stays
 * cohesive without relying on stock imagery.
 */
const palette: Record<BagVariant, { body: string; shade: string; stroke: string; accent: string }> = {
  kraft: { body: "#C8A876", shade: "#B08F5F", stroke: "#7A6236", accent: "#F6F3EC" },
  "white-paper": { body: "#F6F3EC", shade: "#E3DCC9", stroke: "#8B8368", accent: "#1F3B2E" },
  "non-woven": { body: "#2F5443", shade: "#1F3B2E", stroke: "#142822", accent: "#C8A876" },
  printed: { body: "#1F3B2E", shade: "#142822", stroke: "#0d1a15", accent: "#C8A876" },
  boutique: { body: "#F6F3EC", shade: "#E3DCC9", stroke: "#7A6236", accent: "#A9793F" },
  restaurant: { body: "#C8A876", shade: "#AD8C5C", stroke: "#6E5730", accent: "#F6F3EC" },
  gift: { body: "#A9793F", shade: "#8B5F2E", stroke: "#5c3f1e", accent: "#F6F3EC" },
  corporate: { body: "#4A473D", shade: "#33312A", stroke: "#1c1b17", accent: "#C8A876" },
};

export function BagIllustration({ variant, className = "", showTag = false }: BagIllustrationProps) {
  const c = palette[variant];
  const hasGusset = variant === "non-woven" || variant === "restaurant" || variant === "corporate";

  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      role="img"
      aria-label={`${variant.replace("-", " ")} carry bag illustration`}
    >
      <ellipse cx="100" cy="228" rx="60" ry="8" fill="#1C1B17" opacity="0.08" />

      {/* handles */}
      <path
        d="M70 78 C70 40, 130 40, 130 78"
        fill="none"
        stroke={c.stroke}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* gusset side (only for boxier bags) */}
      {hasGusset && <path d="M42 78 L52 220 L62 78 Z" fill={c.shade} />}

      {/* main body */}
      <path d="M40 78 H160 L150 220 H50 Z" fill={c.body} stroke={c.stroke} strokeWidth="2" />

      {/* fold line at top */}
      <path d="M40 96 H160" stroke={c.stroke} strokeWidth="1.5" opacity="0.5" />

      {/* accent mark: logo block / print swatch */}
      {variant === "printed" || variant === "corporate" ? (
        <rect x="80" y="130" width="40" height="26" rx="3" fill={c.accent} opacity="0.9" />
      ) : variant === "gift" ? (
        <g>
          <path d="M100 96 C90 116, 90 140, 100 150 C110 140, 110 116, 100 96 Z" fill={c.accent} opacity="0.85" />
          <circle cx="100" cy="98" r="5" fill={c.accent} />
        </g>
      ) : (
        <circle cx="100" cy="140" r="3.5" fill={c.accent} opacity="0.7" />
      )}

      {showTag && (
        <g transform="translate(150 70) rotate(18)">
          <rect x="0" y="0" width="26" height="16" rx="2" fill="#F6F3EC" stroke="#7A6236" strokeWidth="1.2" />
          <circle cx="6" cy="8" r="1.6" fill="none" stroke="#7A6236" strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}
