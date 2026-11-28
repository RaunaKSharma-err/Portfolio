import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useScrolled } from '@/hooks/useTypewriter';
import { profile } from '@/data/profile';

const links = [
  { to: '/', label: 'Home' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const reduce = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `focus-ring rounded px-1 py-1 font-mono text-sm transition-colors ${
      isActive ? 'text-accent' : 'text-muted hover:text-text'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-border bg-bg/80 backdrop-blur-md'
          : 'border-transparent bg-bg/40 backdrop-blur-sm'
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="focus-ring rounded font-mono text-lg font-bold" aria-label="Home">
          RS<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.cvUrl}
            download
            className="focus-ring hidden items-center gap-2 rounded border border-accent/40 px-3.5 py-2 text-sm font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-soft md:inline-flex"
          >
            <Download size={15} />
            Download CV
          </a>
          <button
            className="focus-ring rounded p-2 text-muted hover:text-text md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            {/* Dimmed backdrop over the page content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-16 z-30 bg-black/50 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: '100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-0 top-16 z-40 border-t border-border bg-bg/95 shadow-2xl backdrop-blur-md md:hidden"
            >
              <div className="container-site flex flex-col gap-1 py-6 pb-10">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.25 }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `block rounded px-3 py-3 font-mono text-base ${
                        isActive ? 'bg-surface-2 text-accent' : 'text-muted hover:bg-surface-2 hover:text-text'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <a
                href={profile.cvUrl}
                download
                className="mt-4 inline-flex items-center justify-center gap-2 rounded border border-accent/40 px-4 py-3 font-medium text-accent"
              >
                <Download size={16} />
                Download CV
              </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
