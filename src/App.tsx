import { Suspense, lazy, useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgressAndTop } from '@/components/layout/ScrollProgressAndTop';
import { ThemeProvider } from '@/hooks/useTheme';

const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const Experience = lazy(() => import('@/pages/Experience').then((m) => ({ default: m.Experience })));
const Skills = lazy(() => import('@/pages/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })));
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-[#0A0E14]"
      >
        Skip to content
      </a>
      <Navbar />
      <ScrollToTop />
      <main id="main" className="flex-1 pt-16">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <BrowserRouter>
          <ScrollProgressAndTop />
          <PageShell />
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
}
