export default function Footer() {
  return (
    <footer className="mt-auto border-t border-black/10 bg-[var(--foreground)] text-[var(--background)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="font-display text-xl tracking-wide">TERRACE CLASSICS</div>
            <p className="mt-2 max-w-xs text-sm text-[var(--background)]/70">
              Hand-picked vintage and retro football shirts, sourced and
              authenticated from decades of the beautiful game.
            </p>
          </div>
          <div className="text-sm">
            <div className="font-semibold uppercase tracking-wide">Shop</div>
            <ul className="mt-2 space-y-1 text-[var(--background)]/70">
              <li>Home kits</li>
              <li>Away kits</li>
              <li>Third &amp; special editions</li>
              <li>Goalkeeper shirts</li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-semibold uppercase tracking-wide">Support</div>
            <ul className="mt-2 space-y-1 text-[var(--background)]/70">
              <li>Sizing guide</li>
              <li>Authenticity &amp; condition grading</li>
              <li>Shipping &amp; returns</li>
              <li>Contact us</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-[var(--background)]/10 pt-6 text-xs text-[var(--background)]/50">
          © {new Date().getFullYear()} Terrace Classics. Every shirt is
          pre-owned and sold as a collectible; club crests referenced for
          descriptive purposes only.
        </div>
      </div>
    </footer>
  );
}
