import { useEffect, useState } from 'react';
import Head from 'next/head';
import CardNav from './components/CardNav';
import AccordionGallery from './components/AccordionGallery';
import ArticleItem from './components/ArticleItem';
import Footer from './components/Footer';
import { withBasePath } from '../lib/site-path';

const items = [
  {
    image: withBasePath('/src/Brand Guideline/Logo Profile.png'),
    label: 'Brand Guideline',
    link: '#brand-guideline',
  },
  {
    image:
      'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=1600&auto=format&fit=crop',
    label: 'Pendidikan Islam',
    link: '#pendidikan-islam',
  },
  {
    image:
      'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=1600&auto=format&fit=crop',
    label: 'Program Sosial',
    link: '#program-sosial',
  },
  {
    image: 'https://picsum.photos/id/1043/900/1200',
    label: 'Dakwah & Kajian',
    link: '#dakwah-kajian',
  },
  {
    image: 'https://picsum.photos/id/1044/900/1200',
    label: 'Pemberdayaan Umat',
    link: '#pemberdayaan-umat',
  },
];

const SedekahPage: React.FC = () => {
  const articleData = {
    title: 'Pengertian Sedekah, Hukum, Keutamaan, dan Praktik di Era Digital',
    author: 'Lazizmu Peduli',
    date: '17 Des 2026',
    views: '23,849 views',
    imageUrl: '/images/sedekah-hero.jpg',
  };
}
const AUTOPLAY_DELAY_MS = 3500;

export default function ProgramPage() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || items.length === 0) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTOPLAY_DELAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <>
      <Head>
        <title>Program | Yayasan Islamic Centre Madani</title>
        <meta
          name="description"
          content="Daftar program sosial, pendidikan Islam, dan dakwah Yayasan Islamic Centre Madani."
        />
      </Head>

      <div className="relative flex min-h-screen flex-col bg-[#FFFFFF] text-[#134377] selection:bg-[#F7C616] selection:text-[#134377]">
        {/* Navigation Header */}
        <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
          <CardNav
            theme="light"
            surface="liquid"
            logo={withBasePath('/src/Islamic%20Centre%20Madani.png')}
            logoAlt="Logo Yayasan Islamic Centre Madani"
            logoHref={withBasePath('/')}
            cta={{
              label: 'Donate it',
              href: '#daftar-program',
              bgColor: '#134377',
              hoverBgColor: '#F7C616',
              activeBgColor: '#F7C616',
              textColor: '#FFFFFF',
              hoverTextColor: '#134377',
            }}
          />
        </header>

        {/* Main Content */}
        <main id="daftar-program" className="relative z-10 flex-1">
          {/* Section Header */}
          <section
            aria-label="Head Galeri Program"
            className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <AccordionGallery
              items={items}
              defaultIndex={2}
              autoplay
              autoplayDelay={3500}
              pauseOnHover
              expandRatio={0.52}
              trigger="hover"
              accentColor="#f7c616"
              overlayColor="#0b0b0c"
              textColor="#f7c616"
              grayscale
              showLabels
              duration={0.75}
              ease="power2.inOut"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              height={460}
              gap={10}
              radius={16}
              orientation="horizontal"
            />
          </section>

          {/* Section Content */}
          <section
            id="isi-konten"
            aria-label="Konten Program"
            className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6"
          >
            {/* Content will be added here */}
          </section>
        </main>

        {/* Section Footer */}
        <footer className="relative z-10 mt-auto">
          <Footer />
        </footer>
      </div>
    </>
  );
}