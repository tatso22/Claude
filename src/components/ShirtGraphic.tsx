import { Product } from "@/lib/types";

export default function ShirtGraphic({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { primary, secondary, accent } = product.colors;
  const initials = product.club
    .split(" ")
    .map((w) => w[0])
    .slice(0, 3)
    .join("")
    .toUpperCase();

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label={`${product.club} ${product.season} ${product.type} shirt`}
    >
      <rect width="240" height="240" fill={secondary} opacity="0.06" />
      <path
        d="M80 20 L40 55 L55 85 L75 72 L75 210 L165 210 L165 72 L185 85 L200 55 L160 20 L150 20 C150 32 136 42 120 42 C104 42 90 32 90 20 Z"
        fill={primary}
        stroke={secondary}
        strokeWidth="3"
      />
      <path
        d="M75 72 L75 100 L55 85 Z M165 72 L165 100 L185 85 Z"
        fill={accent}
        opacity="0.85"
      />
      <rect x="90" y="20" width="60" height="10" fill={secondary} opacity="0.5" />
      <text
        x="120"
        y="145"
        textAnchor="middle"
        fontSize="42"
        fontWeight="700"
        fill={secondary}
        fontFamily="Georgia, serif"
        opacity="0.9"
      >
        {initials}
      </text>
      <text
        x="120"
        y="175"
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        letterSpacing="2"
        fill={secondary}
        fontFamily="Arial, sans-serif"
        opacity="0.7"
      >
        {product.season}
      </text>
    </svg>
  );
}
