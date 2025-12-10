import testimonials from "../app/mockJson/testimonials.json";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass rounded-2xl p-8 h-full">
              <p className="text-gray-900 dark:text-gray-100 text-lg">“{t.quote}”</p>
              <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                — {t.author}, {t.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
