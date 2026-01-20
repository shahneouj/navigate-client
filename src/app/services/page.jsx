import Container from "@/componet/share/Contener/Contener";
import Image from "next/image";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="bg-base-100">
      <Container>

        {/* ================= HERO ================= */}
        <section className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="badge badge-primary mb-4">Services</span>
              <h1 className="text-4xl font-bold mb-4">
                Expert Digital Marketing Services
              </h1>
              <p className="text-base-content/70 mb-6">
                We help businesses grow online with data-driven strategies and
                innovative marketing solutions.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>

            {/* Image placeholder */}
            <div className="h-fit  w-fit p-10 bg-base-200 rounded-xl flex items-center justify-center">
              <Image src='/image/7409392_3648780.svg' width={300} height={200} alt="heor-image" />
            </div>
          </div>
        </section>

        {/* ================= INTRO TEXT ================= */}
        <section className="container mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row gap-4">
            <span className="badge badge-primary">Our Services</span>
            <p className="text-base-content/70 max-w-3xl">
              At our digital marketing agency, we offer a range of services to help
              businesses grow and succeed online. These services include:
            </p>
          </div>
        </section>

        {/* ================= SERVICE LIST ================= */}
        <section className="container mx-auto px-6 py-12">
          <div className="space-y-4">
            {[
              "Search Engine Optimization (SEO)",
              "Social Media Marketing",
              "Content Marketing",
              "Pay-Per-Click Advertising",
              "Email Marketing",
            ].map((service) => (
              <div
                key={service}
                className="flex items-center gap-4 bg-base-200 p-5 rounded-xl"
              >
                <div className="w-4 h-4 bg-primary rounded-full" />
                <div>
                  <h3 className="font-semibold">{service}</h3>
                  <p className="text-sm text-base-content/70">
                    Improve visibility and reach your target audience effectively.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= DARK FEATURE CARD ================= */}
        <section className="container mx-auto px-6 py-16">
          <div className="bg-neutral text-neutral-content rounded-2xl p-10 grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Why Choose Our Services?
              </h2>
              <p className="opacity-70">
                We combine creativity, analytics, and technology to deliver
                measurable results for your business.
              </p>
            </div>

            <div className="bg-neutral-focus rounded-xl h-48 flex items-center justify-center">
              <Image src='/image/plant.png' width={200} height={200} alt="heor-image" className=" " />
            </div>
          </div>
        </section>

        {/* ================= PROCESS / USE CASE ================= */}
        <section className="container mx-auto px-6 py-16">
          <span className="badge badge-primary mb-4">How It Works</span>
          <h2 className="text-3xl font-bold mb-10">
            Our Marketing Process
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Research & Strategy",
              "Execution & Optimization",
              "Reporting & Growth",
            ].map((step, i) => (
              <div key={step} className="card bg-base-200 p-6">
                <span className="text-primary font-bold text-lg">
                  0{i + 1}
                </span>
                <h3 className="font-semibold text-lg mt-2">{step}</h3>
                <p className="text-sm text-base-content/70">
                  Step-by-step approach to ensure consistent success.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CTA GREEN ================= */}
        <section className="container mx-auto px-6 py-16">
          <div className="bg-primary text-primary-content rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Ready to Grow Your Business?
              </h2>
              <p className="opacity-80">
                Let’s create a marketing strategy that works for you.
              </p>
            </div>
            <Link href='/' className="btn btn-neutral">
              Contact Us</Link>
          </div>
        </section>



      </Container>
    </main>
  );
}
