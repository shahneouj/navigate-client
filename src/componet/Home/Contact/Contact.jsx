"use client";
import Image from "next/image";
import { useForm } from "react-hook-form";
import SubmitButton from "./SubmitButton";

export default function Contact() {
  return (
    <section className="container mx-auto px-4 ">
      <ContactForm />
    </section>
  );
}




const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      reset();
      alert("Message sent successfully!");
    } else {
      alert("Something went wrong!");
    }
  };

  return (
    <section className="space-y-2">
      <h2 className="text-3xl font-bold">Contact us </h2>

      <div className="max-w-5xl mx-auto rounded-2xl bg-base-200 p-8 grid md:grid-cols-2 gap-8 ">

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              className="mt-1 w-full rounded-md border px-4 py-2"
              placeholder="Your name"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email",
                },
              })}
              className="mt-1 w-full rounded-md border px-4 py-2"
              placeholder="you@email.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea
              {...register("message", { required: "Message is required" })}
              rows="4"
              className="mt-1 w-full rounded-md border px-4 py-2"
              placeholder="Write your message..."
            />
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">
                {errors.message.message}
              </p>
            )}
          </div>

          <SubmitButton isLoading={isSubmitting} />
        </form>

        {/* Image */}
        <div className=" w-full h-[320px] md:h-full relative">
          <Image
            src="/image/Illustration.png"
            alt="Contact illustration"
            fill
            className="object-contain absolute left-full translate-x-2/4"
            priority
          />
        </div>
      </div>
    </section>
  );
};

