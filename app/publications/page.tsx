import React from "react";
import { Metadata } from "next";
import Publications from "@/components/Publications";
import bibtex from "@/data/publications/Publications.bib";
import underReviewBibtex from "@/data/publications/UnderReview.bib";

export const metadata: Metadata = {
  title: "Publications",
};

export default function Page() {
  return (
    <main className="md:w-[56rem] w-full m-auto px-8 mt-32 flex flex-col gap-10 mb-20">
      <section className="flex flex-col gap-6">
        <h1 className="text-3xl font-semibold">Publications</h1>
        <Publications bibtex={bibtex} />
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold">Under Review</h2>
        <Publications bibtex={underReviewBibtex} />
      </section>
    </main>
  );
}
