import { permanentRedirect } from "next/navigation";

// Old trip-builder URLs now lead to the illustrated guide.
export default function MyTripPage() {
  permanentRedirect("/");
}
