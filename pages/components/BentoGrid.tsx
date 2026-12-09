import type { ReactNode } from 'react';
import Carousel from './Carousel';

export interface BentoCarouselItem {
  title: string;
  description: string;
  image: string;
}

export interface BentoCarouselConfig {
  items: BentoCarouselItem[];
  order?: number;
  colSpan?: 1 | 2 | 3 | 4;
  rowSpan?: 1 | 2;
  baseWidth?: number;
  aspectRatio?: number;
  autoplayDelay?: number;
}

export interface BentoGridItem {
  id: string;
  order?: number;
  eyebrow?: string;
  badge?: string;
  badgeVariant?: 'gold' | 'emerald' | 'sky';
  title: string;
  description: string;
  colSpan?: 1 | 2 | 3 | 4;
  rowSpan?: 1 | 2;
  /** Konten tambahan kustom di dalam kartu (mis. blok transformasi kelembagaan) */
  customContent?: ReactNode;
}

export interface BentoGridHeader {
  pill?: string;
  title: string;
  subtitle?: string;
}

export interface BentoGridProps {
  id?: string;
  columns?: 2 | 3 | 4;
  rowHeight?: number;
  gap?: number;
  header?: BentoGridHeader;
  items?: BentoGridItem[];
  carousel?: BentoCarouselConfig;
  className?: string;
}

type RenderEntry =
  | { kind: 'card'; order: number; item: BentoGridItem }
  | { kind: 'carousel'; order: number; config: BentoCarouselConfig };

const BADGE_STYLES: Record<NonNullable<BentoGridItem['badgeVariant']>, string> = {
  gold: 'bg-[#F7C616]/15 text-[#F7C616] border border-[#F7C616]/35',
  emerald: 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/30',
  sky: 'bg-sky-400/15 text-sky-300 border border-sky-400/30',
};

const COL_SPAN_CLASSES: Record<1 | 2 | 3 | 4, string> = {
  1: 'col-span-1',
  2: 'sm:col-span-2',
  3: 'sm:col-span-2 lg:col-span-3',
  4: 'sm:col-span-2 lg:col-span-4',
};

const ROW_SPAN_CLASSES: Record<1 | 2, string> = {
  1: 'row-span-1',
  2: 'lg:row-span-2',
};

export default function BentoGrid({
  id = 'ringkasan-madani',
  columns = 4,
  rowHeight = 200,
  gap = 20,
  header,
  items = [],
  carousel,
  className = '',
}: BentoGridProps) {
  const desktopColsClass =
    columns === 2
      ? 'lg:grid-cols-2'
      : columns === 3
        ? 'lg:grid-cols-3'
        : 'lg:grid-cols-4';

  const entries: RenderEntry[] = [
    ...items.map((item, idx) => ({
      kind: 'card' as const,
      order: item.order ?? idx + 1,
      item,
    })),
    ...(carousel && carousel.items.length > 0
      ? [
          {
            kind: 'carousel' as const,
            order: carousel.order ?? items.length + 1,
            config: carousel,
          },
        ]
      : []),
  ].sort((a, b) => a.order - b.order);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full bg-[#091E36] py-24 text-white ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl px-6 md:max-w-6xl lg:max-w-[1280px] lg:px-8">
        {header && (
          <div className="mb-12 text-center">
            {header.pill && (
              <span className="inline-block rounded-full border border-[#F7C616]/30 bg-[#F7C616]/10 px-4 py-1 text-xs font-semibold tracking-wide text-[#F7C616]">
                {header.pill}
              </span>
            )}
            <h2
              id={`${id}-heading`}
              className="mt-3 text-2xl font-bold text-white sm:text-4xl"
            >
              {header.title}
            </h2>
            {header.subtitle && (
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {header.subtitle}
              </p>
            )}
          </div>
        )}

        <div
          style={{
            gap: `${gap}px`,
            gridAutoRows: `minmax(${rowHeight}px, auto)`,
          }}
          className={`mx-auto grid w-full max-w-3xl grid-cols-1 sm:grid-cols-2 md:max-w-5xl lg:max-w-[1160px] ${desktopColsClass}`}
        >
          {entries.map((entry) => {
            if (entry.kind === 'carousel') {
              const cfg = entry.config;
              const carouselSpanClass = COL_SPAN_CLASSES[cfg.colSpan ?? 2];
              const carouselRowClass = ROW_SPAN_CLASSES[cfg.rowSpan ?? 1];

              return (
                <div
                  key="bento-carousel"
                  className={`flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0E2847]/70 p-3 sm:p-4 ${carouselSpanClass} ${carouselRowClass}`}
                >
                  <div className="flex w-full max-w-full items-center justify-center overflow-hidden">
                    <Carousel
                      items={cfg.items}
                      baseWidth={cfg.baseWidth ?? 540}
                      aspectRatio={cfg.aspectRatio ?? 1.55}
                      effect="slide"
                      indicator="dots"
                      frame={false}
                      arrows={false}
                      loop
                      autoplay
                      autoplayDelay={cfg.autoplayDelay ?? 3000}
                      pauseOnHover
                      theme="dark"
                      peek={0}
                      gap={12}
                      radius={16}
                      draggable
                      round={false}
                      className="w-full max-w-full overflow-hidden [&>div]:w-full [&>div]:max-w-full [&>div]:overflow-hidden"
                    />
                  </div>
                </div>
              );
            }

            const { item } = entry;
            const spanClass = COL_SPAN_CLASSES[item.colSpan ?? 1];
            const rSpanClass = ROW_SPAN_CLASSES[item.rowSpan ?? 1];
            const badgeStyle = BADGE_STYLES[item.badgeVariant ?? 'gold'];

            return (
              <div
                key={item.id}
                className={`flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0E2847] p-6 text-left transition-colors duration-200 hover:border-[#F7C616]/50 ${spanClass} ${rSpanClass}`}
              >
                {(item.eyebrow || item.badge) && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-300">
                      {item.eyebrow ?? ''}
                    </span>
                    {item.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}

                {item.customContent && (
                  <div className="mt-3">{item.customContent}</div>
                )}

                <div className={item.customContent ? 'mt-5' : 'mt-6'}>
                  <h3
                    className={`font-bold text-white ${
                      (item.colSpan ?? 1) >= 2 ? 'text-lg' : 'text-base'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 leading-relaxed text-slate-300 ${
                      (item.colSpan ?? 1) >= 2 ? 'text-sm' : 'text-xs'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}