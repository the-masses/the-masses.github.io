import bibtexParse from 'bibtex-parse-js';
import Image from 'next/image';
import { personalInfo } from '@/data/website.config';

interface ProcessedAuthor {
  name: string;
  isSelf: boolean;
  isEqual: boolean;
}

function authorProcess(
  authorsStr: string,
  personalInfoName: string,
  equalAuthorsStr?: string
): ProcessedAuthor[] {
  const authors = authorsStr.split('and');
  const equalAuthors = new Set(
    (equalAuthorsStr || '')
      .split(';')
      .map((author) => author.trim())
      .filter(Boolean)
  );

  return authors.map((author) => {
    const name = author.trim().split(', ').reverse().join(' ').trim();

    return {
      name,
      isSelf: name === personalInfoName,
      isEqual: equalAuthors.has(name),
    };
  });
}

interface BibtexEntry {
  entryKey: string;
  entryTags: {
    author?: string;
    title?: string;
    url?: string;
    journal?: string;
    booktitle?: string;
    year?: string;
    award?: string;
    image?: string;
    equal?: string;
    note?: string;
    arxiv?: string;
    paper?: string;
    pdf?: string;
  };
}

interface ParsedBibtex {
  entryKey: string;
  citationKey: string;
  entryType: string;
  entryTags: BibtexEntry['entryTags'];
}

interface PublicationsProps {
  bibtex: string;
}

function cleanBibText(value?: string): string {
  return value?.replace(/{|}/g, '') || '';
}

function splitBibTextList(...values: (string | undefined)[]): string[] {
  return values
    .flatMap((value) => cleanBibText(value).split(';'))
    .map((value) => value.trim())
    .filter(Boolean);
}

function cleanBibLink(value?: string): string | undefined {
  const cleaned = cleanBibText(value).trim();

  if (!cleaned) {
    return undefined;
  }

  return cleaned;
}

export default function Publications({ bibtex }: PublicationsProps) {
  const parsed = bibtexParse.toJSON(bibtex) as ParsedBibtex[];

  return (
    <div className='flex flex-col gap-6'>
      {parsed.map((item) => {
        const processedAuthors = authorProcess(
          item.entryTags.author || '',
          personalInfo.name,
          item.entryTags.equal
        );
        const title = cleanBibText(item.entryTags.title);
        const venue =
          cleanBibText(item.entryTags.journal) ||
          cleanBibText(item.entryTags.booktitle);
        const arxivLink = cleanBibLink(item.entryTags.arxiv);
        const paperLink = cleanBibLink(item.entryTags.paper || item.entryTags.pdf);
        const notes = splitBibTextList(item.entryTags.note);

        return (
          <article
            key={item.entryTags.title}
            className='grid gap-5 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm md:grid-cols-[220px_1fr] dark:border-neutral-700 dark:bg-neutral-900'
          >
            <div className='flex w-full items-center justify-center md:w-[220px]'>
              {item.entryTags.image ? (
                <Image
                  src={item.entryTags.image}
                  alt={title || 'Publication image'}
                  width={440}
                  height={330}
                  className='h-auto w-full object-contain'
                />
              ) : (
                <span className='flex h-36 w-full items-center justify-center rounded-md bg-neutral-100 px-4 text-center text-sm text-neutral-400 dark:bg-neutral-800 dark:text-neutral-500'>
                  Add Image
                </span>
              )}
            </div>

            <div className='flex flex-col justify-center gap-2'>
              <h2 className='text-lg font-semibold leading-snug dark:text-neutral-50'>
                {item.entryTags.url ? (
                  <a href={item.entryTags.url} className='hover:underline'>
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h2>

              <div className='text-base font-light leading-relaxed text-neutral-700 dark:text-neutral-300'>
                {processedAuthors.map((author, index) => (
                  <span key={`${item.entryKey}-${author.name}`}>
                    {index > 0 && ', '}
                    {author.isSelf ? (
                      <strong className='font-semibold text-neutral-900 dark:text-neutral-100'>
                        {author.name}
                      </strong>
                    ) : (
                      author.name
                    )}
                    {author.isEqual && <sup>*</sup>}
                  </span>
                ))}
              </div>

              <div className='text-base'>
                {venue && (
                  <span className='mr-2 italic text-blue-600 dark:text-blue-400'>
                    {venue}
                  </span>
                )}
                {item.entryTags.year && (
                  <span className='text-neutral-600 dark:text-neutral-300'>
                    {item.entryTags.year}
                  </span>
                )}
                {item.entryTags.award && (
                  <span className='ml-2 font-medium text-red-600 dark:text-red-400'>
                    {cleanBibText(item.entryTags.award)}
                  </span>
                )}
              </div>

              {notes.length > 0 && (
                <div className='flex flex-col gap-1 font-medium text-amber-500'>
                  {notes.map((note) => (
                    <div key={`${item.entryKey}-${note}`}>{note}</div>
                  ))}
                </div>
              )}

              <div className='flex flex-wrap gap-2 pt-1'>
                {item.entryTags.url && (
                  <a
                    href={item.entryTags.url}
                    className='rounded bg-blue-50 px-2 py-1 text-sm text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300'
                  >
                    Website
                  </a>
                )}
                {arxivLink && (
                  <a
                    href={arxivLink}
                    className='rounded bg-blue-50 px-2 py-1 text-sm text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300'
                  >
                    arXiv
                  </a>
                )}
                {paperLink && (
                  <a
                    href={paperLink}
                    className='rounded bg-blue-50 px-2 py-1 text-sm text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300'
                  >
                    Paper
                  </a>
                )}
                {item.entryTags.image && (
                  <span className='rounded bg-neutral-100 px-2 py-1 text-sm text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'>
                    Project Image
                  </span>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
