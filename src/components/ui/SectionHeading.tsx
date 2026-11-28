interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeading({ index, title, subtitle, center }: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      <p className="mb-2 font-mono text-sm text-accent">
        {index} / {title.toLowerCase().replace(/\s+/g, '-')}
      </p>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-muted ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </div>
  );
}
