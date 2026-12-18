export function SectionHeading({ title, subtitle, align = 'center' }) {
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl';
  const barClasses = align === 'center' ? 'mx-auto' : '';

  return (
    <div className={`mb-10 md:mb-12 ${alignmentClasses}`}>
      <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy">
        {title}
      </h2>
      <div className={`mt-3 h-1 w-12 rounded-full bg-navy/20 ${barClasses}`} aria-hidden="true" />
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg text-body leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}
