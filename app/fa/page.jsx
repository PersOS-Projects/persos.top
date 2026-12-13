import Home from "../home";

export const metadata = {
  title: "پرس او‌اس منتشر شد!",
  description: "پرس او‌اس یک توزیع لینوکس بر پایه آرچ است.",
  alternates: { canonical: "/fa", languages: { en: "/en", fa: "/fa", "x-default": "/en" } }
};

export default function Page() {
  return <Home locale="fa" />;
}
