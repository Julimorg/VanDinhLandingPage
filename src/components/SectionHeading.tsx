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
        <span className="bg-brand-100 text-brand-600 mb-3 inline-block rounded-full px-4 py-1 text-xs font-bold tracking-widest uppercase">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl leading-tight font-bold md:text-5xl ${light ? 'text-white' : 'text-ink'}`}
      >
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-white/80' : 'text-ink/70'}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
