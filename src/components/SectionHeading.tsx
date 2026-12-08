import Reveal from './Reveal';

interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  light,
}: Props) {
  return (
    <Reveal
      className={`mb-10 max-w-2xl md:mb-14 ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase ${light ? 'text-white/70' : 'text-ink/50'}`}
        >
          <span className={`h-px w-8 ${light ? 'bg-white/50' : 'bg-ink/40'}`} /> {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl leading-tight font-black tracking-tight md:text-5xl ${light ? 'text-white' : 'text-ink'}`}
      >
        {title}{' '}
        {highlight && <span className={light ? 'text-white/50' : 'text-ink/40'}>{highlight}</span>}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-white/70' : 'text-ink/60'}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
