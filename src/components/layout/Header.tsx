import { Link } from 'react-router-dom';
import { YEAR } from '../../config/year';

type Props = {
  showBack?: boolean;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
};

export function Header({
  showBack = false,
  eyebrow = `Cozy adventure · ${YEAR}`,
  title = 'Little Steps 365',
  subtitle,
}: Props) {
  return (
    <header className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {showBack ? (
          <Link
            to="/"
            className="mb-2 inline-flex text-sm font-semibold text-[var(--ink-soft)] transition hover:text-[var(--ink)]"
          >
            ← Back to levels
          </Link>
        ) : null}
        <p className="mb-1 text-sm font-semibold tracking-wide text-[var(--ink-soft)]">{eyebrow}</p>
        <h1 className="text-3xl text-[var(--ink)] sm:text-4xl md:text-5xl">{title}</h1>
        {subtitle ? (
          <p className="mt-2 max-w-xl text-base text-[var(--ink-soft)] sm:text-lg">{subtitle}</p>
        ) : null}
      </div>
      <div className="inline-flex w-fit items-center rounded-full bg-white/70 px-4 py-2 text-sm font-bold text-[var(--ink)] shadow-[var(--shadow)]">
        Year {YEAR}
      </div>
    </header>
  );
}
