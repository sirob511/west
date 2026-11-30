import type { ComponentProps } from "react";
export function ExternalLink({ rel, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      target="_blank"
      rel={[
        ...new Set(`${rel ?? ""} noopener noreferrer`.trim().split(/\s+/)),
      ].join(" ")}
    />
  );
}
