export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl';
  const titleColor = theme === 'dark' ? 'text-ivory-50' : 'text-forest-950';
  const descColor = theme === 'dark' ? 'text-ivory-200/85' : 'text-charcoal-600';

  return (
    <div className={alignClass}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl sm:text-4xl font-semibold leading-tight ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
