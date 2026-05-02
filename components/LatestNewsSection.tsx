import Link from "next/link";
import { news } from "@/data/news";
import NewsList from "@/components/NewsList";

export default function LatestNewsSection() {
  const latestNews = news.slice(0, 3);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">News</h1>
        <Link href="/news" className="text-neutral-500 hover:underline">
          View all
        </Link>
      </div>
      <NewsList items={latestNews} />
    </section>
  );
}
