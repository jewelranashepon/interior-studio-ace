"use client";

import {
  CheckCircle2,
  Sparkles,
  BadgeDollarSign,
  Palette,
  Timer,
} from "lucide-react";

export default function WhyChooseOurCompany() {
  const features = [
    { label: "Latest Design", icon: Sparkles },
    { label: "Budget-Friendly", icon: BadgeDollarSign },
    { label: "Proven Expertise", icon: CheckCircle2, highlight: true },
    { label: "Customized Design", icon: Palette },
    { label: "On-Time Delivery", icon: Timer },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* soft background accents */}
      

      {/* content container */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* eyebrow */}
        <div className="flex w-full justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-3 py-1 text-xs font-medium text-gray-600 shadow-sm backdrop-blur">
            Trusted by homeowners & brands
          </span>
        </div>

        {/* title */}
        <h2 className="mt-5 text-center font-serif text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
          Why Choose <span className="text-rose-600">Interior Studio Ace</span>?
        </h2>

        {/* lead */}
        <p className="mx-auto mt-4 max-w-3xl text-center text-base md:text-lg leading-relaxed text-gray-600">
          We create spaces that look stunning and work beautifully. With precise
          planning, transparent budgets, and proven execution, we bring your
          vision to life—on time and without surprises.
        </p>

        {/* full-width feature rail */}
        <div className="mt-10 -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="relative w-full overflow-x-auto">
            <div className="flex min-w-[760px] items-center justify-center gap-3 px-4 sm:px-6 lg:px-8">
              {features.map(({ label, icon: Icon, highlight }) => (
                <div
                  key={label}
                  className={[
                    "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                    highlight
                      ? "border-rose-200 bg-rose-50 text-rose-700 shadow-sm hover:bg-rose-100"
                      : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50",
                  ].join(" ")}
                >
                  <Icon
                    className={[
                      "h-4 w-4",
                      highlight ? "text-rose-600" : "text-gray-500",
                    ].join(" ")}
                  />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* value cards (responsive, clean) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-7 shadow-sm transition hover:shadow-md">
            <h3 className="text-lg font-semibold text-gray-900">
              Human-Centered Design
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Layouts, materials, and lighting chosen for daily comfort,
              durability, and effortless maintenance.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-7 shadow-sm transition hover:shadow-md">
            <h3 className="text-lg font-semibold text-gray-900">
              Transparent Budgeting
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Clear scopes, phased payments, and value-driven options—no hidden
              costs mid-project.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-7 shadow-sm transition hover:shadow-md">
            <h3 className="text-lg font-semibold text-gray-900">
              Reliable Timelines
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Coordinated execution and milestone check-ins so you move in on
              schedule, stress-free.
            </p>
          </div>
        </div>

        {/* CTA row (full width look with subtle divider) */}
        <div className="mt-12">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="#consultation"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 px-7 py-3 text-base font-semibold text-white shadow-md transition hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-amber-300"
            >
              Book a Free Consultation
              <svg
                className="ml-2 h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-7 py-3 text-base font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              View Recent Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
