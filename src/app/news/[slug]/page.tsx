import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { newsItems as news } from "@/data/mock-data";

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = news.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <article className="rounded-[32px] border border-red-900/80 bg-[linear-gradient(135deg,#240506,#12070b_60%,#090909)] p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">{article.category}</p>
          <h1 className="mt-3 text-4xl font-black text-[#F5F5F5]">{article.title}</h1>
          <div className="mt-4 text-xs uppercase tracking-[0.18em] text-[#A8A8A8]">{article.publishedDate}</div>
          <p className="mt-8 text-base leading-8 text-[#A8A8A8]">{article.content}</p>
          <div className="mt-8">
            <Link href="/news" className="inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Back to News</Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
