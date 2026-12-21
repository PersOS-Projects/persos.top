"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "../lib/auth/client";
import { forumFetch } from "../lib/forum-client";

function dateLabel(value, fa) {
  return new Intl.DateTimeFormat(fa ? "fa-IR" : "en", { dateStyle: "medium" }).format(new Date(value));
}

export default function ForumBoard({ lang = "en", topicId = null }) {
  const fa = lang === "fa";
  const [topics, setTopics] = useState([]);
  const [topic, setTopic] = useState(null);
  const [comments, setComments] = useState([]);
  const [user, setUser] = useState(null);
  const [showComposer, setShowComposer] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [body, setBody] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const accountUrl = `/${lang}/forum/login`;
  const load = useCallback(async () => {
    try {
      if (topicId) {
        const response = await forumFetch(`/topics/${topicId}/comments`, { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        setTopic(data.topic);
        setComments(data.comments);
      } else {
        const response = await forumFetch("/topics", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        setTopics(data.topics);
      }
      setError("");
    } catch (reason) {
      setError(reason?.message || (fa ? "انجمن در دسترس نیست." : "The forum is unavailable."));
    }
  }, [fa, topicId]);

  useEffect(() => {
    let mounted = true;
    authClient.getSession().then(result => { if (mounted) setUser(result.data?.user || null); }).catch(() => {});
    return () => { mounted = false; };
  }, []);
  useEffect(() => { load(); }, [load]);

  async function publish(event, endpoint, payload, onSuccess) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await forumFetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not publish.");
      onSuccess(data);
    } catch (reason) {
      setError(reason?.message || (fa ? "ارسال انجام نشد." : "Could not publish your message."));
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await authClient.signOut();
    setUser(null);
  }

  const text = fa
    ? { eyebrow: "جامعهٔ پرس او‌اس", title: "انجمن", intro: "پرسش بپرسید، راهنما به اشتراک بگذارید و با سازندگان پرس او‌اس گفتگو کنید.", newPost: "گفتگوی تازه", signIn: "ورود یا ثبت‌نام", signOut: "خروج", empty: "هنوز گفتگویی نیست. اولین موضوع را شروع کنید.", category: "دسته‌بندی", postTitle: "عنوان", postBody: "متن گفتگو", publish: "انتشار گفتگو", cancel: "لغو", comments: "دیدگاه‌ها", addComment: "دیدگاه شما", send: "ارسال دیدگاه", back: "همهٔ گفتگوها", reply: "پاسخ دهید", categories: { General: "عمومی", Support: "پشتیبانی", Showcase: "نمایش کارها", Development: "توسعه" } }
    : { eyebrow: "PERS OS COMMUNITY", title: "Forum", intro: "Ask questions, share guides, and talk with the people building Pers OS.", newPost: "New discussion", signIn: "Sign in or register", signOut: "Sign out", empty: "No discussions yet. Start the first one.", category: "Category", postTitle: "Title", postBody: "Discussion", publish: "Publish discussion", cancel: "Cancel", comments: "Comments", addComment: "Your comment", send: "Post comment", back: "All discussions", reply: "Reply", categories: { General: "General", Support: "Support", Showcase: "Showcase", Development: "Development" } };

  return <div className="shell section forum-page">
    <div className="forum-heading">
      <div><p className="eyebrow"><span />{text.eyebrow}</p><h1>{topicId ? (topic?.title || text.title) : text.title}</h1><p className="forum-subtitle">{text.intro}</p></div>
      <div className="forum-account">{user ? <><span>{user.name || user.email}</span><button className="button secondary" onClick={signOut}>{text.signOut}</button></> : <a className="button secondary" href={accountUrl}>{text.signIn}</a>}</div>
    </div>
    {error && <p className="forum-error forum-global-error" role="alert">{error}</p>}

    {!topicId && <>
      {user && <div className="forum-toolbar"><button className="button primary" onClick={() => setShowComposer(value => !value)}>{showComposer ? text.cancel : text.newPost}</button></div>}
      {showComposer && <form className="forum-composer" onSubmit={event => publish(event, "/topics", { title, body, category }, data => { setShowComposer(false); setTitle(""); setBody(""); window.location.href = `/${lang}/forum/${data.topic.id}`; })}>
        <label>{text.category}<select value={category} onChange={event => setCategory(event.target.value)}>{Object.entries(text.categories).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
        <label>{text.postTitle}<input required minLength={4} maxLength={140} value={title} onChange={event => setTitle(event.target.value)} /></label>
        <label>{text.postBody}<textarea required minLength={10} maxLength={6000} rows={6} value={body} onChange={event => setBody(event.target.value)} /></label>
        <button className="button primary" disabled={busy}>{busy ? "…" : text.publish}</button>
      </form>}
      <div className="forum-list">{topics.length ? topics.map(item => <article className="forum-topic-card" key={item.id}>
        <a className="forum-topic-title" href={`/${lang}/forum/${item.id}`}>{item.title}</a>
        <p>{item.body.length > 200 ? `${item.body.slice(0, 200)}…` : item.body}</p>
        <div className="forum-meta"><span>{text.categories[item.category] || item.category}</span><span>{item.authorName}</span><time dateTime={item.createdAt}>{dateLabel(item.createdAt, fa)}</time><a href={`/${lang}/forum/${item.id}`}>{item.commentCount} {fa ? "دیدگاه" : "comments"}</a></div>
      </article>) : <div className="forum-empty"><span>✦</span><p>{text.empty}</p>{!user && <a className="button secondary" href={accountUrl}>{text.signIn}</a>}</div>}</div>
    </>}

    {topicId && topic && <div className="forum-detail">
      <a className="forum-back-link" href={`/${lang}/forum`}>← {text.back}</a>
      <article className="forum-topic-full"><div className="forum-meta"><span>{text.categories[topic.category] || topic.category}</span><span>{topic.authorName}</span><time dateTime={topic.createdAt}>{dateLabel(topic.createdAt, fa)}</time></div><p>{topic.body}</p></article>
      <h2>{text.comments} <span>({comments.length})</span></h2>
      <div className="forum-comment-list">{comments.length ? comments.map(item => <article className="forum-comment" key={item.id}><div className="forum-meta"><strong>{item.authorName}</strong><time dateTime={item.createdAt}>{dateLabel(item.createdAt, fa)}</time></div><p>{item.body}</p></article>) : <p className="forum-empty-copy">{fa ? "هنوز دیدگاهی ثبت نشده است." : "No comments yet."}</p>}</div>
      {user ? <form className="forum-composer" onSubmit={event => publish(event, `/topics/${topicId}/comments`, { body: comment }, () => { setComment(""); load(); })}><label>{text.addComment}<textarea required maxLength={3000} rows={4} value={comment} onChange={event => setComment(event.target.value)} /></label><button className="button primary" disabled={busy}>{busy ? "…" : text.send}</button></form> : <a className="button secondary" href={accountUrl}>{text.reply}</a>}
    </div>}
  </div>;
}
