import { Link } from 'react-router-dom';
import { SEO } from '@/components/layout/SEO';
import { LinkButton } from '@/components/ui/Button';

export function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="This page does not exist." path="/404" />
      <div className="container-site flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-7xl font-bold text-accent md:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold md:text-3xl">Page not found</h1>
        <p className="mt-3 max-w-sm font-mono text-sm text-muted">
          <span className="text-error">Error:</span> The route you requested returned no results.
          Try navigating from the home page.
        </p>
        <div className="mt-8 flex gap-3">
          <LinkButton to="/" variant="primary">
            Back to Home
          </LinkButton>
          <LinkButton to="/projects" variant="outline">
            View Projects
          </LinkButton>
        </div>
        <Link to="/contact" className="focus-ring mt-6 rounded font-mono text-sm text-muted hover:text-accent">
          or contact me directly →
        </Link>
      </div>
    </>
  );
}
