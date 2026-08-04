export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl tracking-wide">Our story</h1>
      <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-[var(--foreground)]/80">
        <p>
          Terrace Classics started as a personal collection of shirts
          picked up from car boot sales, old kit bags, and secondhand
          shops across Europe. What began as a hobby turned into an
          archive — and now into a shop.
        </p>
        <p>
          Every shirt we list is sourced individually, inspected for
          authenticity, and graded honestly for its condition. We don&apos;t
          sell reprints or reissues — only the genuine article, with all
          the wear and history that comes with it.
        </p>
        <p>
          Because most pieces exist in a single size and quantity, once a
          shirt sells, it&apos;s gone for good. Check back often, or follow us
          to be the first to know when new stock drops.
        </p>
      </div>
    </div>
  );
}
