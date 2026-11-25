import { notFound } from "next/navigation";
import { StudyPage } from "@/components/Portfolio";
import { studies } from "@/components/research";
export const dynamicParams = false;
export function generateStaticParams() {
  return studies.map((s) => ({ slug: s.slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  return studies.find((s) => s.slug === slug) || notFound();
}
export async function generateMetadata({ params }: Props) {
  const s = await getStudy(params);
  return { title: s.title[1], description: s.description[1] };
}
export default async function Page({ params }: Props) {
  return <StudyPage study={await getStudy(params)} lang="zh" />;
}
