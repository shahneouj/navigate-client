import Container from "@/componet/share/Contener/Contener";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="">
      <Container>

        {/* HERO SECTION */}
        <section className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">
                Together for Success
              </h1>
              <p className="text-base-content/70 mb-6">
                We help teams grow faster with modern solutions and smart tools.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>

            {/* Image Placeholder */}
            <div className="h-64 bg-base-200 rounded-xl flex items-center justify-center">
              <span className="text-sm opacity-50"><img src="/image/tv.png" className="h-64 w-full object-contain" /></span>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Projects", "Clients", "Awards", "Years"].map((item) => (
              <div key={item} className="stat bg-base-200 rounded-xl">
                <div className="stat-title">{item}</div>
                <div className="stat-value text-primary">100+</div>
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-10">Our Journey</h2>
          <ul className="timeline timeline-vertical">
            {[2019, 2020, 2023, 2024].map((year) => (
              <li key={year}>
                <div className="timeline-start">{year}</div>
                <div className="timeline-middle">
                  <span className="badge badge-primary"></span>
                </div>
                <div className="timeline-end bg-base-200 p-5 rounded-xl">
                  <h3 className="font-semibold">Milestone {year}</h3>
                  <p className="text-sm opacity-70">
                    Short description of what happened this year.
                  </p>
                </div>
                <hr />
              </li>
            ))}
          </ul>
        </section>

        {/* FEATURES */}
        <section className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-10">What We Offer</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Market Research",
              "Innovation",
              "Collaboration",
              "Transparency",
            ].map((feature) => (
              <div
                key={feature}
                className="card bg-base-200 p-6"
              >
                <h3 className="font-semibold text-lg mb-2">{feature}</h3>
                <p className="text-sm opacity-70">
                  Feature description goes here.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA DARK */}
        <section className="container mx-auto px-6 py-16">
          <div className="bg-neutral text-neutral-content rounded-2xl p-10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                We Build Products That Matter
              </h2>
              <p className="opacity-70">
                Partner with us and grow your business with confidence.
              </p>
            </div>

            {/* Image Placeholder */}
            <div className="h-48 bg-neutral-focus rounded-xl flex items-center justify-center">
              <span className="text-sm opacity-50"><Image src='/image/plant2.png' width={200} height={200} alt="image" /></span>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-10">Our Values</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {["Quality", "Integrity", "Trust", "Support"].map((value) => (
              <div key={value} className="card bg-base-200 p-6 text-center">
                <h3 className="font-semibold">{value}</h3>
                <p className="text-sm opacity-70 mt-2">
                  Value description here.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="container mx-auto px-6 py-16">
          <div className="bg-primary text-primary-content rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h2 className="text-3xl font-bold">Join Our Team</h2>
              <p className="opacity-80">
                Let’s build something amazing together.
              </p>
            </div>
            <button className="btn btn-neutral">Contact Us</button>
          </div>
        </section>
      </Container>
    </div>
  );
}
