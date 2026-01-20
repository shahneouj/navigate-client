export default function CaseStudies() {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-4xl font-bold mb-10">Case Studies</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="card bg-base-200 p-6 rounded-2xl space-y-4"
          >
            <p className="opacity-80">
              Case study description goes here.
            </p>

            <button className="btn btn-link p-0">
              Learn more →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
