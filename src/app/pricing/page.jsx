"use client";

import { useState } from "react";
import { FaCheck } from "react-icons/fa";

export default function PricingPage() {
  const [billing, setBilling] = useState("monthly");

  return (
    <div className="bg-base-200 text-base-content">

      {/* ================= HEADER ================= */}
      <section className="max-w-[1240px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between gap-10 items-center">

          <div>
            <h1 className="text-4xl md:text-6xl font-bold">
              Simple and{" "}
              <span className="bg-primary text-black px-2 rounded">
                Transparent
              </span>{" "}
              Pricing
            </h1>
            <p className="mt-4 max-w-xl opacity-70">
              Choose a plan that works best for your agency and your goals.
              No hidden fees, no long-term contracts.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="join bg-base-100 p-1 rounded-xl shadow">
            <button
              onClick={() => setBilling("monthly")}
              className={`btn join-item ${billing === "monthly" ? "btn-primary text-black" : "btn-ghost"
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={`btn join-item ${billing === "yearly" ? "btn-primary text-black" : "btn-ghost"
                }`}
            >
              Yearly
            </button>
          </div>
        </div>
      </section>

      {/* ================= PRICING CARDS ================= */}
      <section className="max-w-[1240px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Starter */}
          <PricingCard
            title="Starter"
            price="$500"
            desc="Perfect for startups and small businesses."
            features={[
              "5 Social Media Posts",
              "Basic Reporting",
              "Email Support",
              "1 Platform Management",
            ]}
            button="Get Started"
          />

          {/* Pro */}
          <PricingCard
            title="Pro"
            price="$1,500"
            popular
            desc="Ultimate growth package for established companies."
            features={[
              "Daily Social Posting",
              "Advanced Ad Management",
              "Priority 24/7 Support",
              "3 Platforms Included",
              "Competitor Deep Analysis",
            ]}
            button="Get Started"
          />

          {/* Enterprise */}
          <PricingCard
            title="Enterprise"
            price="Custom"
            desc="Tailored solutions for large-scale businesses."
            features={[
              "Unlimited Platforms",
              "Dedicated Account Manager",
              "Custom Content Strategy",
              "Full Dashboard Access",
              "Monthly Strategy Workshop",
            ]}
            button="Contact Us"
          />

        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="max-w-[1240px] mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold bg-primary text-black inline-block px-4 py-2 rounded mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          <Faq
            q="How do I switch plans?"
            a="You can upgrade or downgrade anytime from your dashboard. Changes apply to the next billing cycle."
          />
          <Faq
            q="What is your refund policy?"
            a="We offer a 14-day money-back guarantee for new clients."
          />
          <Faq
            q="Do you offer custom packages?"
            a="Yes, our Enterprise plan is fully customizable."
          />
        </div>
      </section>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function PricingCard({ title, price, desc, features, button, popular }) {
  return (
    <div
      className={`card border ${popular
        ? "bg-primary text-black scale-105"
        : "bg-base-100"
        }`}
    >
      <div className="card-body gap-4">

        {popular && (
          <span className="badge badge-neutral mx-auto">
            Most Popular
          </span>
        )}

        <h3 className="text-xl font-bold uppercase">{title}</h3>

        <div className="text-4xl font-black">
          {price}
          {price !== "Custom" && (
            <span className="text-base font-semibold"> / month</span>
          )}
        </div>

        <p className="opacity-70">{desc}</p>

        <ul className="space-y-3 mt-4 flex-grow">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2">
              <FaCheck className="w-4 h-4 text-primary" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <button
          className={`btn mt-6 ${popular ? "btn-neutral" : "btn-outline"
            }`}
        >
          {button}
        </button>
      </div>
    </div>
  );
}

function Faq({ q, a }) {
  return (
    <div className="collapse collapse-arrow bg-base-100 border">
      <input type="checkbox" />
      <div className="collapse-title text-lg font-semibold">
        {q}
      </div>
      <div className="collapse-content opacity-80">
        <p>{a}</p>
      </div>
    </div>
  );
}
