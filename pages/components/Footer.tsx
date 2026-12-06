import React from 'react';
import { Camera, Globe, Mail, Play } from 'lucide-react';
import { withBasePath } from '../../lib/site-path';

interface FooterLink {
  name: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const SECTIONS: FooterSection[] = [
  {
    title: 'Program',
    links: [
      { name: 'Sosial & Yatim', href: '#program' },
      { name: 'Pendidikan Islam', href: '#program' },
      { name: 'Dakwah', href: '#program' },
      { name: 'Jejak Perjalanan', href: '#jejak-perjalanan' },
    ],
  },
  {
    title: 'Yayasan',
    links: [
      { name: 'Profil Madani', href: '#' },
      { name: 'Sejarah Yatama (2006)', href: '#jejak-perjalanan' },
      { name: 'Transformasi 2026', href: '#jejak-perjalanan' },
      { name: 'Donasi & Kemitraan', href: '#program' },
    ],
  },
  {
    title: 'Kontak',
    links: [
      { name: 'Grobogan, Jawa Tengah', href: '#kontak' },
      { name: 'sekretariat@icmadani.or.id', href: 'mailto:sekretariat@icmadani.or.id' },
      { name: '+62 (0292) 000-0000', href: 'tel:+622920000000' },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: '#kontak',
    icon: Camera,
  },
  {
    name: 'YouTube',
    href: '#kontak',
    icon: Play,
  },
  {
    name: 'Website',
    href: '/',
    icon: Globe,
  },
  {
    name: 'Email',
    href: 'mailto:sekretariat@icmadani.or.id',
    icon: Mail,
  },
];

export default function Footer7Madani() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="kontak"
      className="relative z-10 border-t border-slate-200 bg-[#FFFFFF] text-[#134377]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* Bagian Atas: Brand + 3 Kolom Navigasi */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          {/* Kolom Kiri: Logo, Deskripsi, Sosial Media */}
          <div className="flex max-w-sm flex-col gap-5">
            <a href={withBasePath('/')} className="inline-flex items-center gap-3">
              <img
                src={withBasePath('/src/Islamic%20Centre%20Madani.png')}
                alt="Logo Yayasan Islamic Centre Madani"
                className="h-11 w-auto object-contain"
              />
              <div className="text-left">
                <p className="text-sm font-bold leading-tight text-[#134377]">
                  Islamic Centre Madani
                </p>
                <p className="text-xs font-medium text-[#0F5C33]">
                  مؤسسة المركز الإسلامي المدني
                </p>
              </div>
            </a>

            <p className="text-sm leading-relaxed text-slate-600">
              Yayasan yang bergerak di bidang sosial, dakwah, dan pendidikan Islam—berawal dari
              Yayasan Yatama Grobogan sejak 2006 menuju transformasi 2026.
            </p>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href === '/' ? withBasePath(item.href) : item.href}
                    aria-label={item.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#134377] transition-colors duration-200 hover:border-[#134377] hover:bg-[#134377] hover:text-white"
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Kolom Kanan: 3 Kolom Link */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-[#134377]">{section.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="transition-colors duration-200 hover:font-medium hover:text-[#134377]"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bagian Bawah: Copyright & Kebijakan */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} Yayasan Islamic Centre Madani. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#program" className="hover:text-[#134377]">
              Terms and Conditions
            </a>
            <a href="#program" className="hover:text-[#134377]">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}