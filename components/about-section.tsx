"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Sparkles,
  CheckCircle,
  Shield,
  Award,
  Clock,
  Users,
  Home,
  Heart,
  TrendingUp,
  ArrowRight,
  Palette,
  Lightbulb,
  Target,
} from "lucide-react";

export function AboutSection() {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  // Data
  const points = [
    {
      icon: Shield,
      title: "Transparent Process",
      text: "Clear pricing, detailed contracts, and fully insured work.",
      color: "from-blue-600 to-cyan-600",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      text: "Award-winning craftsmanship with quality control at every stage.",
      color: "from-amber-600 to-orange-600",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      text: "Milestone timelines you can track, with guaranteed completion dates.",
      color: "from-emerald-600 to-teal-600",
    },
    {
      icon: Users,
      title: "Collaborative Design",
      text: "We design with you—true collaboration from concept to completion.",
      color: "from-violet-600 to-purple-600",
    },
  ];

  const stats = [
    {
      icon: Home,
      value: "500+",
      label: "Projects Completed",
      color: "bg-blue-500",
    },
    {
      icon: Award,
      value: "50+",
      label: "Design Awards",
      color: "bg-amber-500",
    },
    {
      icon: TrendingUp,
      value: "98%",
      label: "Client Satisfaction",
      color: "bg-emerald-500",
    },
    {
      icon: Heart,
      value: "15+",
      label: "Years of Excellence",
      color: "bg-rose-500",
    },
  ];

  const steps = [
    {
      n: 1,
      title: "Discover",
      text: "Comprehensive walkthrough & mood boarding to capture your vision.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      n: 2,
      title: "Design",
      text: "Detailed layouts, material selection, and 3D previews for confident choices.",
      color: "from-purple-500 to-violet-500",
    },
    {
      n: 3,
      title: "Execute",
      text: "Trusted partners, supervised execution, and strict quality control checks.",
      color: "from-amber-500 to-orange-500",
    },
    {
      n: 4,
      title: "Deliver",
      text: "Final inspection, styling, and a seamless handover you'll love.",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-white">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            className="inline-flex items-center mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Badge className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium shadow-md">
              <Sparkles className="h-4 w-4 mr-2" />
              About Studio Ace
            </Badge>
          </motion.div>

          <motion.h2
            className="font-bold text-4xl md:text-5xl text-slate-900 mb-6 leading-tight"
            variants={fadeIn}
          >
            Design Excellence That{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Feels Like Home
            </span>
          </motion.h2>

          <motion.p
            className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto"
            variants={fadeIn}
          >
            For over 15 years, Studio Ace has crafted sophisticated, livable
            spaces across Bangladesh— masterfully balancing aesthetic beauty,
            functional utility, and your unique story.
          </motion.p>
        </motion.div>

        {/* Content Row */}
        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Why choose us */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h3
              className="text-2xl md:text-3xl font-bold text-slate-900"
              variants={fadeIn}
            >
              Why Choose Studio Ace
            </motion.h3>

            <div className="grid gap-6">
              {points.map((p, i) => (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  whileHover={{ y: -5 }}
                  className="group rounded-xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`shrink-0 p-3 rounded-lg bg-gradient-to-r ${p.color} shadow-md`}
                    >
                      <p.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-slate-900 text-lg mb-2">
                        {p.title}
                      </h4>
                      <p className="text-slate-600">{p.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bullet points */}
            <motion.ul className="mt-2 space-y-3" variants={fadeIn}>
              {[
                "Dedicated project management with weekly updates",
                "Material samples & 3D previews before execution",
                "Comprehensive aftercare & warranty support",
              ].map((t, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 text-slate-700"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-pretty">{t}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div className="flex flex-wrap gap-4 pt-4" variants={fadeIn}>
              <Button className="rounded-lg px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg transition-all">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-lg px-6 py-3 border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                View Our Portfolio
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Image mosaic */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="w-full"
          >
            <div className="grid grid-cols-2 gap-5">
              <motion.div
                className="col-span-2 md:col-span-1 rounded-2xl overflow-hidden shadow-xl"
                variants={scaleIn}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    alt="Elegant interior design"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-sm font-medium">
                      Modern Living Room Design
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="rounded-2xl overflow-hidden shadow-xl"
                variants={scaleIn}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
                    alt="Luxury bedroom design"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>

              <motion.div
                className="rounded-2xl overflow-hidden shadow-xl relative"
                variants={scaleIn}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
                    alt="Design materials and samples"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-4">
                    <div className="text-white text-xs font-medium bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2">
                      Material Selection • Walnut + Linen + Brass
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="rounded-2xl overflow-hidden shadow-xl relative"
                variants={scaleIn}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src="https://i.pinimg.com/564x/42/f9/7f/42f97fd8b8fa40370be65749419536b1.jpg"
                    alt="Design materials and samples"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-4">
                    <div className="text-white text-xs font-medium bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2">
                      Material Selection • Walnut + Linen + Brass
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className="rounded-xl border border-slate-100 bg-white p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`mx-auto mb-4 grid place-items-center w-12 h-12 rounded-lg ${s.color} text-white shadow-md`}
                >
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                  {s.value}
                </div>
                <div className="text-sm font-medium text-slate-600">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mt-20"
        >
          <motion.h3
            className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 text-center"
            variants={fadeIn}
          >
            Our Design Process
          </motion.h3>
          <motion.p
            className="text-slate-600 text-center max-w-2xl mx-auto mb-10"
            variants={fadeIn}
          >
            A structured approach that ensures clarity, quality, and outstanding
            results at every stage.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st) => (
              <motion.div
                key={st.n}
                variants={scaleIn}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br via-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                <div className="relative h-full bg-white border border-slate-100 rounded-xl p-6 shadow-sm group-hover:shadow-md transition-all">
                  <div
                    className={`mb-4 w-10 h-10 grid place-items-center rounded-full bg-gradient-to-r ${st.color} text-white font-bold text-lg shadow-md`}
                  >
                    {st.n}
                  </div>
                  <div className="font-semibold text-slate-900 text-lg mb-2">
                    {st.title}
                  </div>
                  <div className="text-slate-600 text-sm">{st.text}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-blue-900 shadow-xl">
            <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-cover bg-center opacity-10"></div>
            <div className="relative px-8 py-12 md:px-12 md:py-16">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Ready to Transform Your Space?
                </h3>
                <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                  Schedule a complimentary consultation and receive a customized
                  design concept within days.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button className="rounded-lg px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 font-medium shadow-md">
                    Book a Consultation
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-lg px-6 py-3 border-white text-white bg-white/10"
                  >
                    View Our Portfolio
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
