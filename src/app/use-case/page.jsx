import Container from "@/componet/share/Contener/Contener";
import Image from "next/image";
import Link from "next/link";

export default function UseCasePage() {
  return (
    <main className="bg-base-100 text-base-content">
      <Container>


        {/* ================= HERO ================= */}
        <section className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="inline-block bg-primary text-black px-3 py-1 rounded font-bold text-3xl md:text-5xl">
                Our Case Studies
              </span>
              <p className="text-lg opacity-70 max-w-lg">
                Real-world examples of how we help businesses grow through
                data-driven marketing and creative strategy.
              </p>
            </div>

            {/* Image placeholder */}
            <div className="h-fit w-fit p-10  bg-primary/20 rounded-xl border-2 border-base-300 flex items-center justify-center">
              <Image src='/image/stat.png' width={400} height={400} alt="hero-image" />
            </div>
          </div>
        </section>

        {/* ================= FILTERS ================= */}
        <section className="container mx-auto px-6 mb-12">
          <div className="flex flex-wrap gap-3">
            {["All Work", "SEO", "PPC", "Social Media", "Content Marketing"].map(
              (item, i) => (
                <button
                  key={item}
                  className={`px-6 h-10 rounded-lg border-2 font-medium ${i === 0
                    ? "bg-primary text-black border-primary"
                    : "bg-base-100 hover:bg-primary/20"
                    }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </section>

        {/* ================= FEATURED CASE ================= */}
        <section className="container mx-auto px-6 mb-20">
          <h2 className="text-2xl font-bold mb-6">
            <span className="bg-primary text-black px-2 py-1 rounded mr-2">
              Featured
            </span>
            Success Story
          </h2>

          <div className="grid lg:grid-cols-2 border-2 rounded-3xl overflow-hidden bg-base-100">
            <div className="p-8 md:p-12 space-y-6">
              <span className="text-primary font-bold uppercase tracking-widest text-sm">
                TechFlow – SEO & Rebrand
              </span>

              <h3 className="text-3xl md:text-5xl font-bold">
                Digital transformation for SaaS scaling
              </h3>

              <p className="opacity-70 text-lg">
                We rebuilt TechFlow’s digital presence with a mobile-first
                experience and deep technical SEO improvements.
              </p>

              <div className="flex gap-10 pt-4">
                <div>
                  <p className="text-4xl font-bold text-primary">200%</p>
                  <p className="text-xs uppercase opacity-60">Lead Growth</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary">45%</p>
                  <p className="text-xs uppercase opacity-60">CPA Reduction</p>
                </div>
              </div>

              <Link
                href="#"
                className="inline-flex items-center gap-3 bg-neutral text-neutral-content px-6 py-3 rounded-xl font-bold hover:gap-5 transition-all"
              >
                Read Case Study →
              </Link>
            </div>

            {/* Image placeholder */}
            <div className="bg-primary/10 flex items-center justify-end min-h-[300px]">
              <img src="/image/laptop.png" className="" />
            </div>
          </div>
        </section>

        {/* ================= CASE GRID ================= */}
        <section className="container mx-auto px-6 grid md:grid-cols-2 gap-8 mb-20">
          {[
            {
              title: "GreenEnergy SEO",
              tag: "SEO",
              metric: "150%",
              label: "Organic Traffic",
              img: '/plant.png'
            },
            {
              title: "Social Boost Pro",
              tag: "SOCIAL",
              metric: "3.2M",
              label: "Reach / Month",
              img: '/mobile.png'
            },
            {
              title: "Urban Retail PPC",
              tag: "PPC",
              metric: "12x",
              label: "ROAS",
              img: '/door.png'
            },
            {
              title: "DataDriven Growth",
              tag: "DATA",
              metric: "98%",
              label: "Accuracy",
              img: '/data.png'
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border-2 rounded-3xl p-8 bg-base-100 hover:shadow-xl transition-all"
            >
              {/* Image */}
              <div className="aspect-video bg-base-200 rounded-xl mb-6 flex items-center justify-center">
                <Image src={`/image${item.img}`} width={500} height={500} alt="image" />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <h4 className="text-2xl font-bold">{item.title}</h4>
                  <span className="bg-primary text-black px-3 py-1 rounded-full text-xs font-bold">
                    {item.tag}
                  </span>
                </div>

                <p className="opacity-70">
                  Short description of how this campaign delivered results.
                </p>

                <div className="flex items-center justify-between pt-4">
                  <div>
                    <p className="text-3xl font-bold">{item.metric}</p>
                    <p className="text-xs uppercase opacity-60">{item.label}</p>
                  </div>

                  <button className="w-12 h-12 rounded-full border-2 flex items-center justify-center hover:bg-primary transition">
                    ↗
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* ================= CTA ================= */}
        <section className="container mx-auto px-6 mb-20">
          <div className="bg-neutral text-neutral-content rounded-3xl p-10 md:p-16 flex flex-col md:flex-row justify-between gap-10">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to be our next success story?
              </h2>
              <p className="opacity-70 text-lg">
                Let’s scale your business using proven strategies.
              </p>
            </div>

            <button className="bg-primary text-black font-bold px-8 py-4 rounded-xl">
              Get in Touch
            </button>
          </div>
        </section>
      </Container>
    </main>
  );
}
