import { Badge } from "./Badge";

type Props = { tone?: "ink" | "paper"; size?: "sm" | "lg" };

export function Wordmark({ tone = "ink", size = "sm" }: Props) {
  const color = tone === "ink" ? "text-ink" : "text-paper";
  const big = size === "lg";
  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <Badge className={big ? "h-14 w-14 shrink-0" : "h-10 w-10 shrink-0"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-condensed)] font-bold uppercase ${big ? "text-base tracking-[0.32em]" : "text-[0.7rem] tracking-[0.3em]"}`}
        >
          Wrigleyville
        </span>{" "}
        <span className={`display italic font-semibold ${big ? "text-[2.6rem]" : "text-[1.6rem]"} -mt-0.5`}>West</span>
      </span>
    </span>
  );
}
