import { StudyPage } from "@/components/Portfolio";
import { studies } from "@/components/research";
const study = studies.find((item) => item.slug === "tactile-sensing")!;
export const metadata = {
  title: study.title[0],
  description: study.description[0],
};
export default function Page() {
  return <StudyPage lang="en" study={study} />;
}
