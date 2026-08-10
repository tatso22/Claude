"use client";

import { useState } from "react";
import { site, practiceAreas } from "@/lib/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name")?.toString() ?? "";
    const email = data.get("email")?.toString() ?? "";
    const phone = data.get("phone")?.toString() ?? "";
    const topic = data.get("topic")?.toString() ?? "";
    const message = data.get("message")?.toString() ?? "";

    const body = `Όνομα: ${name}\nEmail: ${email}\nΤηλέφωνο: ${phone}\nΤομέας: ${topic}\n\n${message}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Αίτημα επικοινωνίας — ${topic || "Γενικό ερώτημα"}`
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-muted">
            Ονοματεπώνυμο
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            placeholder="Το ονοματεπώνυμό σας"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-muted">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            placeholder="you@email.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wide text-muted">
            Τηλέφωνο
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="mt-2 w-full rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            placeholder="69XXXXXXXX"
          />
        </div>
        <div>
          <label htmlFor="topic" className="text-xs font-semibold uppercase tracking-wide text-muted">
            Τομέας ενδιαφέροντος
          </label>
          <select
            id="topic"
            name="topic"
            className="mt-2 w-full rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
            defaultValue=""
          >
            <option value="" disabled>
              Επιλέξτε τομέα
            </option>
            {practiceAreas.map((area) => (
              <option key={area.slug} value={area.title}>
                {area.title}
              </option>
            ))}
            <option value="Άλλο">Άλλο</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-muted">
          Το μήνυμά σας
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-none rounded-lg border border-line bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
          placeholder="Περιγράψτε σύντομα το ζήτημά σας..."
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Αποστολή μηνύματος
      </button>

      {sent && (
        <p className="text-sm text-accent">
          Ανοίξαμε το email σας με το μήνυμα έτοιμο προς αποστολή —
          ολοκληρώστε την αποστολή από εκεί.
        </p>
      )}
    </form>
  );
}
