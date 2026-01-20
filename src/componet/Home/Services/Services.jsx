import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: ["Search engine", "optimization"],
      bg: "bg-[#F3F3F3]",
      label: "bg-[#B9FF66]",
      dark: false,
      img: "/image/Illustration.png",
    },
    {
      title: ["Pay-per-click", "advertising"],
      bg: "bg-[#B9FF66]",
      label: "bg-white",
      dark: false,
      img: "/image/Illustration2.png",
    },
    {
      title: ["Social Media", "Marketing"],
      bg: "bg-[#191A23]",
      label: "bg-white",
      dark: true,
      img: "/image/Illustration3.png",
    },
    {
      title: ["Email", "Marketing"],
      bg: "bg-[#F3F3F3]",
      label: "bg-[#B9FF66]",
      dark: false,
      img: "/image/Illustration4.png",
    },
    {
      title: ["Content", "Creation"],
      bg: "bg-[#B9FF66]",
      label: "bg-white",
      dark: false,
      img: "/image/Illustration5.png",
    },
    {
      title: ["Analytics and", "Tracking"],
      bg: "bg-[#191A23]",
      label: "bg-[#B9FF66]",
      dark: true,
      img: "/image/tokyo-sending-messages-from-one-place-to-another 1.png",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="container mx-auto px-6 py-12">

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">

          {/* Badge */}
          <h2 className="bg-primary text-primary-content text-3xl px-4 py-3  font-bold ">
            Services
          </h2>

          {/* Text */}
          <p className="max-w-3xl text-base-content/70 text-sm leading-relaxed">
            At our digital marketing agency, we offer a range of services to help
            businesses grow and succeed online. These services include:
          </p>

        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className={`${service.bg} flex justify-between p-12 rounded-[45px] border border-b-[6px] border-secondary`}
          >
            <div className="flex flex-col justify-between">
              <div>
                {service.title.map((line, i) => (
                  <span
                    key={i}
                    className={`${service.label}  text-black text-3xl font-medium px-2 mb-1 block w-fit rounded-md`}
                  >
                    {line}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 group cursor-pointer mt-10">
                <div className={`${service.dark ? "bg-white" : "bg-black"} p-2 rounded-full`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 17L17 7M17 7H9M17 7V15"
                      stroke={service.dark ? "#191A23" : "#B9FF66"}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className={`text-xl ${service.dark ? "text-white" : "text-black"}`}>
                  Learn more
                </span>
              </div>
            </div>

            <div className="w-1/2 flex items-center justify-end">
              <Image src={service.img} alt="Illustration" className="w-full max-w-[200px] object-contain" width={500} height={500} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}