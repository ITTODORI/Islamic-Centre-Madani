import { useEffect, useRef, useState, type ReactNode } from 'react';
import AnimatedContent from './AnimatedContent';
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

const BENTO_GAP = 12;
const BENTO_WIDE_WIDTH = 484;
const BENTO_WIDE_HEIGHT = 363;

function BentoSmallCard({
  item,
  gap,
  desktopSize,
}: {
  item: BentoGridItem;
  gap: number;
  desktopSize: number;
}) {
  const badgeStyle = BADGE_STYLES[item.badgeVariant ?? 'gold'];

  return (
    <div
      style={
        {
          '--desktop-size': `${desktopSize}px`,
          '--card-gap': `${gap}px`,
        } as React.CSSProperties
      }
      className="flex aspect-square w-full flex-col justify-between rounded-[24px] border border-white/15 bg-[#0E2847] p-4 text-left transition-colors duration-200 hover:border-[#F7C616]/50 sm:rounded-[28px] sm:p-5 lg:aspect-auto lg:h-[var(--desktop-size)] lg:w-[var(--desktop-size)] lg:shrink-0"
    >
      {(item.eyebrow || item.badge) && (
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          <span className="truncate text-[11px] font-medium text-slate-300 sm:text-xs">
            {item.eyebrow ?? ''}
          </span>
          {item.badge && (
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:text-[11px] ${badgeStyle}`}
            >
              {item.badge}
            </span>
          )}
        </div>
      )}

      <div>
        <h3 className="text-sm font-bold leading-snug text-white sm:text-[15px]">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-3 text-[11px] leading-relaxed text-slate-300 sm:mt-1.5 sm:text-xs">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function BentoCarouselBox({ cfg }: { cfg: BentoCarouselConfig }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [carouselWidth, setCarouselWidth] = useState<number>(cfg.baseWidth ?? 452);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const updateWidth = () => {
      const isDesktop = window.innerWidth >= 1024;
      const targetMax = isDesktop ? (cfg.baseWidth ?? 452) : el.clientWidth - 28;
      setCarouselWidth(Math.max(220, Math.min(cfg.baseWidth ?? 452, targetMax)));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    window.addEventListener('resize', updateWidth);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, [cfg.baseWidth]);

  return (
    <div
      ref={boxRef}
      style={{ '--desktop-wide': `${BENTO_WIDE_WIDTH}px` } as React.CSSProperties}
      className="flex w-full items-center justify-center overflow-hidden rounded-[24px] border border-white/15 bg-[#0E2847]/80 p-3.5 transition-colors duration-200 hover:border-[#F7C616]/50 sm:rounded-[28px] sm:p-4 lg:w-[var(--desktop-wide)] lg:shrink-0"
    >
      <div className="flex w-full max-w-full items-center justify-center overflow-hidden">
        <Carousel
          items={cfg.items}
          baseWidth={carouselWidth}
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
  gap = BENTO_GAP,
  header,
  items = [],
  carousel,
  className = '',
}: BentoGridProps) {
  const desktopSmallSize = Math.floor((BENTO_WIDE_WIDTH - gap) / 2);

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
      className={`w-full overflow-x-clip bg-[#091E36] py-14 text-white sm:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 md:max-w-6xl lg:max-w-[1280px] lg:px-8">
        {header && (
          <AnimatedContent
            trigger="scroll"
            distance={36}
            duration={0.85}
            ease="power3.out"
            scale={0.98}
            blur={4}
            threshold={0.15}
            className="mb-8 text-center sm:mb-12"
          >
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
          </AnimatedContent>
        )}

        <div
          style={{ gap: `${gap}px` }}
          className="mx-auto flex w-full max-w-md flex-col items-stretch sm:max-w-xl lg:w-fit lg:max-w-none lg:flex-row lg:items-start"
        >
          {/* Class Left */}
          <AnimatedContent
            trigger="scroll"
            distance={48}
            duration={0.9}
            ease="power3.out"
            scale={0.97}
            blur={3}
            stagger={0.14}
            threshold={0.12}
            style={
              {
                gap: `${gap}px`,
                '--desktop-wide': `${BENTO_WIDE_WIDTH}px`,
              } as React.CSSProperties
            }
            className="flex w-full flex-col lg:w-[var(--desktop-wide)] lg:shrink-0"
          >
            <div
              style={{ gap: `${gap}px` }}
              className="grid grid-cols-2 lg:flex lg:flex-row"
            >
              {topSmallCards.map((item) => (
                <BentoSmallCard
                  key={item.id}
                  item={item}
                  gap={gap}
                  desktopSize={desktopSmallSize}
                />
              ))}
            </div>

            {carouselEntry && (
              <div>
                <BentoCarouselBox cfg={carouselEntry.config} />
              </div>
            )}
          </AnimatedContent>

          {/* Class Right */}
          <AnimatedContent
            trigger="scroll"
            distance={48}
            duration={0.9}
            ease="power3.out"
            scale={0.97}
            blur={3}
            delay={0.12}
            stagger={0.14}
            threshold={0.12}
            style={
              {
                gap: `${gap}px`,
                '--desktop-wide': `${BENTO_WIDE_WIDTH}px`,
              } as React.CSSProperties
            }
            className="flex w-full flex-col lg:w-[var(--desktop-wide)] lg:shrink-0"
          >
            {topLargeCard && (
              <div>
                <div
                  style={
                    {
                      '--desktop-wide': `${BENTO_WIDE_WIDTH}px`,
                      '--desktop-height': `${BENTO_WIDE_HEIGHT}px`,
                    } as React.CSSProperties
                  }
                  className="flex w-full flex-col justify-between rounded-[24px] border border-white/15 bg-[#0E2847] p-4 text-left transition-colors duration-200 hover:border-[#F7C616]/50 sm:rounded-[28px] sm:p-5 lg:h-[var(--desktop-height)] lg:w-[var(--desktop-wide)] lg:shrink-0"
                >
                  {topLargeCard.customContent && (
                    <div>{topLargeCard.customContent}</div>
                  )}

                  <div className={topLargeCard.customContent ? 'mt-3' : ''}>
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {topLargeCard.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {topLargeCard.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div
              style={{ gap: `${gap}px` }}
              className="grid grid-cols-2 lg:flex lg:flex-row"
            >
              {bottomSmallCards.map((item) => (
                <BentoSmallCard
                  key={item.id}
                  item={item}
                  gap={gap}
                  desktopSize={desktopSmallSize}
                />
              ))}
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}