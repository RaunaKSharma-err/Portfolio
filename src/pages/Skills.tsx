import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Accessibility, Database, Shield, Zap } from 'lucide-react';
import { SEO } from '@/components/layout/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import {
  skillCategories,
  skills,
  currentlyWorkingWith,
  workPrinciples,
  type SkillCategory,
} from '@/data/skills';

const principleIcons = [Zap, Accessibility, Shield, Database];

export function Skills() {
  const [filter, setFilter] = useState<SkillCategory | 'All'>('All');
  const reduce = useReducedMotion();

  const visible = filter === 'All' ? skills : skills.filter((s) => s.category === filter);

  return (
    <>
      <SEO
        title="Skills"
        description="Technologies Raunak Sharma works with: TypeScript, React, React Native, Node.js, Python, RAG pipelines and more."
        path="/skills"
      />

      <section className="container-site py-16 md:py-20">
        <SectionHeading
          index="01"
          title="Skills"
          subtitle="Grouped by discipline. No percentage bars — just the real toolkit."
        />

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {(['All', ...skillCategories] as const).map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`focus-ring rounded-full border px-4 py-1.5 font-mono text-sm transition-all duration-200 ${
                filter === cat
                  ? 'border-accent/50 bg-accent-soft text-accent'
                  : 'border-border text-muted hover:border-accent/40 hover:text-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill grid */}
        {filter === 'All' ? (
          <div className="space-y-10">
            {skillCategories.map((cat, ci) => (
              <Reveal key={cat} delay={ci * 0.05}>
                <div>
                  <h3 className="mb-4 flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-muted">
                    {cat}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {skills
                      .filter((s) => s.category === cat)
                      .map((s) => (
                        <span
                          key={s.name}
                          title={s.category}
                          className="focus-ring inline-flex cursor-default items-center rounded border border-border bg-surface px-3 py-1.5 font-mono text-xs text-text transition-all duration-200 hover:border-accent/50 hover:bg-accent-soft hover:text-accent"
                          tabIndex={0}
                        >
                          {s.name}
                        </span>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <AnimatePresence mode="popLayout">
              {visible.map((s, i) => (
                <motion.span
                  key={s.name}
                  layout
                  initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2, delay: i * 0.02 }}
                  title={s.category}
                  className="inline-flex cursor-default items-center rounded border border-border bg-surface px-3.5 py-2 font-mono text-sm text-text hover:border-accent/50 hover:bg-accent-soft hover:text-accent"
                >
                  {s.name}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Currently working with */}
        <Reveal>
          <Card className="mt-14 border-accent/30 bg-accent-soft/30 p-6">
            <h3 className="font-mono text-sm uppercase tracking-wider text-accent">
              Currently working with
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {currentlyWorkingWith.map((t) => (
                <Badge key={t} variant="accent" className="text-sm">
                  {t}
                </Badge>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* How I work */}
        <div className="mt-20">
          <SectionHeading index="02" title="How I Work" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workPrinciples.map((p, i) => {
              const Icon = principleIcons[i % principleIcons.length];
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <Card className="h-full p-5 glow-hover">
                    <div className="rounded border border-accent/30 bg-accent-soft p-2.5 text-accent w-fit">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-4 font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted">{p.description}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
