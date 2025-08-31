"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Home,
  Building,
  Palette,
  Lightbulb,
  Sofa,
  ChefHat,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      icon: Home,
      title: "Residential Design",
      description:
        "Complete home interiors—from moodboards to handover—tailored to your lifestyle and flow.",
      features: ["Living Rooms", "Bedrooms", "Kitchen Planning"],
      color: "from-rose-500 to-pink-500",
      bgGradient: "from-rose-50 to-pink-50",
      accentColor: "bg-rose-500",
      image:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: Building,
      title: "Commercial Spaces",
      description:
        "Brand-forward offices, retail, and hospitality that boost productivity and experience.",
      features: ["Office Design", "Retail Spaces", "Restaurant Interiors"],
      color: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      accentColor: "bg-blue-500",
      image:
        "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: Palette,
      title: "Color Consultation",
      description:
        "Cohesive palettes using color psychology to set mood, clarity, and visual hierarchy.",
      features: ["Color Psychology", "Paint Selection", "Mood Boards"],
      color: "from-purple-500 to-indigo-500",
      bgGradient: "from-purple-50 to-indigo-50",
      accentColor: "bg-purple-500",
      image:
        "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    },
    {
      icon: Lightbulb,
      title: "Lighting Design",
      description:
        "Layered lighting plans that enhance function, depth, and drama—day to night.",
      features: ["Ambient", "Task", "Accent Features"],
      color: "from-amber-500 to-orange-500",
      bgGradient: "from-amber-50 to-orange-50",
      accentColor: "bg-amber-500",
      image:
        "https://images.pexels.com/photos/1374125/pexels-photo-1374125.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: Sofa,
      title: "Furniture Selection",
      description:
        "Curated pieces and custom builds for comfort, proportion, and lasting quality.",
      features: ["Custom Furniture", "Space Planning", "Style Coordination"],
      color: "from-emerald-500 to-green-500",
      bgGradient: "from-emerald-50 to-green-50",
      accentColor: "bg-emerald-500",
      image:
        "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: ChefHat,
      title: "Kitchen & Bath",
      description:
        "High-utility kitchens & spa-like baths with luxury finishes and ergonomic layouts.",
      features: ["Kitchen Remodel", "Bathroom Design", "Fixture Selection"],
      color: "from-teal-500 to-cyan-500",
      bgGradient: "from-teal-50 to-cyan-50",
      accentColor: "bg-teal-500",
      image:
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ];

  // Framer variants
  const sectionFade = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const gridStagger = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
  };
  const cardIn = {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50/30 py-20"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-rose-100/40 rounded-full -translate-y-36 translate-x-36 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/40 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            className="inline-flex items-center justify-center mb-5"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Badge className="px-5 py-2.5 rounded-full text-white bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 shadow-md">
              <Sparkles className="h-4 w-4 mr-2" />
              Our Services
            </Badge>
          </motion.div>

          <motion.h2
            className="font-bold text-4xl md:text-5xl text-slate-900 mb-6 leading-tight"
            variants={sectionFade}
          >
            Beautiful, Functional{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-orange-500 bg-clip-text text-transparent">
              Interiors
            </span>
          </motion.h2>

          <motion.p
            className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto"
            variants={sectionFade}
          >
            From concept to completion, we deliver cohesive design
            systems—color, light, furniture, and flow—that elevate how you live
            and work.
          </motion.p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={gridStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardIn}
              whileHover={{ y: -6, rotate: -0.25 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="will-change-transform"
            >
              <Card className="not-prose relative h-full overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white group p-0">
                {/* IMAGE AREA (gap-proof) */}
                <div className="relative h-60 overflow-hidden rounded-t-2xl leading-none [line-height:0]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 block m-0 align-middle w-full h-full object-cover select-none pointer-events-none transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* hover gradient veil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Icon badge */}
                  <div className="absolute top-4 left-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl grid place-items-center shadow-lg text-white bg-gradient-to-r ${service.color}`}
                      whileHover={{ scale: 1.08, rotate: 3 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 16,
                      }}
                    >
                      <service.icon className="h-6 w-6" />
                    </motion.div>
                  </div>
                  {/* Accent bar */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-1 ${service.accentColor}`}
                  />
                </div>

                <CardHeader className="relative z-10 px-6 mb-0">
                  <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-slate-800 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10 pb-6 px-6 pt-0">
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 mb-5">
                    {service.features.map((f, i) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 + i * 0.05 }}
                        className="flex items-center text-sm text-slate-700"
                      >
                        <span
                          className={`mr-3 inline-block h-2 w-2 rounded-full ${service.accentColor}`}
                        />
                        {f}
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      className={`w-full font-medium text-white bg-gradient-to-r ${service.color} hover:shadow-md hover:brightness-110 border-0 transition-all rounded-lg py-3`}
                    >
                      Explore Service
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </motion.div>
                </CardContent>

                {/* subtle glossy highlight */}
                <motion.div
                  aria-hidden
                  className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/25 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA footer */}
        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Ready to transform your space?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Not sure which service fits your project? We'll guide you in a
              quick consultation call.
            </p>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                className="px-7 py-4 rounded-xl text-white font-semibold shadow-lg bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 hover:brightness-110 hover:shadow-xl transition-all"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
