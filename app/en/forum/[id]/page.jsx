import ForumBoard from "../../../components/forum-board";
export const metadata = { title: "Discussion — Pers OS Forum" };
export default async function Page({ params }) { const { id } = await params; return <ForumBoard lang="en" topicId={id} />; }
