import Head from 'next/head';
import { ArrowDown, BookOpen, HeartHandshake, Sparkles } from 'lucide-react';
import MorphSlider from './components/MorphSlider';
import AnimatedContent from './components/AnimatedContent';
import GradualBlur from './components/GradualBlur';
import CardNav from './components/CardNav';
import Carousel from './components/Carousel';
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

const NEWS_CAROUSEL_ITEMS = [
  {
    title: 'Transformasi Kelembagaan 2026',
    description: 'Dari Yayasan Yatama Grobogan menuju Yayasan Islamic Centre Madani.',
    image: withBasePath('/src/Brand Guideline/Logo Profile.png'),
  },
  {
    title: 'Pendampingan & Santunan Rutin',
    description: 'Program pengasuhan dan pembinaan anak yatim, piatu, serta dhuafa.',
    image: withBasePath('/src/Brand Guideline/Visual Graphic.png'),
  },
  {
    title: 'Kajian & Pembinaan Umat',
    description: 'Agenda dakwah, pendidikan karakter, dan pemberdayaan masyarakat.',
    image: withBasePath('/src/Brand Guideline/Patterns.png'),
  },
];

export default function Home() {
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
                Merupakan yayasan yang bergerak di bidang sosial, dakwah, dan pendidikan Islam.
                Perjalanan yayasan ini berawal dari Yayasan Yatama Grobogan yang telah berkhidmat
                dalam pelayanan sosial sejak tahun 2006.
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
                Berawal dari kepedulian terhadap penyantunan, pengasuhan, dan pendampingan
                anak-anak yatim, piatu, dan dhuafa di wilayah Grobogan dan sekitarnya, pada tahun
                2026 dilakukan transformasi kelembagaan menjadi{' '}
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

          {/* SECTION BENTO GRID */}
          <section
            id="ringkasan-madani"
            aria-labelledby="ringkasan-bento-heading"
            className="w-full bg-[#060010] py-24 text-white"
          >
            <div className="mx-auto w-full max-w-5xl px-6 md:max-w-6xl lg:max-w-[1280px] lg:px-8">
              <div className="mb-12 text-center">
                <span className="inline-block rounded-full border border-[#F7C616]/30 bg-[#F7C616]/10 px-4 py-1 text-xs font-semibold tracking-wide text-[#F7C616]">
                  Pilar &amp; Ringkasan
                </span>
                <h2
                  id="ringkasan-bento-heading"
                  className="mt-3 text-2xl font-bold text-white sm:text-4xl"
                >
                  Ruang Lingkup Pengabdian Madani
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Sinergi pelayanan sosial, pendidikan Islam, dan dakwah dalam susunan grid
                  interaktif.
                </p>
              </div>

              <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2 md:max-w-5xl lg:max-w-[1160px] lg:grid-cols-4">
                {/* Left Top 1: 2 Small Cards above Carousel */}
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#141218] p-6 text-left transition-colors duration-200 hover:border-[#F7C616]/40">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Sejak 2006</span>
                    <span className="rounded-full bg-[#F7C616]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7C616]">
                      Sosial
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-base font-bold text-white">Akar Yatama Grobogan</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Penyantunan, pengasuhan, dan pendampingan anak yatim, piatu, serta dhuafa.
                    </p>
                  </div>
                </div>

                {/* Left Top 2: 2 Small Cards above Carousel */}
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#141218] p-6 text-left transition-colors duration-200 hover:border-[#F7C616]/40">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Pendidikan</span>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                      Karakter
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-base font-bold text-white">Pendidikan Islam</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Pembinaan ilmu agama, akhlak, dan kemandirian generasi asuh.
                    </p>
                  </div>
                </div>

                {/* Right Top: Large Card Islamic Centre Madani */}
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#141218] p-6 text-left transition-colors duration-200 hover:border-[#F7C616]/40 sm:col-span-2 lg:col-span-2">
                  <div className="rounded-2xl border border-white/[0.07] bg-[#1B1822] p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-200">
                        Transformasi Kelembagaan
                      </span>
                      <span className="rounded-full border border-[#F7C616]/30 bg-[#F7C616]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7C616]">
                        2006 → 2026
                      </span>
                    </div>
                    <p className="mt-3 text-right text-base font-semibold text-[#F7C616]" dir="rtl">
                      مؤسسة المركز الإسلامي المدني
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-xl border border-white/[0.06] bg-[#141218] px-2.5 py-2">
                        <span className="block text-xs font-bold text-white">Sosial</span>
                        <span className="mt-0.5 block text-[11px] text-slate-400">Yatim &amp; Dhuafa</span>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-[#141218] px-2.5 py-2">
                        <span className="block text-xs font-bold text-white">Dakwah</span>
                        <span className="mt-0.5 block text-[11px] text-slate-400">Syiar Umat</span>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-[#141218] px-2.5 py-2">
                        <span className="block text-xs font-bold text-white">Pendidikan</span>
                        <span className="mt-0.5 block text-[11px] text-slate-400">Generasi Madani</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-lg font-bold text-white">Islamic Centre Madani</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      Perluasan pengabdian sosial, dakwah, dan pendidikan Islam sebagai pusat
                      kegiatan masyarakat yang berkelanjutan.
                    </p>
                  </div>
                </div>

                {/* Left Bottom: Carousel below 2 Small Cards */}
                <div className="flex h-full w-full items-center justify-center overflow-hidden sm:col-span-2 lg:col-span-2">
                  <div className="flex w-full max-w-full items-center justify-center overflow-hidden">
                    <Carousel
                      items={NEWS_CAROUSEL_ITEMS}
                      baseWidth={540}
                      aspectRatio={1.55}
                      effect="slide"
                      indicator="dots"
                      frame
                      arrows={false}
                      loop
                      autoplay
                      autoplayDelay={3000}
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

                {/* Right Bottom 1: Below Large Card */}
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#141218] p-6 text-left transition-colors duration-200 hover:border-[#F7C616]/40">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Dakwah</span>
                    <span className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-400">
                      Syiar
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-base font-bold text-white">Pembinaan Umat</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Kajian keislaman, pembinaan keluarga, dan penguatan nilai kebersamaan.
                    </p>
                  </div>
                </div>

                {/* Right Bottom 2: Below Large Card */}
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#141218] p-6 text-left transition-colors duration-200 hover:border-[#F7C616]/40">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Pemberdayaan</span>
                    <span className="rounded-full bg-[#F7C616]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7C616]">
                      Mandiri
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-base font-bold text-white">Kemandirian Umat</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      Program pendampingan dan penguatan kapasitas masyarakat sekitar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}