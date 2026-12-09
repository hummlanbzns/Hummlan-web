import Link from 'next/link';

export type PageSource = {
  title: string;
  publisher: string;
  publishedDate: string;
  url: string;
  /** The specific claim on this page that the source backs. */
  supports: string;
};

/**
 * "Sources for this page" — same pattern as the brand pages' "Sources for this rating":
 * publisher, date, link and the exact claim each source backs.
 */
export default function PageSources({
  sources,
  intro,
}: {
  sources: PageSource[];
  intro?: string;
}) {
  if (!sources.length) return null;

  return (
    <section
      id="sources"
      className="bg-white border rounded-2xl p-8 md:p-10 shadow-sm mb-10"
      aria-labelledby="page-sources-heading"
    >
      <h2 id="page-sources-heading" className="text-2xl font-bold text-gray-900 mb-3">
        Sources for this page
      </h2>
      <p className="text-sm text-gray-600 leading-relaxed mb-6">
        {intro ??
          'Every checkable claim above is backed by one of the sources below — EU legislation on EUR-Lex and the European Commission\u2019s own pages. Each entry names the specific claim it supports, so nobody has to take our word for it.'}
      </p>
      <ul>
        {sources.map((source) => (
          <li
            key={source.url}
            className="border-t border-gray-100 first:border-t-0 py-4 first:pt-0 last:pb-0"
          >
            <a
              href={source.url}
              target="_blank"
              rel="noopener nofollow"
              className="font-semibold text-gray-900 underline decoration-brand/40 decoration-2 underline-offset-2 hover:decoration-brand hover:text-brand-dark transition-colors break-words"
            >
              {source.title}
            </a>
            <p className="mt-1 text-xs text-gray-500 leading-relaxed">
              {source.publisher} · {source.publishedDate}
            </p>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{source.supports}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 pt-5 border-t border-gray-100 text-sm text-gray-500 leading-relaxed">
        Links open the original document or page in a new tab. Read how we choose and label sources
        on our{' '}
        <Link href="/sources" className="underline font-semibold text-gray-700 hover:text-brand-dark">
          Our Sources
        </Link>{' '}
        page.
      </p>
    </section>
  );
}
