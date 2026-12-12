import { ArrowUpRight } from 'lucide-react';

export default function BatikReferences({ articles = [], onRetry }) {
  return (
    <section
      aria-labelledby="batik-references-title"
      className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12"
    >
      <div className="mb-6 max-w-2xl">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary mb-2">
          REFERENSI DARI WIKIPEDIA INDONESIA
        </p>
        <h2
          id="batik-references-title"
          className="font-display text-3xl sm:text-4xl text-text-primary"
        >
          Kenali ragam motif batik
        </h2>
        <p className="text-sm text-text-secondary mt-2">
          Artikel pilihan untuk mengenal motif dan tradisi batik lebih jauh.
        </p>
      </div>

      {articles.length === 0 ? (
        <div>
          <p role="status" className="text-sm text-text-secondary">
            Belum ada artikel yang cocok untuk pencarian ini.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 h-11 px-5 rounded-full border border-border-subtle text-xs font-medium text-text-primary hover:border-brand-primary"
          >
            Cari Lagi
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-border-subtle border-y border-border-subtle">
          {articles.map((article) => (
            <li
              key={article.id}
              className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-text-primary hover:text-brand-primary"
                >
                  <span>{article.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                {article.excerpt && (
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {article.excerpt}
                  </p>
                )}
              </div>
              {article.wordCount !== null && (
                <span className="shrink-0 text-xs text-text-secondary">
                  {article.wordCount.toLocaleString('id-ID')} kata
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
