import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface GallerySlide {
  title: string;
  caption: string;
  tone?: 'teal' | 'indigo' | 'mixed';
  src?: string;
}

const toneStyles: Record<NonNullable<GallerySlide['tone']>, { bg: string; chip: string }> = {
  teal: {
    bg: 'linear-gradient(135deg, rgb(var(--c-accent) / 0.22), rgb(var(--c-bg) / 0.9) 55%), rgb(var(--c-surface))',
    chip: 'rgb(var(--c-accent) / 0.9)',
  },
  indigo: {
    bg: 'linear-gradient(135deg, rgb(var(--c-secondary) / 0.28), rgb(var(--c-bg) / 0.9) 55%), rgb(var(--c-surface))',
    chip: 'rgb(var(--c-secondary) / 0.9)',
  },
  mixed: {
    bg: 'linear-gradient(135deg, rgb(var(--c-accent) / 0.18), rgb(var(--c-secondary) / 0.25) 60%), rgb(var(--c-surface))',
    chip: 'rgb(var(--c-accent) / 0.9)',
  },
};

function CoverArt({ slide }: { slide: GallerySlide }) {
  const tone = toneStyles[slide.tone ?? 'teal'];
  return (
    <div
      className="flex h-full w-full flex-col justify-between p-5"
      style={{ background: tone.bg }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-pattern bg-[size:18px_18px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="relative flex items-start justify-between">
        <span className="rounded border border-border bg-surface/70 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur">
          screenshot
        </span>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: tone.chip }} />
      </div>
      <div className="relative">
        <p className="font-mono text-base font-bold text-text md:text-lg">{slide.title}</p>
        <p className="mt-1 font-mono text-xs text-muted">{slide.caption}</p>
      </div>
    </div>
  );
}

interface ProjectCarouselProps {
  slides: GallerySlide[];
  projectTitle: string;
  className?: string;
}

export function ProjectCarousel({ slides, projectTitle, className = '' }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + slides.length) % slides.length);

  return (
    <div
      className={`group relative overflow-hidden rounded-t border-b border-border ${className}`}
      role="region"
      aria-label={`${projectTitle} image carousel`}
    >
      <div className="relative h-52 md:h-52 mb-2
      ">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={index}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            {slides[index].src ? (
              <img
                src={slides[index].src}
                alt={slides[index].caption}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            ) : (
              <CoverArt slide={slides[index]} />
            )}
          </motion.div>
        </AnimatePresence>

        {slides.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label={`Previous ${projectTitle} image`}
              className="focus-ring absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-bg/80 p-1.5 text-muted opacity-0 backdrop-blur transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={`Next ${projectTitle} image`}
              className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-bg/80 p-1.5 text-muted opacity-0 backdrop-blur transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${projectTitle} image ${i + 1}`}
              aria-current={i === index}
              className={`focus-ring h-1.5 rounded-full transition-all duration-200 ${
                i === index ? 'w-5 bg-accent' : 'w-1.5 bg-muted/50 hover:bg-muted'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
