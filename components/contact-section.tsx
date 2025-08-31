"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Building2,
  Send,
  ChevronDown,
} from "lucide-react";

export function ContactSection() {
  const [loading, setLoading] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Address",
      details: ["House 123, Road 456", "Dhanmondi, Dhaka 1205", "Bangladesh"],
      gradient: "from-fuchsia-500 via-rose-500 to-orange-500",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+880 1234 567890", "+880 9876 543210"],
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@studioace.com", "design@studioace.com"],
      gradient: "from-purple-500 via-violet-500 to-indigo-500",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: [
        "Mon - Fri: 9:00 AM - 6:00 PM",
        "Sat: 10:00 AM - 4:00 PM",
        "Sun: Closed",
      ],
      gradient: "from-emerald-500 via-teal-500 to-green-500",
    },
  ];

  const serviceAreas = [
    "Dhaka",
    "Chittagong",
    "Sylhet",
    "Rajshahi",
    "Khulna",
    "Barisal",
    "Rangpur",
    "Mymensingh",
    "Comilla",
    "Gazipur",
    "Narayanganj",
    "Bogura",
  ];

  const fade = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // TODO: submit your form data here
    setTimeout(() => setLoading(false), 800);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16 md:py-24"
    >
      {/* soft background accents */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 hidden h-[28rem] w-[28rem] rounded-full blur-3xl md:block"
        style={{ background: "linear-gradient(135deg,#60a5fa40,#a78bfa40)" }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 hidden h-[28rem] w-[28rem] rounded-full blur-3xl md:block"
        style={{ background: "linear-gradient(135deg,#f0abfc40,#fb718540)" }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* header */}
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge className="mb-4 inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-4 py-2 text-white">
            Get In Touch
          </Badge>
          <h2
            className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent font-extrabold leading-tight"
            style={{ fontSize: "clamp(1.75rem,4.5vw,3rem)" }}
          >
            Start Your Design Journey Today
          </h2>
          <p
            className="mx-auto mt-3 text-pretty text-slate-600"
            style={{ fontSize: "clamp(0.98rem,2vw,1.15rem)" }}
          >
            Ready to transform your space? Book a free consultation—let’s turn
            your ideas into a beautiful, functional reality.
          </p>
        </motion.div>

        {/* content grid
            lg+: 2 columns where the LEFT big card area equals the RIGHT 4-card grid area.
            items-stretch ensures both columns have same overall height. */}
        <div className="mt-12 grid gap-8 items-stretch lg:grid-cols-2">
          {/* LEFT: big form card (fills column height) */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="h-full"
          >
            <div className="h-full rounded-3xl bg-gradient-to-br from-fuchsia-500 via-rose-500 to-orange-500 p-[1px] shadow-xl">
              <Card className="h-full rounded-[1.4rem] border-0 bg-white/95 backdrop-blur flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-slate-900">
                    Send us a message
                  </CardTitle>
                </CardHeader>

                <CardContent className="pt-4">
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* name + email */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="relative">
                        <label className="mb-2 block text-sm font-medium">
                          Full Name
                        </label>
                        <div className="relative">
                          <Input
                            placeholder="Your full name"
                            className="h-11 pl-10"
                          />
                          <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        </div>
                      </div>

                      <div className="relative">
                        <label className="mb-2 block text-sm font-medium">
                          Email Address
                        </label>
                        <div className="relative">
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            className="h-11 pl-10"
                          />
                          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        </div>
                      </div>
                    </div>

                    {/* phone + project type */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="relative">
                        <label className="mb-2 block text-sm font-medium">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Input
                            placeholder="+880 1234 567890"
                            className="h-11 pl-10"
                          />
                          <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        </div>
                      </div>

                      <div className="relative">
                        <label className="mb-2 block text-sm font-medium">
                          Project Type
                        </label>
                        <div className="relative">
                          {/* hide native arrow + set compact chevron */}
                          <select
                            defaultValue=""
                            className="h-11 w-full appearance-none rounded-md border border-input bg-background pl-3 pr-10 text-sm leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                          >
                            <option value="" disabled>
                              Select project type
                            </option>
                            <option>Residential Design</option>
                            <option>Commercial Design</option>
                            <option>Kitchen & Bath</option>
                            <option>Consultation Only</option>
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* message */}
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Project Details
                      </label>
                      <Textarea
                        rows={5}
                        className="resize-y"
                        placeholder="Tell us about your project, budget, timeline, and any specific requirements..."
                      />
                      <p className="mt-2 text-xs text-slate-500">
                        We typically reply within 1 business day.
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 text-white hover:brightness-110"
                    >
                      {loading ? "Sending..." : "Send Message"}
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* RIGHT: 4 info cards in a 2×2 grid that together match the left card’s area */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="h-full"
          >
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-4">
              {contactInfo.map((info) => (
                <div key={info.title} className="relative">
                  {/* gradient frame + card fill the cell */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${info.gradient} p-[1px] shadow-lg`}
                  >
                    <Card className="absolute inset-0 rounded-[1.1rem] border-0 bg-white/95 backdrop-blur flex">
                      <CardContent className="flex w-full flex-col p-5">
                        <div className="flex items-start gap-4">
                          <div
                            className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white bg-gradient-to-r ${info.gradient}`}
                          >
                            <info.icon className="h-6 w-6" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="mb-1 font-semibold text-slate-900">
                              {info.title}
                            </h3>
                            <div className="space-y-0.5 text-sm text-slate-600">
                              {info.details.map((d, i) => (
                                <p key={i} className="truncate">
                                  {d}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="mt-auto" />
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* service areas — consistent tile height */}
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14"
        >
          <h3
            className="text-center font-bold text-slate-900"
            style={{ fontSize: "clamp(1.25rem,3vw,1.75rem)" }}
          >
            Our Service Area
          </h3>

          <div className="mt-6 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(140px,1fr))]">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="grid h-12 place-items-center rounded-xl border border-slate-200 bg-white/90 px-4 text-center text-sm font-medium text-slate-800 shadow-sm"
              >
                {area}
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-slate-600">
            Serving clients across Bangladesh with professional interior design
            services.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
