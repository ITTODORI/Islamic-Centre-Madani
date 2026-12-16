import Head from 'next/head';
import CardNav from './components/CardNav';
import AccordionGallery from './components/AccordionGallery';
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

export default function ProgramPage() {
  return (
    <>
      <Head>
        <title>Program | Yayasan Islamic Centre Madani</title>
        <meta
          name="description"
          content="Daftar program sosial, pendidikan Islam, dan dakwah Yayasan Islamic Centre Madani."
        />
      </Head>

      <div className="relative min-h-screen bg-[#FFFFFF] text-[#134377] selection:bg-[#F7C616] selection:text-[#134377]">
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

        <main id="daftar-program" className="relative z-10 px-4 py-8 sm:px-6">
          <section aria-label="Galeri Program" className="mx-auto w-full max-w-7xl">
            <AccordionGallery
              items={items}
              defaultIndex={2}
              expandRatio={0.52}
              trigger="hover"
              accentColor="#f7c616"
              overlayColor="#0b0b0c"
              textColor="#f7c616"
              grayscale
              showLabels
              duration={0.6}
              ease="power3.out"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              height={460}
              gap={10}
              radius={16}
              orientation="horizontal"
            />
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}