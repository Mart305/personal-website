import React, { useEffect, useState } from 'react';
import { links } from '../data';

const navItems = [
  { href: '#about', label: 'about' },
  { href: '#experience', label: 'experience' },
  { href: '#projects', label: 'projects' },
  { href: '#education', label: 'education' },
  { href: '#contact', label: 'contact' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      {/*
        The fullscreen menu must NOT live inside the header: backdrop-filter on
        the header makes it the containing block for fixed descendants, which
        squashes the overlay into the 64px bar.
      */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-ink/[0.98] flex flex-col items-center justify-center gap-8 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(52, 211, 153, 0.08), transparent)',
          }}
          aria-hidden="true"
        />
        {navItems.map((item, i) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="relative font-mono text-2xl text-gray-200 hover:text-accent transition-colors"
          >
            <span className="text-accent/60 text-base mr-3">0{i + 1}</span>
            {item.label}
          </a>
        ))}
        <a
          href={links.resume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="relative mt-2 font-mono text-xl px-6 py-2.5 rounded-lg border border-accent/40 text-accent"
        >
          resume
        </a>
      </div>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled && !menuOpen ? 'bg-ink/85 backdrop-blur-md border-b border-edge' : 'bg-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <nav className="max-w-site mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="font-mono text-sm text-white hover:text-accent transition-colors">
            <span className="text-accent">~</span>/martin-rivera
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-sm text-mist hover:text-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm px-4 py-1.5 rounded-md border border-accent/40 text-accent hover:bg-accent-dim transition-colors"
            >
              resume
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className={`w-6 h-0.5 bg-white transition-transform duration-300 ${
                menuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`w-6 h-0.5 bg-white transition-transform duration-300 ${
                menuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
