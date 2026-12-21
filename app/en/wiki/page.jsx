import { WikiHome, wikiMetadata } from "../../wiki-view";
export const metadata = wikiMetadata("en");
export default function Page() { return <WikiHome lang="en" />; }
