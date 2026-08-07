import type { Metadata } from "next";
import Link from "next/link";
import { site, practiceAreas } from "@/lib/site";
import {
  IconBriefcase,
  IconBuilding,
  IconFamily,
  IconContract,
  IconHandshake,
  IconShield,
  IconArrowRight,
} from "@/components/icons";

export const metadata: Metadata = {
  title: `Υπηρεσίες | ${site.name}`,
  description: "Οι τομείς δικαίου που καλύπτει το EK Legal.",
};

const icons = [IconBriefcase, IconBuilding, IconFamily, IconContract, IconHandshake, IconShield];

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Υπηρεσίες
          </span>
          <h1 className="font-display mt-4 max-w-2xl text-4xl tracking-tight sm:text-5xl">
            Έξι τομείς δικαίου, μία σταθερή προσέγγιση.
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">
            Κάθε υπόθεση ξεκινά με μια ειλικρινή αξιολόγηση. Παρακάτω θα
            βρείτε τους τομείς στους οποίους το {site.name} και το δίκτυο
            συνεργατών του παρέχουν τακτική υποστήριξη.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl divide-y divide-line px-4 sm:px-6">
          {practiceAreas.map((area, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={area.slug}
                id={area.slug}
                className="grid gap-6 py-14 sm:grid-cols-[auto_1fr] sm:gap-10"
              >
                <Icon className="h-12 w-12 text-accent" />
                <div>
                  <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
                    {area.title}
                  </h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{area.summary}</p>
                  <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {area.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-foreground text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
              Δεν βρίσκετε τον τομέα που σας αφορά;
            </h2>
            <p className="mt-2 max-w-md text-white/60">
              Μιλήστε μας για το ζήτημά σας — αν χρειαστεί, θα το
              κατευθύνουμε στον κατάλληλο συνεργάτη του δικτύου μας.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            Επικοινωνήστε μαζί μας
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
