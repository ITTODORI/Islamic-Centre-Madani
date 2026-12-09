import Head from 'next/head';
import { ArrowDown, BookOpen, HeartHandshake, Sparkles } from 'lucide-react';
import MorphSlider from './components/MorphSlider';
import AnimatedContent from './components/AnimatedContent';
import GradualBlur from './components/GradualBlur';
import CardNav from './components/CardNav';
import BentoGrid, {
  type BentoCarouselItem,
  type BentoGridHeader,
  type BentoGridItem,
} from './components/BentoGrid';
import Footer from './components/Footer';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';
import { withBasePath } from '../lib/site-path';

const SLIDER_ITEMS = [
  {
    image: withBasePath('/src/Brand Guideline/Logo Profile.png'),
    caption: 'Brand Guideline',
  },
  {
    image:
      'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=1600&auto=format&fit=crop',
    caption: 'Two',
  },
  {
    image:
      'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=1600&auto=format&fit=crop',
    caption: 'Three',
  },
];

const FEATURE_CARDS = [
  {
    icon: HeartHandshake,
    title: 'Sosial & Pengasuhan Yatim',
    description:
      'Berawal dari Yayasan Yatama Grobogan sejak tahun 2006 dalam penyantunan, pengasuhan, dan pendampingan anak yatim, piatu, serta dhuafa di Grobogan dan sekitarnya.',
    badgeClass: 'bg-[#134377]/10 text-[#134377] border-[#134377]/20',
    iconClass: 'text-[#134377]',
  },
  {
    icon: BookOpen,
    title: 'Pendidikan Islam',
    description:
      'Pembinaan karakter, pendidikan keislaman, dan penguatan kualitas generasi asuh agar tumbuh mandiri dan berakhlak.',
    badgeClass: 'bg-[#0F5C33]/10 text-[#0F5C33] border-[#0F5C33]/20',
    iconClass: 'text-[#0F5C33]',
  },
  {
    icon: Sparkles,
    title: 'Dakwah & Transformasi 2026',
    description:
      'Bertransformasi menjadi Yayasan Islamic Centre Madani (مؤسسة المركز الإسلامي المدني) pada 2026 untuk memperluas bidang pengabdian kepada masyarakat.',
    badgeClass: 'bg-[#F7C616]/20 text-[#0F5C33] border-[#F7C616]/50',
    iconClass: 'text-[#134377]',
  },
];

const STACK_ITEMS = [
  { src: '/src/Brand Guideline/Logo Profile.png', alt: 'Logo Profile' },
  { src: '/src/Brand Guideline/Primary Logo.png', alt: 'Primary Logo' },
  { src: '/src/Brand Guideline/Secondary Logo.png', alt: 'Secondary Logo' },
  { src: '/src/Brand Guideline/Concept Logo.png', alt: 'Concept Logo' },
  { src: '/src/Brand Guideline/Clear Space.png', alt: 'Clear Space' },
  { src: '/src/Brand Guideline/Logotype.png', alt: 'Logo Type' },
  { src: '/src/Brand Guideline/Our Color.png', alt: 'Our Color' },
  { src: '/src/Brand Guideline/Typography.png', alt: 'Typography' },
  { src: '/src/Brand Guideline/Visual Graphic.png', alt: 'Visual Graphic' },
  { src: '/src/Brand Guideline/Patterns.png', alt: 'Pattern' },
  { src: '/src/Brand Guideline/Mockup.png', alt: 'Mockup' },
  { src: '/src/Brand Guideline/Mockup-1.png', alt: 'Mockup 1' },
  { src: '/src/Brand Guideline/Mockup-2.png', alt: 'Mockup 2' },
  { src: '/src/Brand Guideline/Mockup-3.png', alt: 'Mockup 3' },
  { src: '/src/Brand Guideline/Mockup-4.png', alt: 'Mockup 4' },
];

const BENTO_HEADER: BentoGridHeader = {
  pill: 'Pilar & Ringkasan',
  title: 'Ruang Lingkup Pengabdian Madani',
  subtitle:
    'Sinergi pelayanan sosial, pendidikan Islam, dan dakwah dalam susunan grid interaktif.',
};

const BENTO_ITEMS: BentoGridItem[] = [
  {
    id: 'akar-yatama-grobogan',
    order: 1,
    eyebrow: 'Sejak 2006',
    badge: 'Sosial',
    badgeVariant: 'gold',
    title: 'Akar Yatama Grobogan',
    description:
      'Penyantunan, pengasuhan, dan pendampingan anak yatim, piatu, serta dhuafa.',
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'pendidikan-islam',
    order: 2,
    eyebrow: 'Pendidikan',
    badge: 'Karakter',
    badgeVariant: 'emerald',
    title: 'Pendidikan Islam',
    description:
      'Pembinaan ilmu agama, akhlak, dan kemandirian generasi asuh.',
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'transformasi-kelembagaan',
    order: 4,
    colSpan: 2,
    rowSpan: 2,
    title: 'Transformasi Kelembagaan — Islamic Centre Madani',
    description:
      'Perluasan pengabdian sosial, dakwah, dan pendidikan Islam sebagai pusat kegiatan masyarakat yang berkelanjutan.',
    customContent: (
      <div className="rounded-2xl border border-white/10 bg-[#123156] p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-100">
            Transformasi Kelembagaan
          </span>
          <span className="rounded-full border border-[#F7C616]/35 bg-[#F7C616]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7C616]">
            2006 {'→'} 2026
          </span>
        </div>
        <p
          className="mt-2.5 text-right text-base font-semibold text-[#F7C616]"
          dir="rtl"
        >
          مؤسسة المركز الإسلامي المدني
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-white/10 bg-[#0B203A] px-2 py-1.5">
            <span className="block text-xs font-bold text-white">Sosial</span>
            <span className="mt-0.5 block text-[10px] text-slate-300">
              Yatim &amp; Dhuafa
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B203A] px-2 py-1.5">
            <span className="block text-xs font-bold text-white">Dakwah</span>
            <span className="mt-0.5 block text-[10px] text-slate-300">
              Syiar Umat
            </span>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B203A] px-2 py-1.5">
            <span className="block text-xs font-bold text-white">
              Pendidikan
            </span>
            <span className="mt-0.5 block text-[10px] text-slate-300">
              Generasi Madani
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'dakwah',
    order: 5,
    eyebrow: 'Dakwah',
    badge: 'Syiar',
    badgeVariant: 'sky',
    title: 'Dakwah & Pembinaan Umat',
    description:
      'Kajian keislaman, pembinaan keluarga, dan penguatan nilai kebersamaan.',
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'pemberdayaan',
    order: 6,
    eyebrow: 'Pemberdayaan',
    badge: 'Mandiri',
    badgeVariant: 'gold',
    title: 'Pemberdayaan & Kemandirian',
    description:
      'Program pendampingan dan penguatan kapasitas masyarakat sekitar.',
    colSpan: 1,
    rowSpan: 1,
  },
];

const NEWS_CAROUSEL_ITEMS: BentoCarouselItem[] = [
  {
    title: 'Transformasi Kelembagaan 2026',
    description:
      'Dari Yayasan Yatama Grobogan menuju Yayasan Islamic Centre Madani.',
    image: withBasePath('/src/Brand Guideline/Logo Profile.png'),
  },
  {
    title: 'Pendampingan & Santunan Rutin',
    description:
      'Program pengasuhan dan pembinaan anak yatim, piatu, serta dhuafa.',
    image: withBasePath('/src/Brand Guideline/Visual Graphic.png'),
  },
  {
    title: 'Kajian & Pembinaan Umat',
    description:
      'Agenda dakwah, pendidikan karakter, dan pemberdayaan masyarakat.',
    image: withBasePath('/src/Brand Guideline/Patterns.png'),
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>
          Yayasan Islamic Centre Madani | مؤسسة المركز الإسلامي المدني
        </title>
        <meta
          name="description"
          content="Yayasan Islamic Centre Madani (مؤسسة المركز الإسلامي المدني) bergerak di bidang sosial, dakwah, dan pendidikan Islam—transformasi dari Yayasan Yatama Grobogan sejak 2006 menuju 2026."
        />
      </Head>

      <div className="relative min-h-screen bg-[#FFFFFF] text-[#134377] selection:bg-[#F7C616] selection:text-[#134377]">
        {/* Ornamen BG */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#134377]/[0.03] blur-3xl" />
          <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#F7C616]/[0.06] blur-3xl" />
          <img
            src={withBasePath('/src/%D9%85.svg')}
            alt=""
            aria-hidden="true"
            className="absolute -right-6 bottom-0 h-64 w-64 object-contain opacity-60 sm:h-80 sm:w-80 md:h-[26rem] md:w-[26rem]"
          />
        </div>

        <GradualBlur
          position="top"
          target="page"
          height="7.5rem"
          strength={2}
          layers={8}
          curve="ease-out"
          tint="rgba(255, 255, 255, 0.45)"
          autoHide
          zIndex={40}
        />

        {/* Navbar */}
        <header className="sticky top-0 z-50 px-6 pt-4">
          <CardNav
            theme="light"
            surface="liquid"
            logo={withBasePath('/src/Islamic%20Centre%20Madani.png')}
            logoAlt="Logo Yayasan Islamic Centre Madani"
            logoHref={withBasePath('/')}
            cta={{
              label: 'Donate it',
              href: '#program',
              bgColor: '#134377',
              hoverBgColor: '#F7C616',
              activeBgColor: '#F7C616',
              textColor: '#FFFFFF',
              hoverTextColor: '#134377',
            }}
          />
        </header>

        <main className="relative z-10">
          <section
            aria-label="Sorotan Utama"
            className="relative -mt-20 aspect-[16/9] min-h-[240px] max-h-[760px] w-full overflow-hidden"
          >
            <MorphSlider
              items={SLIDER_ITEMS}
              transition="melt"
              intensity={0.55}
              aberration={0.35}
              drift={0.4}
              autoplay
              overlayColor="#05060a"
              duration={1.1}
              ease="power2.inOut"
              scale={2.4}
              autoplayDelay={4}
              loop
              radius={0}
              showCaptions
              showControls={false}
              showIndicators
            />
          </section>

          {/* SECTION HOME */}
          <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-12 pb-20">
            <AnimatedContent
              trigger="mount"
              distance={40}
              duration={0.85}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              stagger={0.12}
              className="flex max-w-3xl flex-col items-center text-center"
            >
              <span className="inline-flex items-center rounded-full border border-[#134377]/15 bg-[#134377]/[0.04] px-4 py-1 text-xs font-semibold tracking-wider text-[#134377]">
                مؤسسة المركز الإسلامي المدني
              </span>

              <h1
                title="Yayasan Islamic Centre Madani"
                className="mt-5 flex items-center justify-center"
              >
                <img
                  src={withBasePath('/src/Islamic%20Centre%20Madani.png')}
                  alt="Yayasan Islamic Centre Madani"
                  className="h-24 w-auto object-contain sm:h-32 md:h-36"
                />
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Merupakan yayasan yang bergerak di bidang sosial, dakwah, dan
                pendidikan Islam. Perjalanan yayasan ini berawal dari Yayasan
                Yatama Grobogan yang telah berkhidmat dalam pelayanan sosial
                sejak tahun 2006.
              </p>

              <a
                href="#jejak-perjalanan"
                className="group mt-7 inline-flex items-center gap-2 rounded-full border border-[#134377]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#134377] shadow-xs transition-all duration-300 hover:border-[#134377] hover:bg-[#134377] hover:text-white"
              >
                Jejak Perjalanan
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </AnimatedContent>

            <AnimatedContent
              id="program"
              trigger="mount"
              distance={40}
              duration={0.85}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              stagger={0.12}
              delay={0.15}
              className="mt-14 grid w-full grid-cols-1 gap-5 md:grid-cols-3"
            >
              {FEATURE_CARDS.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white/95 p-7 shadow-xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#134377]/40 hover:bg-[#FFFFFF] hover:shadow-md"
                  >
                    <div
                      className={`mb-6 flex h-11 w-11 items-center justify-center rounded-xl border ${item.badgeClass}`}
                    >
                      <IconComponent className={`h-5 w-5 ${item.iconClass}`} />
                    </div>

                    <h2 className="text-lg font-semibold text-[#134377]">
                      {item.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </AnimatedContent>
          </section>

          {/* SECTION SCROLL STACK */}
          <section
            id="jejak-perjalanan"
            aria-labelledby="scroll-stack-heading"
            className="mx-auto w-full max-w-4xl px-6 pt-12 pb-20 md:max-w-6xl lg:max-w-[1280px] lg:px-8"
          >
            <div className="mb-12 text-center">
              <span className="inline-block rounded-full bg-[#134377]/10 px-4 py-1 text-xs font-semibold tracking-wide text-[#134377]">
                Jejak Perjalanan
              </span>
              <h2
                id="scroll-stack-heading"
                className="mt-3 text-2xl font-bold text-[#134377] sm:text-4xl"
              >
                Dari Yatama Grobogan Menuju Madani
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Berawal dari kepedulian terhadap penyantunan, pengasuhan, dan
                pendampingan anak-anak yatim, piatu, dan dhuafa di wilayah
                Grobogan dan sekitarnya, pada tahun 2026 dilakukan transformasi
                kelembagaan menjadi{' '}
                <span className="font-semibold text-[#134377]">
                  Yayasan Islamic Centre Madani
                </span>{' '}
                sebagai langkah perluasan bidang pengabdian kepada masyarakat.
              </p>
            </div>

            <div className="mx-auto w-full max-w-3xl md:max-w-5xl lg:max-w-[1160px]">
              <ScrollStack
                useWindowScroll
                stackPosition="10%"
                itemDistance={130}
                itemStackDistance={16}
                baseScale={0.97}
                itemScale={0.02}
                dimAmount={0.22}
                maxVisibleItems={6}
              >
                {STACK_ITEMS.map((item, idx) => (
                  <ScrollStackItem
                    key={idx}
                    itemClassName="!p-0 !h-auto overflow-hidden bg-white rounded-[24px] md:rounded-[32px] lg:rounded-[36px]"
                  >
                    <img
                      src={withBasePath(item.src)}
                      alt={item.alt}
                      className="block h-auto w-full object-contain"
                    />
                  </ScrollStackItem>
                ))}
              </ScrollStack>
            </div>
          </section>

          <BentoGrid
            columns={4}
            rowHeight={200}
            gap={12}
            header={BENTO_HEADER}
            items={BENTO_ITEMS}
            carousel={{
              order: 3,
              items: NEWS_CAROUSEL_ITEMS,
              colSpan: 2,
              rowSpan: 1,
              baseWidth: 540,
              aspectRatio: 1.55,
              autoplayDelay: 3000,
            }}
          />
        </main>

        <Footer />
      </div>
    </>
  );
}