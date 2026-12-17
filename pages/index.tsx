import type { MouseEvent } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ArrowDown, BookOpen, HeartHandshake, Sparkles } from 'lucide-react';
import MorphSlider from './components/MorphSlider';
import AnimatedContent from './components/AnimatedContent';
import GradualBlur from './components/GradualBlur';
import CardNav from './components/CardNav';
import BentoGrid, { type BentoGridItem } from './components/BentoGrid';
import Footer from './components/Footer';
import FlexCarousel from './components/FlexCarousel';
import { withBasePath } from '../lib/site-path';

const NAV_ITEMS = [
  {
    label: 'About',
    description: 'The people and the story behind the studio.',
    bgColor: 'rgba(255, 255, 255, 0.72)',
    textColor: '#134377',
    cardClassName: 'backdrop-blur-md border border-white/50 shadow-sm',
    links: [
      { label: 'Company', href: '#brand-guideline', ariaLabel: 'About Company' },
      { label: 'Careers', href: '#ringkasan-madani', ariaLabel: 'About Careers' },
    ],
  },
  {
    label: 'Program',
    description: 'Selected work from the last few years.',
    bgColor: 'rgba(255, 255, 255, 0.72)',
    textColor: '#134377',
    cardClassName: 'backdrop-blur-md border border-white/50 shadow-sm',
    links: [
      { label: 'Blog', href: '#blog-carousel', ariaLabel: 'Blog Carousel' },
      { label: 'Case studies', href: '#brand-guideline', ariaLabel: 'Program Case Studies' },
    ],
  },
  {
    label: 'Contact',
    description: 'Say hello, we read everything.',
    bgColor: 'rgba(255, 255, 255, 0.72)',
    textColor: '#134377',
    cardClassName: 'backdrop-blur-md border border-white/50 shadow-sm',
    links: [
      { label: 'Email', href: 'mailto:info@islamiccentremadani.org', ariaLabel: 'Email Contact' },
      { label: 'X', href: '#footer', ariaLabel: 'X Contact' },
      { label: 'LinkedIn', href: '#footer', ariaLabel: 'LinkedIn Contact' },
    ],
  },
];

const CAROUSEL_CONFIG = {
  // Curve Size & layout
  cardHeight: 0.64,
  gap: 0,
  squeeze: 0.05,
  radius: 0,
  fit: 'landscape' as const,
  autoplay: true,
  interval: 4,
  curveLift: 0.65,
  curveBand: 0.95,
  curveTilt: 0.45,
  curveSkewX: 0.28,

  // Lens Dispersion & Refraction
  lensWidth: 1.05,
  lensHeight: 1.15,
  tilt: 0,
  roundness: 0.9,
  bend: 0.26,
  reach: 0.45,
  curl: 'rise' as const,
  dispersion: 0.35,
  sideStart: 0.22,
  sideRefractX: 0.65,
  sideRefractY: 0.42,
  sideDispersion: 1.85,
};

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

const BRAND_GUIDELINE_ITEMS = [
  { src: withBasePath('/src/Brand Guideline/Logo Profile.png'), alt: 'Logo Profile', title: 'Logo Profile' },
  { src: withBasePath('/src/Brand Guideline/Primary Logo.png'), alt: 'Primary Logo', title: 'Primary Logo' },
  { src: withBasePath('/src/Brand Guideline/Secondary Logo.png'), alt: 'Secondary Logo', title: 'Secondary Logo' },
  { src: withBasePath('/src/Brand Guideline/Concept Logo.png'), alt: 'Concept Logo', title: 'Concept Logo' },
  { src: withBasePath('/src/Brand Guideline/Clear Space.png'), alt: 'Clear Space', title: 'Clear Space' },
  { src: withBasePath('/src/Brand Guideline/Logotype.png'), alt: 'Logo Type', title: 'Logo Type' },
  { src: withBasePath('/src/Brand Guideline/Our Color.png'), alt: 'Our Color', title: 'Our Color' },
  { src: withBasePath('/src/Brand Guideline/Typography.png'), alt: 'Typography', title: 'Typography' },
  { src: withBasePath('/src/Brand Guideline/Visual Graphic.png'), alt: 'Visual Graphic', title: 'Visual Graphic' },
  { src: withBasePath('/src/Brand Guideline/Patterns.png'), alt: 'Pattern', title: 'Pattern' },
  { src: withBasePath('/src/Brand Guideline/Mockup.png'), alt: 'Mockup', title: 'Mockup' },
  { src: withBasePath('/src/Brand Guideline/Mockup-1.png'), alt: 'Mockup 1', title: 'Mockup 1' },
  { src: withBasePath('/src/Brand Guideline/Mockup-2.png'), alt: 'Mockup 2', title: 'Mockup 2' },
  { src: withBasePath('/src/Brand Guideline/Mockup-3.png'), alt: 'Mockup 3', title: 'Mockup 3' },
  { src: withBasePath('/src/Brand Guideline/Mockup-4.png'), alt: 'Mockup 4', title: 'Mockup 4' },
];

const BLOG_CAROUSEL = [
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

const BENTO_ITEMS: BentoGridItem[] = [
  {
    id: 'akar-yatama',
    order: 1,
    eyebrow: 'Sejak 2006',
    badge: 'Sosial',
    badgeVariant: 'gold',
    title: 'Akar Yatama Grobogan',
    description:
      'Penyantunan, pengasuhan, dan pendampingan anak yatim, piatu, serta dhuafa.',
    colSpan: 1,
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
  },
  {
    id: 'islamic-centre-madani',
    order: 3,
    title: 'Islamic Centre Madani',
    description:
      'Perluasan pengabdian sosial, dakwah, dan pendidikan Islam sebagai pusat kegiatan masyarakat yang berkelanjutan.',
    colSpan: 2,
    customContent: (
      <div className="rounded-2xl border border-white/10 bg-[#123156] p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-100">
            Transformasi Kelembagaan
          </span>
          <span className="rounded-full border border-[#F7C616]/35 bg-[#F7C616]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7C616]">
            2006 → 2026
          </span>
        </div>
        <p
          className="mt-2 text-right text-sm font-semibold text-[#F7C616]"
          dir="rtl"
        >
          مؤسسة المركز الإسلامي المدني
        </p>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-white/10 bg-[#0B203A] px-2 py-1.5">
            <span className="block text-xs font-bold text-white">Sosial</span>
            <span className="mt-0.5 block text-[10px] text-slate-300">
              Yatim & Dhuafa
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
    id: 'pembinaan-umat',
    order: 5,
    eyebrow: 'Dakwah',
    badge: 'Syiar',
    badgeVariant: 'sky',
    title: 'Pembinaan Umat',
    description:
      'Kajian keislaman, pembinaan keluarga, dan penguatan nilai kebersamaan.',
    colSpan: 1,
  },
  {
    id: 'kemandirian-umat',
    order: 6,
    eyebrow: 'Pemberdayaan',
    badge: 'Mandiri',
    badgeVariant: 'gold',
    title: 'Kemandirian Umat',
    description:
      'Program pendampingan dan penguatan kapasitas masyarakat sekitar.',
    colSpan: 1,
  },
];

export default function Home() {
  const router = useRouter();

  const handleBentoSectionClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    router.push('/program');
  };

  return (
    <>
      <Head>
        <title>Yayasan Islamic Centre Madani | مؤسسة المركز الإسلامي المدني</title>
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
        <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
          <CardNav
            theme="light"
            surface="liquid"
            items={NAV_ITEMS}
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
            className="relative -mt-20 aspect-[4/3] min-h-[260px] max-h-[760px] w-full overflow-hidden sm:aspect-[16/9]"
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
          <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-10 pb-16 sm:px-6 sm:pt-12 sm:pb-20">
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
                  className="h-20 w-auto object-contain sm:h-32 md:h-36"
                />
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-lg">
                Merupakan yayasan yang bergerak di bidang sosial, dakwah, dan pendidikan Islam.
                Perjalanan yayasan ini berawal dari Yayasan Yatama Grobogan yang telah berkhidmat
                dalam pelayanan sosial sejak tahun 2006.
              </p>

              <a
                href="#brand-guideline"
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
              className="mt-12 grid w-full grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3"
            >
              {FEATURE_CARDS.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#134377]/40 hover:bg-[#FFFFFF] hover:shadow-md sm:p-7"
                  >
                    <div
                      className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border sm:mb-6 ${item.badgeClass}`}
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

          {/* SECTION FLEX CAROUSEL */}
          <section
            id="brand-guideline"
            aria-labelledby="flex-carousel-heading"
            className="w-full max-w-none px-0 pt-8 pb-16 sm:pt-12 sm:pb-20"
          >
            <div className="mx-auto mb-6 max-w-4xl px-4 text-center sm:mb-8 sm:px-6 md:max-w-6xl lg:px-8">
              <h2
                id="flex-carousel-heading"
                className="mt-8 text-2xl font-bold text-[#134377] sm:mt-16 sm:text-4xl"
              >
                Brand Guideline & Visual Identity
              </h2>
            </div>

            <div className="relative h-[320px] w-full max-w-none sm:h-[460px] md:h-[540px] lg:h-[680px] xl:h-[760px]">
              <FlexCarousel
                {...CAROUSEL_CONFIG}
                items={BRAND_GUIDELINE_ITEMS}
                preset="arch"
                intro="rise"
                focusOnClick={false}
                captions={false}
                liquid={0}
                followCursor={false}
                captureWheel={false}
              />
            </div>

            <div className="mx-auto mt-6 max-w-4xl px-4 text-center sm:mt-8 sm:px-6 md:max-w-6xl lg:px-8">
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Berawal dari kepedulian terhadap penyantunan, pengasuhan, dan pendampingan
                anak-anak yatim, piatu, dan dhuafa di wilayah Grobogan dan sekitarnya, pada tahun
                2026 dilakukan transformasi kelembagaan menjadi{' '}
                <span className="font-semibold text-[#134377]">
                  Yayasan Islamic Centre Madani
                </span>{' '}
                sebagai langkah perluasan bidang pengabdian kepada masyarakat.
              </p>
            </div>
          </section>

          {/* SECTION BENTO GRID */}
          <div id="blog-carousel" className="scroll-mt-24" />
          <div
            onClick={handleBentoSectionClick}
            role="button"
            tabIndex={0}
            aria-label="Buka halaman Program"
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                router.push('/program');
              }
            }}
            className="cursor-pointer outline-none"
          >
            <BentoGrid
              id="ringkasan-madani"
              gap={12}
              header={{
                pill: 'Pilar & Ringkasan',
                title: 'Ruang Lingkup Pengabdian Madani',
                subtitle:
                  'Sinergi pelayanan sosial, pendidikan Islam, dan dakwah dalam susunan grid interaktif.',
              }}
              items={BENTO_ITEMS}
              carousel={{
                order: 4,
                colSpan: 2,
                baseWidth: 452,
                aspectRatio: 1.55,
                autoplayDelay: 3000,
                items: BLOG_CAROUSEL,
              }}
            />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}