import { Metadata } from "next";
import NewsList from "@/components/NewsList";
import { news } from "@/data/news";

export const metadata: Metadata = {
  title: "News",
};

export default function Page() {
  return (
    <main className="md:w-[40rem] w-full m-auto px-8 mt-32 flex flex-col gap-10 mb-20">
      <h1 className="text-3xl font-semibold">News</h1>
      <NewsList items={news} />
    </main>
  );
}
