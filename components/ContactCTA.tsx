import Link from "next/link";
import contactCTA from "../app/mockJson/contactCTA.json";

export function ContactCTA() {
  const { title, description, buttonPrimary, buttonSecondary } = contactCTA;

  return (
    <section id="contact" className="py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-2xl p-10 md:p-16 text-center">
          
          <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">
            {description}
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href={buttonPrimary.href}
              className="px-8 py-4 rounded-2xl font-medium gradient-primary text-white shadow-glow hover:scale-105 transition-all"
            >
              {buttonPrimary.label}
            </Link>

            <a
              href={buttonSecondary.href}
              className="px-8 py-4 rounded-2xl font-medium glass border border-glass-border-light dark:border-glass-border-dark hover:scale-105 transition-all"
            >
              {buttonSecondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
