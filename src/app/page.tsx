import Link from "next/link";
import { site, practiceAreas, process } from "@/lib/site";
import {
  IconBriefcase,
  IconBuilding,
  IconFamily,
  IconContract,
  IconHandshake,
  IconShield,
  IconArrowRight,
} from "@/components/icons";

const icons = [IconBriefcase, IconBuilding, IconFamily, IconContract, IconHandshake, IconShield];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Δικηγορικό Γραφείο
            </span>
            <h1 className="font-display mt-6 max-w-2xl text-4xl leading-[1.1] tracking-tight sm:text-6xl">
              Νομική στρατηγική με σαφήνεια, όχι με νομικίστικα.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Η {site.lawyerName} και το δίκτυο συνεργαζόμενων νομικών
              συμβούλων στηρίζουν ιδιώτες και επιχειρήσεις σε εμπορικές,
              αστικές και οικογενειακές υποθέσεις — με σύγχρονη προσέγγιση
              και ουσιαστική επικοινωνία σε κάθε βήμα.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Κλείστε ραντεβού
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Δείτε τους τομείς μας
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6 border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            {[
              ["6", "τομείς δικαίου υπό συνεχή κάλυψη"],
              ["48ω", "συνήθης χρόνος πρώτης απάντησης"],
              ["1:1", "προσωπική επικοινωνία σε κάθε υπόθεση"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="font-display text-3xl tracking-tight text-accent">{num}</div>
                <div className="mt-1 text-sm text-muted">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice areas */}
      <section className="border-t border-line bg-accent-soft/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                Τομείς Δικαίου
              </span>
              <h2 className="font-display mt-3 text-3xl tracking-tight sm:text-4xl">
                Πού μπορούμε να σας στηρίξουμε
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Όλες οι υπηρεσίες
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Link
                  key={area.slug}
                  href="/services"
                  className="group flex flex-col gap-4 bg-background p-7 transition-colors hover:bg-accent-soft"
                >
                  <Icon className="h-9 w-9 text-accent" />
                  <div>
                    <h3 className="font-display text-lg tracking-tight">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{area.summary}</p>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent opacity-0 transition-opacity group-hover:opacity-100">
                    Μάθετε περισσότερα
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Πώς δουλεύουμε
          </span>
          <h2 className="font-display mt-3 max-w-xl text-3xl tracking-tight sm:text-4xl">
            Μια διαδικασία σχεδιασμένη γύρω από εσάς
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="border-t-2 border-foreground pt-5">
                <div className="font-display text-sm text-muted">{p.step}</div>
                <h3 className="font-display mt-3 text-lg tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team teaser */}
      <section className="border-t border-line bg-foreground text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="flex aspect-[4/5] max-w-sm items-center justify-center rounded-2xl border border-white/15 bg-white/5">
            <span className="font-display text-7xl tracking-tight text-white/25">ΕΚ</span>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
              Η Δικηγόρος &amp; το δίκτυο συνεργασιών
            </span>
            <h2 className="font-display mt-3 text-3xl tracking-tight sm:text-4xl">
              {site.lawyerName}
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-white/70">
              Κάθε υπόθεση αναλαμβάνεται προσωπικά από την {site.lawyerName},
              η οποία, όπου η φύση ή η πολυπλοκότητά της το απαιτεί,
              συνεργάζεται με επιλεγμένο δίκτυο δικηγόρων και εξειδικευμένων
              συμβούλων (συμβολαιογράφους, φοροτεχνικούς, μηχανικούς) —
              ώστε να έχετε πάντα τον κατάλληλο ειδικό δίπλα σας, χωρίς να
              χάνεται η προσωπική σχέση εμπιστοσύνης.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-white"
            >
              Γνωρίστε μας
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
              Έχετε ένα νομικό ζήτημα;
            </h2>
            <p className="mt-3 max-w-md text-muted">
              Κλείστε ένα πρώτο, σύντομο ραντεβού και θα σας πούμε ειλικρινά
              πού βρίσκεστε και ποια είναι τα επόμενα βήματα.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Επικοινωνήστε μαζί μας
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
