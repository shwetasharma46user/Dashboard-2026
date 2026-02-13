import React from "react";

/**
 * StarIcon component renders a star SVG, filled or outlined based on the 'filled' prop.
 *
 * Props:
 *   - filled: boolean — if true, the star is filled (yellow); otherwise, it is outlined.
 */
interface StarIconProps {
  filled: boolean;
}

// Renders a star SVG. The star is filled with yellow if 'filled' is true, otherwise outlined.
const StarIcon = ({ filled }: StarIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill={filled ? "var(--color-accent-yellow)" : "none"} // Fill yellow if favorite
    viewBox="0 0 24 24"
    stroke="var(--color-accent-yellow)"
    strokeWidth={2}
    className="size-4 cursor-pointer"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l2.036 6.29a1 1 0 00.95.69h6.62c.969 0 1.371 1.24.588 1.81l-5.36 3.898a1 1 0 00-.364 1.118l2.036 6.29c.3.921-.755 1.688-1.538 1.118l-5.36-3.898a1 1 0 00-1.176 0l-5.36 3.898c-.783.57-1.838-.197-1.538-1.118l2.036-6.29a1 1 0 00-.364-1.118l-5.36-3.898c-.783-.57-.38-1.81.588-1.81h6.62a1 1 0 00.95-.69l2.036-6.29z"
    />
  </svg>
);

export default StarIcon;
