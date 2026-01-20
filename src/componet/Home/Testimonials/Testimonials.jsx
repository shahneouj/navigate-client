export default function Testimonials() {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-4xl font-bold mb-10">Testimonials</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="card bg-base-200 p-6 rounded-2xl"
          >
            <p className="italic opacity-80">
              “Client feedback goes here.”
            </p>
            <p className="mt-4 font-semibold">
              Client Name
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
