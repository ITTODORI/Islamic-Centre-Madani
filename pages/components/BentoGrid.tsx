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

const FIGMA_GAP = 12;
const FIGMA_WIDE_WIDTH = 484;
const FIGMA_WIDE_HEIGHT = 363;

function FigmaSquareCard({
  item,
  size,
}: {
  item: BentoGridItem;
  size: number;
}) {
  const badgeStyle = BADGE_STYLES[item.badgeVariant ?? 'gold'];

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
      className="flex shrink-0 flex-col justify-between rounded-[28px] border border-white/15 bg-[#0E2847] p-5 text-left transition-colors duration-200 hover:border-[#F7C616]/50"
    >
      {(item.eyebrow || item.badge) && (
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium text-slate-300">
            {item.eyebrow ?? ''}
          </span>
          {item.badge && (
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
            >
              {item.badge}
            </span>
          )}
        </div>
      )}

      <div>
        <h3 className="text-[15px] font-bold leading-snug text-white">
          {item.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-300">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function OriginalCarouselBox({ cfg }: { cfg: BentoCarouselConfig }) {
  return (
    <div
      style={{ width: `${FIGMA_WIDE_WIDTH}px` }}
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-[28px] border border-white/15 bg-[#0E2847]/80 p-3.5 transition-colors duration-200 hover:border-[#F7C616]/50 sm:p-4"
    >
      <div className="flex w-full max-w-full items-center justify-center overflow-hidden">
        <Carousel
          items={cfg.items}
          baseWidth={cfg.baseWidth ?? 452}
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

export default function BentoGrid({
  id = 'ringkasan-madani',
  gap = FIGMA_GAP,
  header,
  items = [],
  carousel,
  className = '',
}: BentoGridProps) {
  const smallCardSize = Math.floor((FIGMA_WIDE_WIDTH - gap) / 2);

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

  const carouselIndex = entries.findIndex((e) => e.kind === 'carousel');
  const topEntries =
    carouselIndex >= 0 ? entries.slice(0, carouselIndex) : entries;
  const bottomEntries =
    carouselIndex >= 0 ? entries.slice(carouselIndex) : [];

  const topSmallCards = topEntries
    .filter(
      (e): e is Extract<RenderEntry, { kind: 'card' }> =>
        e.kind === 'card' && (e.item.colSpan ?? 1) < 2
    )
    .map((e) => e.item);

  const topLargeCard = topEntries.find(
    (e): e is Extract<RenderEntry, { kind: 'card' }> =>
      e.kind === 'card' && (e.item.colSpan ?? 1) >= 2
  )?.item;

  const carouselEntry = bottomEntries.find(
    (e): e is Extract<RenderEntry, { kind: 'carousel' }> =>
      e.kind === 'carousel'
  );

  const bottomSmallCards = bottomEntries
    .filter(
      (e): e is Extract<RenderEntry, { kind: 'card' }> => e.kind === 'card'
    )
    .map((e) => e.item);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full bg-[#091E36] py-20 text-white ${className}`}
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

        <div className="overflow-x-auto pb-2">
          <div
            style={{ gap: `${gap}px` }}
            className="mx-auto flex w-fit items-start"
          >
            {/* Class Left */}
            <div
              style={{ width: `${FIGMA_WIDE_WIDTH}px`, gap: `${gap}px` }}
              className="flex shrink-0 flex-col"
            >
              <div style={{ gap: `${gap}px` }} className="flex">
                {topSmallCards.map((item) => (
                  <FigmaSquareCard
                    key={item.id}
                    item={item}
                    size={smallCardSize}
                  />
                ))}
              </div>

              {carouselEntry && <OriginalCarouselBox cfg={carouselEntry.config} />}
            </div>

            {/* Class Right */}
            <div
              style={{ width: `${FIGMA_WIDE_WIDTH}px`, gap: `${gap}px` }}
              className="flex shrink-0 flex-col"
            >
              {topLargeCard && (
                <div
                  style={{
                    width: `${FIGMA_WIDE_WIDTH}px`,
                    height: `${FIGMA_WIDE_HEIGHT}px`,
                  }}
                  className="flex shrink-0 flex-col justify-between rounded-[28px] border border-white/15 bg-[#0E2847] p-5 text-left transition-colors duration-200 hover:border-[#F7C616]/50"
                >
                  {topLargeCard.customContent && (
                    <div>{topLargeCard.customContent}</div>
                  )}

                  <div className={topLargeCard.customContent ? 'mt-3' : ''}>
                    <h3 className="text-lg font-bold text-white">
                      {topLargeCard.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {topLargeCard.description}
                    </p>
                  </div>
                </div>
              )}

              <div style={{ gap: `${gap}px` }} className="flex">
                {bottomSmallCards.map((item) => (
                  <FigmaSquareCard
                    key={item.id}
                    item={item}
                    size={smallCardSize}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}