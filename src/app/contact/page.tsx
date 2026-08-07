import type { Metadata } from "next";
import { site } from "@/lib/site";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Επικοινωνία | ${site.name}`,
  description: "Επικοινωνήστε με το EK Legal για να κλείσετε ραντεβού.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Επικοινωνία
          </span>
          <h1 className="font-display mt-4 max-w-2xl text-4xl tracking-tight sm:text-5xl">
            Ας μιλήσουμε για την υπόθεσή σας.
          </h1>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-xl tracking-tight">Στοιχεία επικοινωνίας</h2>
            <dl className="mt-6 space-y-6 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Διεύθυνση
                </dt>
                <dd className="mt-1.5">
                  {site.addressLine1}
                  <br />
                  {site.addressLine2}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Τηλέφωνο
                </dt>
                <dd className="mt-1.5">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Email
                </dt>
                <dd className="mt-1.5">
                  <a href={`mailto:${site.email}`} className="hover:text-accent">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Ώρες λειτουργίας
                </dt>
                <dd className="mt-1.5 space-y-1">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6">
                      <span className="text-muted">{h.days}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex aspect-video items-center justify-center rounded-2xl border border-line bg-accent-soft text-sm text-muted">
              Χάρτης &amp; τοποθεσία γραφείου
            </div>
          </div>

          <div className="rounded-2xl border border-line p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
