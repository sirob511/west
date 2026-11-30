import type { ReactNode } from "react";
import { bookingLinks, type BookingKey } from "@/data/booking";
export function BookingLink({
  id,
  children,
  className = "text-link",
}: {
  id: BookingKey;
  children: ReactNode;
  className?: string;
}) {
  const link = bookingLinks[id];
  return (
    <span className="booking-link">
      <a
        target="_blank"
        className={className}
        href={link.href}
        rel={
          link.affiliate
            ? "sponsored noopener noreferrer"
            : "noopener noreferrer"
        }
      >
        {children}
      </a>
      {link.affiliate && (
        <small className="affiliate-note">
          Affiliate link · We may earn a commission if you book.
        </small>
      )}
    </span>
  );
}
export function BookingDisclosure({ ids }: { ids: BookingKey[] }) {
  return ids.some((id) => bookingLinks[id].affiliate) ? (
    <p className="fine-print">
      Some booking links earn us a commission. Affiliate links are labeled
      beside the link. You book with the provider; check its prices and
      cancellation terms.
    </p>
  ) : null;
}
