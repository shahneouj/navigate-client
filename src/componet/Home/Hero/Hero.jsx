import Image from "next/image";

export default function Hero() {
  return (
    <section className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
      <div className="space-y-6">
        <h1 className="text-5xl font-bold">
          Navigating the digital landscape for success
        </h1>
        <p className="opacity-80">
          Our digital marketing agency helps businesses grow and succeed online.
        </p>
        <button className="btn btn-primary">
          Book a consultation
        </button>
      </div>

      {/* Image Placeholder */}
      <div className="h-fit rounded-xl flex items-center justify-center">
        <Image src="/image/Illustration1.png" alt="heor-image"
          width={600}
          height={500} />
      </div>
    </section>
  );
}
