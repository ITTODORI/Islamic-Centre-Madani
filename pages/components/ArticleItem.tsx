import React from 'react';

export interface ArticleLayoutProps {
  title: string;
  author: string;
  date: string;
  views: string;
  imageUrl: string;
  imageAlt?: string;
  children: React.ReactNode;
  className?: string;
}

export const ArticleLayout: React.FC<ArticleLayoutProps> = ({
  title,
  author,
  date,
  views,
  imageUrl,
  imageAlt,
  children,
  className = '',
}) => {
  return (
    <article
      className={`mx-auto max-w-[820px] bg-white px-4 py-6 font-sans text-[#111111] sm:px-6 ${className}`}
    >
      {/* Hero Image + Gradient Fade + Overlaid Title */}
      <header className="relative mb-7">
        <div className="relative overflow-hidden rounded-[22px]">
          <div className="relative aspect-[16/9] w-full sm:aspect-[16/8.2]">
            <img
              src={imageUrl}
              alt={imageAlt || title}
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(255,255,255,0) 35%, rgba(255,255,255,0.65) 65%, rgba(255,255,255,0.96) 86%, rgba(255,255,255,1) 100%)',
              }}
            />
          </div>
        </div>

        {/* Title */}
        <div className="relative z-10 -mt-20 px-4 sm:-mt-28 sm:px-5">
          <h1 className="max-w-[92%] text-[28px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0a0a0a] sm:text-[38px]">
            {title}
          </h1>

          {/* Metadata Icon */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[14px] font-medium text-[#4a4a4a] sm:text-[15px]">
            {/* Author Icon */}
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-[#4a4a4a]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {author}
            </span>

            {/* Date Icon */}
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-[#4a4a4a]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                <line x1="16" x2="16" y1="2" y2="6" />
                <line x1="8" x2="8" y1="2" y2="6" />
                <line x1="3" x2="21" y1="10" y2="10" />
              </svg>
              {date}
            </span>

            {/* Views Icon */}
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-[#4a4a4a]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {views}
            </span>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <div className="space-y-4 px-4 text-[15px] leading-[1.6] text-[#1a1a1a] sm:px-5">
        {children}
      </div>
    </article>
  );
};

/* Component Quote */
export const ArticleQuote: React.FC<{
  quote: string;
  source?: string;
}> = ({ quote, source }) => (
  <blockquote className="my-4 flex items-start gap-2.5 py-1 text-[#444444]">
    <span
      aria-hidden="true"
      className="select-none font-serif text-[36px] leading-[0.8] text-[#9ca3af]"
    >
      &ldquo;
    </span>
    <p className="text-[15px] leading-[1.6]">
      <em className="italic">&ldquo;{quote}&rdquo;</em>{' '}
      {source && <span className="not-italic text-[#333333]">({source}).</span>}
    </p>
  </blockquote>
);

export default ArticleLayout;