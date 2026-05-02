import { Metadata } from "next";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
};

export default function Page() {
  return (
    <main className="md:w-[56rem] w-full m-auto px-8 mt-32 mb-20">
      <div className="mb-10 border-b-2 border-neutral-800 pb-3 text-right dark:border-neutral-200">
        <h1 className="text-4xl font-semibold">Services</h1>
      </div>

      <div className="flex flex-col gap-12">
        {services.map((section) => (
          <section key={section.title} className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            <ul className="list-disc space-y-2 pl-10 text-xl leading-relaxed text-neutral-800 dark:text-neutral-200">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
