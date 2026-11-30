import { ExperienceGuide } from "@/components/guide/ExperienceGuide";
import { guides } from "@/data/experience-guides";
import { pageMetadata } from "@/lib/meta";
const guide = guides["beyond-baseball"];
export const metadata = pageMetadata({title: guide.label + " | Cubs Spring Training Vacation Guide", description: guide.description, path: "/beyond-baseball"});
export default function Page() { return <ExperienceGuide slug="beyond-baseball" />; }
