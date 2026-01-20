import Image from "next/image";

export default function Process() {
  return (
    <section className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
      {/* Image Placeholder */}
      <div className="h-72  rounded-xl flex items-center justify-center">
        <Image src='/image/Frame 19.png' width={500} height={400} alt="image" />
      </div>

      <div className="space-y-4">
        <h2 className="text-4xl font-bold">
          Let’s make things happen
        </h2>
        <p className="opacity-80">
          Contact us today to learn more about how our digital marketing
          services can help your business grow.
        </p>
        <button className="btn btn-primary">
          Get your free proposal
        </button>
      </div>
    </section>
  );
}
