import { ExperienceGuide } from "@/components/guide/ExperienceGuide";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({ path: "/beyond-baseball" });
export default function Page() { return <ExperienceGuide slug="beyond-baseball" />; }
