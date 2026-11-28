import { Link } from 'react-router-dom';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-site flex flex-col items-center gap-6 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-mono text-sm text-muted">
            Building fast, accessible software from Birgunj, Nepal.
          </p>
          <p className="mt-1 text-sm text-muted">© 2026 Raunak Sharma</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-4" aria-label="Footer">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="focus-ring rounded text-sm text-muted transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="focus-ring rounded p-2 text-muted transition-colors hover:text-accent"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="focus-ring rounded p-2 text-muted transition-colors hover:text-accent"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className="focus-ring rounded p-2 text-muted transition-colors hover:text-accent"
          >
            <Mail size={18} />
          </a>
          <a
            href={profile.cvUrl}
            download
            aria-label="Download CV"
            className="focus-ring inline-flex items-center gap-1.5 rounded px-2 py-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <Download size={16} />
            CV
          </a>
        </div>
      </div>
    </footer>
  );
}
