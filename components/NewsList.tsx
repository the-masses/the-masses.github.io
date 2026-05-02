import { NewsItem } from "@/data/news";

interface NewsListProps {
  items: NewsItem[];
}

export default function NewsList({ items }: NewsListProps) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`} className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1">
          <time className="shrink-0 text-sm text-neutral-500 dark:text-neutral-400">
            {item.date}
          </time>
          <h2 className="text-base font-normal leading-snug dark:text-neutral-50">
            {item.url ? (
              <a href={item.url} className="underline">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h2>
          {item.description && (
            <p className="col-start-2 text-sm text-neutral-600 dark:text-neutral-300">
              {item.description}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
