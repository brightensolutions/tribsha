import Link from "next/link";
import { shell } from "./Section";

type Crumb = { label: string; href?: string };

/**
 * Minimal top-left breadcrumb that replaces the old page header band.
 * The page title stays in the page as a hidden <h1> for search engines and screen readers.
 */
export default function PageHero({ title, sub, crumb, parent }: { title: string; sub?: string; image?: string; kicker?: string; crumb: string; parent?: Crumb }) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...(parent ? [parent] : []), { label: crumb }];
  return (
    <div className={`${shell} pt-6 md:pt-8`}>
      <h1 className="sr-only">{title}</h1>
      {sub && <p className="sr-only">{sub}</p>}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {trail.map((c, k) => {
            const last = k === trail.length - 1;
            return (
              <li key={c.label} className="flex items-center gap-2">
                {c.href && !last ? (
                  <Link href={c.href} className="text-ink/45 transition hover:text-p">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-pd">{c.label}</span>
                )}
                {!last && <span aria-hidden className="text-gold">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
