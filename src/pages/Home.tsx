import { Link } from 'react-router-dom';
import { Download, ExternalLink, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { SEO } from '@/components/layout/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { Button, LinkButton } from '@/components/ui/Button';
import { Badge, Tag } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { useCountUp, useTypewriter } from '@/hooks/useTypewriter';
import { profile } from '@/data/profile';
import { projects, awards } from '@/data/projects';

function StatItem({ value, prefix, suffix, label }: { value: number; prefix?: string; suffix: string; label: string }) {
  const { ref, value: v, decimals } = useCountUp(value);
  const formatted = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString();
  return (
    <div className="text-center">
      <p className="font-mono text-2xl font-bold text-accent md:text-3xl">
        <span ref={ref}>
          {prefix}
          {formatted}
          {suffix}
        </span>
      </p>
      <p className="mt-1 text-xs text-muted md:text-sm">{label}</p>
    </div>
  );
}

function CodeWindow() {
  return (
    <div className="w-full overflow-hidden rounded border border-border bg-surface text-left shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-error/80" />
        <span className="h-3 w-3 rounded-full bg-warning/80" />
        <span className="h-3 w-3 rounded-full bg-success/80" />
        <span className="ml-3 font-mono text-xs text-muted">raunak.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
        <code>
          <span className="text-secondary">const</span>{' '}
          <span className="text-text">raunak</span>{' '}
          <span className="text-muted">=</span>{' '}
          <span className="text-accent">{'{'}</span>
          {'\n'}  <span className="text-muted">role:</span>{' '}
          <span className="text-accent">"Fullstack Developer"</span>
          <span className="text-muted">,</span>
          {'\n'}  <span className="text-muted">location:</span>{' '}
          <span className="text-accent">"Birgunj, Nepal"</span>
          <span className="text-muted">,</span>
          {'\n'}  <span className="text-muted">stack:</span> [{' '}
          <span className="text-accent">"Next.js"</span>
          <span className="text-muted">,</span>{' '}
          <span className="text-accent">"React Native"</span>
          <span className="text-muted">,</span>{' '}
          <span className="text-accent">"Node.js"</span>
          <span className="text-muted">,</span>{' '}
          <span className="text-accent">"Python"</span> ]
          <span className="text-muted">,</span>
          {'\n'}  <span className="text-muted">openToWork:</span>{' '}
          <span className="text-secondary">true</span>
          <span className="text-muted">,</span>
          {'\n'}
          <span className="text-accent">{'}'}</span>
          <span className="text-muted">;</span>
        </code>
      </pre>
    </div>
  );
}

export function Home() {
  const typed = useTypewriter(profile.roles);

  const featured = projects.slice(0, 3);

  return (
    <>
      <SEO
        title="Fullstack Developer"
        description={`${profile.name} — ${profile.pitch}`}
        path="/"
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        />
        <div className="container-site flex flex-col items-center gap-12 py-20 text-center md:py-28 lg:flex-row lg:text-left">
          <div className="flex-1">
            <Reveal>
              <p className="font-mono text-accent">{profile.greeting}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
                {profile.name}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 h-8 font-mono text-xl text-accent md:text-2xl" aria-live="polite">
                {typed}
                <span className="animate-blink">|</span>
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted lg:mx-0">{profile.pitch}</p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <LinkButton to="/projects" variant="primary">
                  View Projects
                </LinkButton>
                <a
                  href={profile.cvUrl}
                  download
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded border border-border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Download size={16} />
                  Download CV
                </a>
                <LinkButton to="/contact" variant="ghost">
                  Contact Me
                </LinkButton>
              </div>
            </Reveal>
            <Reveal delay={0.5}>
              <div className="mt-8 flex items-center justify-center gap-2 font-mono text-sm text-muted lg:justify-start">
                <MapPin size={15} className="text-accent" />
                {profile.location}
                <span className="mx-1">·</span>
                <Badge variant="success">{profile.availability}</Badge>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.3} className="w-full max-w-md flex-1">
            <TiltCard>
              <CodeWindow />
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-border bg-surface/50">
        <div className="container-site grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <StatItem {...s} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About + Education */}
      <section className="container-site py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading index="01" title="About" />
            {profile.about.map((p, i) => (
              <p key={i} className="mb-4 text-muted leading-relaxed">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.15}>
            <SectionHeading index="02" title="Education" />
            <Card className="p-6 glow-hover">
              <div className="flex items-start gap-4">
                <div className="rounded border border-accent/30 bg-accent-soft p-3 text-accent">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">{profile.education.degree}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {profile.education.institution} · {profile.education.faculty}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {profile.education.location} · {profile.education.status} · Graduating{' '}
                    {profile.education.graduationYear}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile.education.coursework.map((c) => (
                      <Tag key={c}>{c}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-t border-border bg-surface/30 py-20">
        <div className="container-site">
          <SectionHeading index="03" title="Featured Projects" />
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <Card className="flex h-full flex-col p-6 glow-hover">
                    <div className="flex items-center justify-between">
                      <Badge variant="accent">{p.category}</Badge>
                      <Sparkles size={16} className="text-accent" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.slice(0, 3).map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                    <Link
                      to="/projects"
                      className="focus-ring mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-accent hover:underline"
                    >
                      View details <ExternalLink size={14} />
                    </Link>
                  </Card>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <LinkButton to="/projects" variant="outline">
              View all projects
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="container-site py-20">
        <SectionHeading index="04" title="Recognition" />
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a.title + a.year} delay={i * 0.08}>
              <Card className="flex items-center justify-between p-5 glow-hover">
                <div>
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted">{a.detail}</p>
                </div>
                <span className="font-mono text-sm text-accent">{a.year}</span>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="ghost" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top
          </Button>
        </div>
      </section>
    </>
  );
}
