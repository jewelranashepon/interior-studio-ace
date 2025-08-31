"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquare,
  Palette,
  Hammer,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      icon: MessageSquare,
      title: "Consultation",
      description:
        "We start with understanding your vision, needs, and budget through detailed consultation.",
      color: "from-blue-500 to-cyan-500",
      accentColor: "bg-blue-500",
      bgGradient: "from-blue-50 to-cyan-50",
      delay: 0.1,
      image:
        "https://images.pexels.com/photos/7689817/pexels-photo-7689817.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: Palette,
      title: "Design & Planning",
      description:
        "Our team creates detailed designs and 3D visualizations to bring your vision to life.",
      color: "from-purple-500 to-pink-500",
      accentColor: "bg-purple-500",
      bgGradient: "from-purple-50 to-pink-50",
      delay: 0.2,
      image:
        "https://images.pexels.com/photos/955395/pexels-photo-955395.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: Hammer,
      title: "Implementation",
      description:
        "Professional execution with quality materials and skilled craftsmen ensuring perfection.",
      color: "from-orange-500 to-red-500",
      accentColor: "bg-orange-500",
      bgGradient: "from-orange-50 to-red-50",
      delay: 0.3,
      image:
        "https://images.pexels.com/photos/7031607/pexels-photo-7031607.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      icon: CheckCircle,
      title: "Final Delivery",
      description:
        "Complete project handover with quality assurance and ongoing support for your satisfaction.",
      color: "from-green-500 to-emerald-500",
      accentColor: "bg-green-500",
      bgGradient: "from-green-50 to-emerald-50",
      delay: 0.4,
      image:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-rose-100/40 rounded-full -translate-y-36 translate-x-36 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/40 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center justify-center mb-5"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Badge className="px-5 py-2.5 rounded-full text-white bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 shadow-md">
              <Sparkles className="h-4 w-4 mr-2" />
              Our Process
            </Badge>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance">
            How We Transform{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-orange-500 bg-clip-text text-transparent">
              Your Space
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto text-pretty">
            Our proven 4-step process ensures exceptional results from concept
            to completion
          </p>
        </motion.div>

        {/* 4-column grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: step.delay }}
              whileHover={{ y: -8 }}
              className="h-full"
            >
              <Card className="not-prose bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full rounded-2xl overflow-hidden group p-0">
                {/* Process image (gap-proof) */}
                <div className="relative h-56 overflow-hidden rounded-t-2xl leading-none [line-height:0]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="absolute inset-0 block m-0 align-middle w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 select-none pointer-events-none"
                  />

                  {/* Soft veil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Icon */}
                  <div className="absolute top-4 right-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl grid place-items-center shadow-lg bg-gradient-to-r ${step.color} text-white`}
                      whileHover={{ scale: 1.08, rotate: 3 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 16,
                      }}
                    >
                      <step.icon className="h-6 w-6" />
                    </motion.div>
                  </div>

                  {/* Accent bar */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-1 ${step.accentColor}`}
                  />
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-pretty leading-relaxed mb-4 text-sm">
                    {step.description}
                  </p>

                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="inline-flex items-center text-sm font-medium text-blue-600 cursor-pointer"
                  >
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </motion.div>
                </CardContent>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.bgGradient} opacity-5`}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Process Flow Line - Updated for grid layout */}
        <motion.div
          className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl z-0"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <div className="h-1 bg-gradient-to-r from-blue-400 via-purple-400 via-orange-400 to-green-400 opacity-40 rounded-full" />
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Ready to start your project?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Let's discuss your vision and how our process can bring it to
              life.
            </p>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <button className="px-6 py-3 rounded-xl text-white font-semibold shadow-lg bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 hover:brightness-110 hover:shadow-xl transition-all">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5 inline" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
