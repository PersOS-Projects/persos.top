import ForumBoard from "../../../components/forum-board";
export const metadata = { title: "گفتگو — انجمن پرس او‌اس" };
export default async function Page({ params }) { const { id } = await params; return <ForumBoard lang="fa" topicId={id} />; }
