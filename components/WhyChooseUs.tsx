"use client";

import { Sparkles, ShieldCheck, Home, CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Sparkles className="h-8 w-8 text-pink-600" />,
      title: "Flexible Budget & Personalized Taste",
      desc: "Tailor every detail to match your lifestyle and finances.",
      gradient: "from-rose-100 to-pink-50",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-indigo-600" />,
      title: "2-Year Free Service Warranty",
      desc: "Peace of mind with extended, hassle-free support.",
      gradient: "from-indigo-100 to-blue-50",
    },
    {
      icon: <Home className="h-8 w-8 text-emerald-600" />,
      title: "50-Day Move-In Guarantee",
      desc: "Swift and reliable project completion for your new space.",
      gradient: "from-emerald-100 to-green-50",
    },
    {
      icon: <CheckCircle2 className="h-8 w-8 text-orange-600" />,
      title: "Design & Build Quality Checks",
      desc: "Rigorous inspections to ensure flawless results.",
      gradient: "from-amber-100 to-yellow-50",
    },
  ];

  return (
    <section className="relative bg-white py-20 px-4">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Why Choose Us
        </h2>
        <p className="mt-3 text-lg text-gray-600">
          Experience design and build excellence with our trusted guarantees.
        </p>

        {/* Feature Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className={`group rounded-2xl bg-gradient-to-br ${f.gradient} shadow-md p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
            >
              <div className="mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-700">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <button
          className="bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 hover:brightness-110 hover:shadow-xl
            mt-12 inline-flex items-center gap-2 rounded-full px-8 py-3 text-lg font-semibold text-white shadow-md transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-300"
        >
          Book A Consultation
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
