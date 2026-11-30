import Link from "next/link";
import { buildBreadcrumbSchema, type Crumb } from "@/lib/schema";
import JsonLd from "./JsonLd";

/** Migas visibles + BreadcrumbList. El último elemento es la página actual. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ruta" className="v-legacy-crumbs">
      <ol className="v-wrap v-crumbs" style={{ margin: "0 auto", alignItems: "center" }}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.name}-${i}`}>
              {last || !c.href ? (
                <span style={{ color: "var(--v-fg-soft)" }} aria-current={last ? "page" : undefined}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className="inline-flex min-h-10 items-center hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={buildBreadcrumbSchema(items)} />
    </nav>
  );
}
