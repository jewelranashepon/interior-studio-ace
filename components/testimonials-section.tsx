"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, MapPin, Calendar, Sparkles } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Ahmed",
      role: "Homeowner",
      location: "Dhaka, Bangladesh",
      date: "2 months ago",
      image:
        "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 5,
      text: "Studio Ace transformed our home completely. The attention to detail and creative solutions exceeded our expectations. Our living space now feels both luxurious and comfortable.",
      project: "Modern Family Home",
      color: "from-rose-500 via-fuchsia-500 to-pink-500",
      accentColor: "bg-rose-500",
    },
    {
      name: "Mohammad Rahman",
      role: "Business Owner",
      location: "Chittagong, Bangladesh",
      date: "1 month ago",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 5,
      text: "The commercial design for our office was outstanding. The team understood our brand perfectly and created a space that impresses clients and motivates our employees.",
      project: "Corporate Office Design",
      color: "from-blue-500 via-cyan-500 to-teal-500",
      accentColor: "bg-blue-500",
    },
    {
      name: "Fatima Khan",
      role: "Restaurant Owner",
      location: "Sylhet, Bangladesh",
      date: "3 weeks ago",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 5,
      text: "Our restaurant's interior design has become a talking point among customers. The ambiance perfectly complements our cuisine and has significantly improved our business.",
      project: "Restaurant Interior",
      color: "from-purple-500 via-violet-500 to-indigo-500",
      accentColor: "bg-purple-500",
    },
    {
      name: "Nusrat Jahan",
      role: "Architect",
      location: "Rajshahi, Bangladesh",
      date: "2 weeks ago",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 5,
      text: "Seamless process and refined taste. The team delivered a cohesive concept with excellent material choices and lighting plans—top-tier professionalism.",
      project: "Apartment Renovation",
      color: "from-emerald-500 via-teal-500 to-green-500",
      accentColor: "bg-emerald-500",
    },
  ];

  const stats = [
    { value: "150+", label: "Happy Clients", color: "text-rose-500" },
    { value: "98%", label: "Satisfaction Rate", color: "text-blue-500" },
    { value: "4.8/5", label: "Average Rating", color: "text-purple-500" },
  ];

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
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-16 md:py-24"
    >
      {/* soft colorful blobs (hidden on small) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-[26rem] w-[26rem] rounded-full blur-3xl hidden md:block"
        style={{ background: "linear-gradient(135deg,#f0abfc40,#fb718540)" }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-[24rem] w-[24rem] rounded-full blur-3xl hidden md:block"
        style={{ background: "linear-gradient(135deg,#60a5fa40,#a78bfa40)" }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* header */}
        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-3xl mx-auto"
        >
          <Badge className="px-5 py-2.5 rounded-full text-white bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 shadow-md inline-flex items-center justify-center">
            <Sparkles className="h-4 w-4 mr-2" />
            Client Testimonials
          </Badge>

          <h2
            className="mt-4 font-extrabold leading-tight text-balance bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent"
            style={{ fontSize: "clamp(1.75rem,4.5vw,3rem)" }}
          >
            Trusted by{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">
              happy clients
            </span>
          </h2>

          <p
            className="mt-3 text-slate-600 mx-auto text-pretty"
            style={{ fontSize: "clamp(0.98rem,2vw,1.15rem)" }}
          >
            Real stories from homeowners, restaurateurs, and business leaders
            who partnered with Studio Ace.
          </p>
        </motion.div>

        {/* stats */}
        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid gap-4 sm:gap-6 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-100 bg-white/90 backdrop-blur p-6 text-center shadow-sm"
            >
              <div className={`text-3xl font-extrabold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* testimonials: 4 colorful cards */}
        <motion.div
          variants={gridStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid gap-6 sm:gap-7 md:grid-cols-2 xl:grid-cols-4"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              variants={cardIn}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="will-change-transform"
            >
              {/* gradient frame */}
              <div
                className={`rounded-3xl p-[1px] bg-gradient-to-br ${t.color} shadow-xl`}
              >
                <Card className="relative h-full rounded-[1.45rem] overflow-hidden border-0 bg-white/95 backdrop-blur">
                  {/* top strip with avatar */}
                  <div className={`relative h-28 bg-gradient-to-r ${t.color}`}>
                    <div className="absolute -bottom-12 left-6">
                      <motion.img
                        src={t.image}
                        alt={t.name}
                        className="block m-0 w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>

                    {/* quote badge */}
                    <motion.div
                      className="absolute top-4 right-4 p-3 rounded-xl bg-white/20 backdrop-blur"
                      whileHover={{ rotate: 6, scale: 1.08 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 16,
                      }}
                    >
                      <Quote className="h-5 w-5 text-white" />
                    </motion.div>
                  </div>

                  <CardContent className="pt-16 pb-6 px-6">
                    {/* rating */}
                    <div className="flex items-center mb-3">
                      <div className="flex mr-2">
                        {[...Array(t.rating)].map((_, i) => (
                          <motion.span
                            key={i}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                          >
                            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          </motion.span>
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-slate-500">
                        {t.rating}.0
                      </span>
                    </div>

                    {/* name / role */}
                    <div className="mb-2">
                      <div className="font-bold text-slate-900 text-lg">
                        {t.name}
                      </div>
                      <div className="text-sm text-slate-600 font-medium">
                        {t.role}
                      </div>
                    </div>

                    {/* meta chips */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-1 px-2">
                        <MapPin className="h-3 w-3" />
                        {t.location}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-1 px-2">
                        <Calendar className="h-3 w-3" />
                        {t.date}
                      </span>
                    </div>

                    {/* body */}
                    <p className="text-slate-700 text-sm leading-relaxed mb-3">
                      “{t.text}”
                    </p>

                    {/* project chip */}
                    <div
                      className={`inline-flex items-center rounded-full bg-gradient-to-r ${t.color} text-white text-xs font-semibold py-1 px-3 shadow`}
                    >
                      Project: {t.project}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* overall rating */}
        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 text-center"
        >
          <Card className="inline-block border-0 shadow-2xl overflow-hidden rounded-3xl bg-white/95 backdrop-blur">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-6">
                <motion.div
                  className="text-6xl font-extrabold bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 bg-clip-text text-transparent"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                >
                  4.8
                </motion.div>
                <div className="text-left">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: i * 0.07 }}
                      >
                        <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                      </motion.span>
                    ))}
                  </div>
                  <div className="text-lg font-semibold text-slate-900">
                    Excellent Rating
                  </div>
                  <div className="text-sm text-slate-600">
                    Based on 150+ verified reviews
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
