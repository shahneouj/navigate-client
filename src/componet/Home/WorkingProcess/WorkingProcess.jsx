export default function WorkingProcess() {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-4xl font-bold mb-10">
        Our Working Process
      </h2>

      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((step) => (
          <div
            key={step}
            className="collapse collapse-arrow bg-base-200 rounded-2xl"
          >
            <input type="checkbox" />
            <div className="collapse-title text-xl font-medium">
              Step {step}
            </div>
            <div className="collapse-content">
              <p>Step description goes here.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
