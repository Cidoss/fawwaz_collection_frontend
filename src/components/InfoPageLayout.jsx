import { Link } from 'react-router-dom';

export default function InfoPageLayout({
  eyebrow = 'FAWWAZ COLLECTION',
  title,
  subtitle,
  cards = [],
  primaryCta,
  secondaryLinks = [],
  children,
}) {
  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-6">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary mb-2">
          {eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] text-text-primary">{title}</h1>
        {subtitle && (
          <p className="text-sm text-text-secondary mt-2 max-w-2xl">{subtitle}</p>
        )}
      </div>

      {children}

      {cards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((card) => (
            <div
              key={card.heading}
              className="rounded-3xl bg-bg-surface border border-border-subtle/70 p-6 space-y-1.5"
            >
              <h2 className="font-display text-xl text-text-primary">{card.heading}</h2>
              <p className="text-xs text-text-secondary leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      )}

      {(primaryCta || secondaryLinks.length > 0) && (
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {primaryCta && (
            <Link
              to={primaryCta.to}
              className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
            >
              {primaryCta.label}
            </Link>
          )}
          {secondaryLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="h-11 px-5 rounded-full bg-bg-surface hover:bg-border-subtle/70 text-brand-primary text-xs font-medium inline-flex items-center transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}