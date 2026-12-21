import { WikiArticle, wikiMetadata, wikiParams } from "../../../wiki-view";
export const dynamicParams = false;
export function generateStaticParams() { return wikiParams(); }
export async function generateMetadata({ params }) {
  const { topic } = await params;
  return wikiMetadata("fa", topic);
}
export default async function Page({ params }) {
  const { topic } = await params;
  return <WikiArticle lang="fa" slug={topic} />;
}
