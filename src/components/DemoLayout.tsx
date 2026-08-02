import React, { Suspense, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Fallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <p className="font-mono text-sm text-mist">
      <span className="text-accent">~</span> loading demo…
    </p>
  </div>
);

const DemoLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${title} | Martin Rivera`;
    return () => {
      document.title = 'Martin Rivera | Software Engineer';
    };
  }, [pathname, title]);

  return (
    <div className="min-h-screen bg-ink">
      <header className="sticky top-0 z-50 bg-ink/85 backdrop-blur-md border-b border-edge">
        <div className="max-w-site mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="font-mono text-sm text-mist hover:text-accent transition-colors"
          >
            ← back home
          </Link>
          <span className="font-mono text-sm text-white">
            <span className="text-accent">~</span>/demos/{title.toLowerCase().replace(/\s+/g, '-')}
          </span>
        </div>
      </header>
      <main>
        <Suspense fallback={<Fallback />}>{children}</Suspense>
      </main>
    </div>
  );
};

export default DemoLayout;
