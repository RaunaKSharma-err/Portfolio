import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Briefcase, ChevronDown, Download, MapPin, Users } from 'lucide-react';
import { SEO } from '@/components/layout/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { Badge, Tag } from '@/components/ui/Badge';

import { Card } from '@/components/ui/Card';
import { experiences, leadership } from '@/data/experience';
import { profile } from '@/data/profile';

function TimelineCard({ id, role, company, location, startDate, endDate, current, description, bullets, tech }: (typeof experiences)[number]) {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  return (
    <Card className="p-6 glow-hover">
      <button
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        aria-controls={`exp-${id}`}
        className="focus-ring w-full rounded text-left"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">
              {role} <span className="text-accent">@ {company}</span>
            </h3>
            <p className="mt-1 font-mono text-xs text-muted">
              {startDate} — {endDate}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {current && <Badge variant="success">Current</Badge>}
            <ChevronDown
              size={18}
              className={`text-muted transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={13} /> {location}
        </p>
        <p className="mt-2 text-sm text-muted">{description}</p>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`exp-${id}`}
            initial={reduce ? { height: 'auto' } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { height: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
              {bullets.map((b, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>
                    {b.text}
                    {b.highlight && <span className="font-medium text-accent">{b.highlight}</span>}
                  </span>
                </li>
              ))}
            </ul>            <div className="mt-5 flex flex-wrap gap-2">
              {tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export function Experience() {
  return (
    <>
      <SEO
        title="Experience"
        description="Professional experience of Raunak Sharma: fullstack development, IT leadership and community work."
        path="/experience"
      />

      <section className="container-site py-16 md:py-20">
        <SectionHeading
          index="01"
          title="Experience"
          subtitle="Roles across startups, enterprises and nonprofits — newest first. Click a card to expand achievements."
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px"
          />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.08}>
                <div
                  className={`relative pl-12 md:w-[calc(50%-2rem)] md:pl-0 ${
                    i % 2 === 0
                      ? 'md:mr-auto md:pr-0'
                      : 'md:ml-auto'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 h-3 w-3 rounded-full border-2 border-accent bg-bg left-2.5 md:left-auto ${
                      i % 2 === 0 ? 'md:-right-[2.13rem]' : 'md:-left-[2.13rem]'
                    }`}
                  />
                  <TimelineCard {...exp} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <Reveal>
          <Card className="mt-14 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded border border-secondary/40 bg-secondary-soft p-3 text-secondary">
                <Users size={22} />
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  {leadership.title}
                </h3>
                <p className="mt-2 max-w-3xl text-muted leading-relaxed">{leadership.body}</p>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* CTA strip */}
        <Reveal>
          <div className="mt-16 rounded border border-accent/25 bg-accent-soft/40 p-8 text-center md:p-12">
            <Briefcase size={28} className="mx-auto text-accent" />
            <h2 className="mt-4 text-2xl font-bold md:text-3xl">Want to work together?</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              I'm currently open to fullstack, mobile and AI engineering opportunities.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <LinkButton to="/contact" variant="primary">
                Get in touch
              </LinkButton>
              <a
                href={profile.cvUrl}
                download
                className="focus-ring inline-flex items-center gap-2 rounded border border-accent/40 px-5 py-2.5 text-sm font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-soft"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
