import Link from "next/link";
import Image from "next/image";
import { site, practiceAreas } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-foreground text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/logo.png"
              alt="EK Legal"
              width={72}
              height={40}
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {site.tagline}
            </p>
          </div>

          <div className="text-sm">
            <div className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Πλοήγηση
            </div>
            <ul className="mt-4 space-y-2.5 text-white/70">
              <li><Link href="/about" className="hover:text-white">Η Δικηγόρος &amp; Ομάδα</Link></li>
              <li><Link href="/services" className="hover:text-white">Υπηρεσίες</Link></li>
              <li><Link href="/contact" className="hover:text-white">Επικοινωνία</Link></li>
            </ul>
          </div>

          <div className="text-sm">
            <div className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Τομείς Δικαίου
            </div>
            <ul className="mt-4 space-y-2.5 text-white/70">
              {practiceAreas.slice(0, 4).map((area) => (
                <li key={area.slug}>
                  <Link href="/services" className="hover:text-white">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm">
            <div className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Επικοινωνία
            </div>
            <ul className="mt-4 space-y-2.5 text-white/70">
              <li>{site.addressLine1}, {site.addressLine2}</li>
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Με επιφύλαξη παντός δικαιώματος.</p>
          <p>Το περιεχόμενο του ιστότοπου έχει ενημερωτικό χαρακτήρα και δεν αποτελεί νομική συμβουλή.</p>
        </div>
      </div>
    </footer>
  );
}
