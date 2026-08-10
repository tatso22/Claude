import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { IconArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: `Η Δικηγόρος & Ομάδα | ${site.name}`,
  description: `Γνωρίστε την ${site.lawyerName} και το δίκτυο συνεργαζόμενων δικηγόρων και συμβούλων του EK Legal.`,
};

const values = [
  {
    title: "Σαφήνεια",
    text: "Εξηγούμε τα νομικά ζητήματα σε γλώσσα που καταλαβαίνετε, χωρίς περιττή ορολογία.",
  },
  {
    title: "Προσβασιμότητα",
    text: "Άμεση επικοινωνία με τον χειριστή της υπόθεσής σας, όχι με ενδιάμεσους.",
  },
  {
    title: "Ειλικρίνεια",
    text: "Ρεαλιστική αξιολόγηση των πιθανοτήτων σας πριν αναλάβουμε οποιαδήποτε ενέργεια.",
  },
  {
    title: "Δίκτυο ειδικών",
    text: "Πρόσβαση σε συνεργάτες κάθε ειδικότητας, όταν η υπόθεσή σας το απαιτεί.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Η Δικηγόρος &amp; Ομάδα
          </span>
          <h1 className="font-display mt-4 max-w-2xl text-4xl tracking-tight sm:text-5xl">
            Ένα γραφείο χτισμένο γύρω από τον πελάτη — και ένα δίκτυο ειδικών πίσω του.
          </h1>
        </div>
      </section>

      {/* Founder */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-2xl border border-line bg-accent-soft">
            <span className="font-display text-8xl tracking-tight text-accent/30">ΕΚ</span>
          </div>

          <div>
            <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
              {site.lawyerName}
            </h2>
            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-accent">
              {site.lawyerTitle}
            </p>

            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                Η {site.lawyerName} είναι Δικηγόρος Αθηνών και μέλος του Δικηγορικού Συλλόγου
                Αθηνών από το {site.barSince}. Διαθέτει εμπειρία στη δικαστηριακή και
                εξωδικαστική επίλυση διαφορών, καθώς και στη νομική συμβουλευτική σε ιδιώτες
                και επιχειρήσεις.
              </p>
              <p>
                Οι τομείς ενασχόλησής της περιλαμβάνουν το Εταιρικό και Εμπορικό Δίκαιο
                (σύσταση και μετασχηματισμός εταιριών, εμπορικές συμβάσεις), το Πτωχευτικό
                Δίκαιο, το Δίκαιο Ακινήτων και το Κτηματολόγιο (μεταβιβάσεις, ζητήματα
                οροφοκτησίας, Golden Visa), καθώς και υποθέσεις Κληρονομικού και Τραπεζικού
                Δικαίου. Ασχολείται επίσης με ζητήματα Προστασίας Καταναλωτή, Ιδιωτικής
                Ασφάλισης και Δικαίου Τηλεπικοινωνιών.
              </p>
            </div>

            <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Μητρώο
                </dt>
                <dd className="mt-1 text-sm">
                  Δικηγορικός Σύλλογος Αθηνών — μέλος από το {site.barSince}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Γλώσσες
                </dt>
                <dd className="mt-1 text-sm">{site.languages.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Education & publications */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl tracking-tight">Σπουδές</h2>
            <ul className="mt-6 space-y-5 border-t border-line pt-6">
              {site.education.map((e) => (
                <li key={e.degree}>
                  <div className="text-sm font-medium">{e.degree}</div>
                  <div className="mt-1 text-sm text-muted">{e.school}</div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl tracking-tight">Συγγραφικό έργο</h2>
            <div className="mt-6 border-t border-line pt-6">
              <div className="text-sm font-medium">
                «{site.publication.title}»
              </div>
              <div className="mt-1 text-sm text-muted">
                Επιμέλεια: {site.publication.editor}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {site.publication.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Network */}
      <section className="border-b border-line bg-accent-soft/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Το δίκτυο συνεργασιών
            </span>
            <h2 className="font-display mt-3 text-3xl tracking-tight sm:text-4xl">
              Δεν είστε ποτέ μόνοι μπροστά σε ένα πολύπλοκο ζήτημα
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Το {site.name} λειτουργεί με προσωπική, άμεση σχέση εμπιστοσύνης
              ανάμεσα στην {site.lawyerName} και τον πελάτη. Παράλληλα,
              για υποθέσεις που απαιτούν πρόσθετη εξειδίκευση ή όγκο
              εργασίας, το γραφείο συνεργάζεται με ένα επιλεγμένο δίκτυο
              δικηγόρων ανά ειδικότητα, καθώς και συμβολαιογράφων,
              φοροτεχνικών και μηχανικών — έτσι ώστε κάθε πτυχή της
              υπόθεσής σας να αντιμετωπίζεται από τον κατάλληλο ειδικό, με
              έναν και μοναδικό συντονιστή απέναντί σας.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="bg-background p-6">
                <h3 className="font-display text-base tracking-tight">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
              Θέλετε να μιλήσουμε για την υπόθεσή σας;
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Κλείστε ραντεβού
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
