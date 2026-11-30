import { ExperienceGuide } from "@/components/guide/ExperienceGuide";
import { guides } from "@/data/experience-guides";
import { pageMetadata } from "@/lib/meta";
const guide = guides["food-and-drink"];
export const metadata = pageMetadata({title: guide.label + " | Cubs Spring Training Vacation Guide", description: guide.description, path: "/food-and-drink"});
export default function Page() { return <ExperienceGuide slug="food-and-drink" />; }
