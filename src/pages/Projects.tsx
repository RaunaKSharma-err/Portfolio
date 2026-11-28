import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, Github, X } from 'lucide-react';
import { SEO } from '@/components/layout/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { Card } from '@/components/ui/Card';
import { Badge, Tag } from '@/components/ui/Badge';
import { ProjectCarousel } from '@/components/ui/ProjectCarousel';
import { projects, awards, type Project, type ProjectCategory } from '@/data/projects';

const filters: Array<'All' | ProjectCategory> = ['All', 'Web', 'Mobile', 'AI'];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.97 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded border border-border bg-surface p-6 md:p-8"
      >
        <ProjectCarousel slides={project.gallery} projectTitle={project.title} className="-mx-6 -mt-6 mb-6 md:-mx-8 md:-mt-8" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge variant="accent">{project.category}</Badge>
            <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
            <p className="mt-1 font-mono text-sm text-muted">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="focus-ring rounded p-2 text-muted hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mt-5 leading-relaxed text-muted">{project.description}</p>

        <h4 className="mt-6 font-mono text-sm uppercase tracking-wider text-accent">Highlights</h4>
        <ul className="mt-3 space-y-2">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>

        <h4 className="mt-6 font-mono text-sm uppercase tracking-wider text-accent">Tech Stack</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-8 flex gap-3">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded bg-accent px-5 py-2.5 text-sm font-semibold text-[#0A0E14] transition-all duration-200 hover:brightness-110"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded border border-border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:border-accent hover:text-accent"
          >
            <Github size={16} /> GitHub
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const reduce = useReducedMotion();

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <SEO
        title="Projects"
        description="Selected projects by Raunak Sharma: offline AI infrastructure, safety platforms, monitoring dashboards and production web apps."
        path="/projects"
      />

      <section className="container-site py-16 md:py-20">
        <SectionHeading
          index="01"
          title="Projects"
          subtitle="Production systems, hackathon winners and experiments that shipped."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`focus-ring rounded-full border px-4 py-1.5 font-mono text-sm transition-all duration-200 ${
                filter === f
                  ? 'border-accent/50 bg-accent-soft text-accent'
                  : 'border-border text-muted hover:border-accent/40 hover:text-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <TiltCard className="h-full">
                  <Card
                    className="flex h-full cursor-pointer flex-col p-6 glow-hover"
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${p.title} details`}
                    onClick={() => setSelected(p)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(p);
                      }
                    }}
                  >
                    <ProjectCarousel slides={p.gallery} projectTitle={p.title} />
                    <div className="flex items-center justify-between pt-4">
                      <Badge variant="accent">{p.category}</Badge>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                    <p className="font-mono text-xs text-muted">{p.subtitle}</p>
                    <p className="mt-3 flex-1 text-sm text-muted">{p.description}</p>
                    {p.metrics && (
                      <div className="mt-4 flex gap-5 border-t border-border pt-4">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-mono text-base font-bold text-accent">{m.value}</p>
                            <p className="text-xs text-muted">{m.label}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.slice(0, 4).map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                    <div className="mt-5 flex gap-2 border-t border-border pt-4">
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} live demo`}
                        onClick={(e) => e.stopPropagation()}
                        className="focus-ring rounded p-2 text-muted transition-colors hover:text-accent"
                      >
                        <ExternalLink size={17} />
                      </a>
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} GitHub repository`}
                        onClick={(e) => e.stopPropagation()}
                        className="focus-ring rounded p-2 text-muted transition-colors hover:text-accent"
                      >
                        <Github size={17} />
                      </a>
                      <span className="ml-auto self-center font-mono text-xs text-muted">
                        Click for details →
                      </span>
                    </div>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Awards */}
        <div className="mt-24">
          <SectionHeading index="02" title="Awards & Recognition" />
          <div className="grid gap-4 md:grid-cols-2">
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <Card className="flex items-start gap-4 p-5 glow-hover">
                  <div className="rounded border border-accent/30 bg-accent-soft p-2.5 text-accent">
                    <Award size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="mt-1 text-sm text-muted">{a.detail}</p>
                  </div>
                  <span className="font-mono text-sm text-accent">{a.year}</span>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
