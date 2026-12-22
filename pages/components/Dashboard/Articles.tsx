import React from 'react';
import type { ArticleCardItem } from './types';

interface ArticlesProps {
  articles: ArticleCardItem[];
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onManageArticles: () => void;
}

const ArticleIcon: React.FC<{ category: ArticleCardItem['category'] }> = ({ category }) => {
  const cls = 'h-4 w-4 text-[#111827]';
  if (category === 'Pendidikan') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8M8 11h8" />
      </svg>
    );
  }
  if (category === 'Dakwah') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (category === 'Pemberdayaan') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21V11m0 4c-5 0-8-3-8-8 5 0 8 3 8 8zm0-3c0-5 3-8 8-8 0 5-3 8-8 8z" />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
};

export const Articles: React.FC<ArticlesProps> = ({
  articles,
  search,
  category,
  onSearchChange,
  onCategoryChange,
  onManageArticles,
}) => (
  <section className="rounded-2xl border border-[#eceef2] bg-white p-4 shadow-[0_3px_12px_rgba(17,24,39,0.08)] sm:p-5">
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <h2 className="text-[15px] font-semibold text-[#111827]">Articles</h2>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:w-48 sm:flex-initial">
          <svg
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9ca3af]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search articles"
            aria-label="Search articles"
            className="h-8 w-full rounded-lg border border-[#e5e7eb] bg-white pl-8 pr-3 text-[12px] text-[#111827] placeholder-[#9ca3af] outline-none focus:border-[#9ca3af]"
          />
        </div>

        <div className="relative">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#e5e7eb] bg-white pl-7 pr-4 text-[12px] font-medium text-[#374151] outline-none hover:bg-[#f9fafb]"
          >
            <option value="All">Semua kategori</option>
            <option value="Sosial">Sosial</option>
            <option value="Pendidikan">Pendidikan</option>
            <option value="Dakwah">Dakwah</option>
            <option value="Pemberdayaan">Pemberdayaan</option>
          </select>
          <svg
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7280]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
          </svg>
        </div>
      </div>
    </div>

    {articles.length > 0 ? (
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="flex flex-col justify-between rounded-2xl border border-[#eceef2] bg-[#fcfcfd] p-4 transition hover:border-[#dfe3ea]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white">
                  <ArticleIcon category={article.category} />
                </div>
                <span className="rounded-full border border-[#e5e7eb] bg-white px-2 py-1 text-[10px] font-medium text-[#6b7280]">
                  Topik • {article.category}
                </span>
              </div>

              <h3 className="mt-3.5 text-[14.5px] font-semibold text-[#111827]">{article.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[#6b7280]">{article.description}</p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={onManageArticles}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#18181b] px-3 py-2 text-[12px] font-medium text-white transition hover:bg-[#27272a]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 5v14m-7-7h14" />
                </svg>
                <span>Kelola artikel</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <p className="mt-4 rounded-xl border border-dashed border-[#dfe3ea] bg-[#fcfcfd] px-4 py-8 text-center text-[12px] text-[#6b7280]">
        Artikel tidak ditemukan. Coba kata kunci atau kategori lain.
      </p>
    )}
  </section>
);
