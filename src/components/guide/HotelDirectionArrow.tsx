type HotelDirectionArrowProps = {
  direction: "west" | "east";
  className?: string;
};

/** A quiet painted sign beneath the hotel label; the enclosing control supplies its name. */
export function HotelDirectionArrow({ direction, className }: HotelDirectionArrowProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g transform={direction === "west" ? "translate(220 0) scale(-1 1)" : undefined}>
        <path
          d="M6 12 173 9 181 2 219 39 181 78 173 70 5 72 2 58 4 43 1 28Z"
          fill="var(--hotel-arrow-wash, #d7d6ad)"
          opacity=".16"
        />
        <path
          d="M8 13 176 12 181 5 215 39 180 74 175 67 7 69 8 53 5 37Z"
          fill="#f4ecd4"
          opacity=".92"
        />
        <path
          d="M10 15 177 14 182 8 212 40 180 71 174 65 9 67 10 51 7 37Z"
          fill="var(--hotel-arrow-wash, #d7d6ad)"
          opacity=".5"
        />
        <path
          d="M10 49C51 54 74 43 116 47S162 54 190 46L209 39 180 69 174 63 10 65Z"
          fill="var(--hotel-arrow-wash, #d7d6ad)"
          opacity=".22"
        />
        <path
          d="M11 17C55 18 92 12 132 16L175 16 181 10 190 19C155 22 129 19 96 22S42 23 9 22Z"
          fill="#fffaf0"
          opacity=".35"
        />
        <path
          d="M11 16C62 17 121 12 176 15L181 9 211 39 180 70 174 64C122 66 68 64 10 67L8 38Z"
          fill="none"
          stroke="var(--hotel-arrow-ink, #827b56)"
          strokeWidth=".85"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity=".65"
        />
        <path
          d="M16 69C67 67 123 69 170 66M184 12 208 39 183 65M12 13C54 14 86 12 119 13"
          fill="none"
          stroke="var(--hotel-arrow-ink, #827b56)"
          strokeWidth=".55"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity=".25"
        />
      </g>
    </svg>
  );
}
