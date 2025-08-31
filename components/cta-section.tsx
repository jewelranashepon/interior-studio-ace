"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Phone,
  Sparkles,
  CheckCircle,
  Award,
  Clock,
  Heart,
  Star,
} from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-900/30 rounded-full -translate-y-40 translate-x-40 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-900/30 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(30deg,#ffffff12_1px,transparent_1px),linear-gradient(-30deg,#ffffff12_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Text */}
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="inline-flex items-center mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-fuchsia-500/30"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Sparkles className="h-4 w-4 mr-2 text-fuchsia-400" />
              <span className="text-sm font-medium text-fuchsia-100">
                Exclusive Offer
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 text-balance leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Transform Your Space with{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-rose-400 bg-clip-text text-transparent">
                Luxury Design
              </span>
            </motion.h2>

            <motion.p
              className="text-xl mb-8 text-pretty text-slate-300 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Experience the pinnacle of interior design excellence. Our
              award-winning team creates breathtaking spaces that blend beauty,
              function, and luxury.
            </motion.p>

            {/* Benefits List */}
            <motion.div
              className="space-y-4 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex items-center">
                <div className="bg-fuchsia-900/50 p-2 rounded-lg mr-4 border border-fuchsia-700/30">
                  <Award className="h-5 w-5 text-fuchsia-400" />
                </div>
                <span className="text-slate-200">50+ Design Awards</span>
              </div>
              <div className="flex items-center">
                <div className="bg-rose-900/50 p-2 rounded-lg mr-4 border border-rose-700/30">
                  <Star className="h-5 w-5 text-rose-400" />
                </div>
                <span className="text-slate-200">Premium Materials</span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-900/50 p-2 rounded-lg mr-4 border border-purple-700/30">
                  <Clock className="h-5 w-5 text-purple-400" />
                </div>
                <span className="text-slate-200">15+ Years Experience</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:from-fuchsia-700 hover:to-rose-700 text-white text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all w-full sm:w-auto border border-fuchsia-500/30"
                >
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Begin Your Project
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-fuchsia-500/40 hover:bg-fuchsia-900/30 hover:border-fuchsia-500/60 text-lg px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm hover:shadow-md transition-all w-full sm:w-auto"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  +880 1234 567890
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Luxury Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-slate-800/70 to-slate-900/90 rounded-2xl p-1 shadow-2xl border border-fuchsia-500/20">
              <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-rose-600 mb-4 shadow-lg">
                    <Star className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Premium Package
                  </h3>
                  <p className="text-slate-400">
                    Limited availability for luxury projects
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
                    <span className="text-slate-300">Design Consultation</span>
                    <span className="text-fuchsia-400 font-semibold">
                      COMPLIMENTARY
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
                    <span className="text-slate-300">3D Renderings</span>
                    <span className="text-fuchsia-400 font-semibold">
                      INCLUDED
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
                    <span className="text-slate-300">Premium Materials</span>
                    <span className="text-fuchsia-400 font-semibold">
                      ACCESS
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-300">Project Management</span>
                    <span className="text-fuchsia-400 font-semibold">
                      DEDICATED
                    </span>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all border border-fuchsia-500/30">
                    Reserve Your Spot
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>

                <p className="text-center text-slate-400 text-sm mt-4">
                  Only 3 spots available this month
                </p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-fuchsia-500/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-rose-500/20 rounded-full blur-xl"></div>

            {/* Floating elements */}
            <motion.div
              className="absolute -top-2 -right-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="w-4 h-4 bg-fuchsia-400/40 rounded-full"></div>
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -left-6"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            >
              <div className="w-3 h-3 bg-rose-400/40 rounded-full"></div>
            </motion.div>
          </motion.div>
        </div>

        {/* Testimonial Quote */}
        <motion.div
          className="mt-16 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50">
            <div className="flex justify-center mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
            </div>
            <p className="text-lg italic text-slate-200 mb-4">
              "Studio Ace transformed our penthouse into a luxurious sanctuary.
              Their attention to detail and access to premium materials made all
              the difference."
            </p>
            <div className="text-slate-400 font-medium">
              - The Khan Residence
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
