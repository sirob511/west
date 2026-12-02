import { ExperienceGuide } from "@/components/guide/ExperienceGuide";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({ path: "/food-and-drink" });
export default function Page() { return <ExperienceGuide slug="food-and-drink" />; }
