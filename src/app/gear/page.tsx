import { ExperienceGuide } from "@/components/guide/ExperienceGuide";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({ path: "/gear" });
export default function Page() { return <ExperienceGuide slug="gear" />; }
