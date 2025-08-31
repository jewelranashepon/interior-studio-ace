"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Sparkles,
  ArrowRight,
  Heart,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-900/20 rounded-full -translate-y-36 translate-x-36 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900/20 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl shadow-lg">
                <span className="font-bold text-xl text-white">SA</span>
              </div>
              <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Studio Ace
              </span>
            </motion.div>

            <motion.p
              className="text-slate-300 mb-6 text-pretty leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Creating beautiful, functional interior spaces across Bangladesh
              for over 15 years. We transform houses into homes and offices into
              inspiring workspaces.
            </motion.p>

            <motion.div
              className="flex space-x-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.a
                href="#"
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
            </motion.div>
          </div>

          {/* Our Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">
              Our Services
            </h3>
            <ul className="space-y-3 text-slate-300">
              {[
                "Residential Design",
                "Commercial Design",
                "Kitchen & Bath",
                "Color Consultation",
                "Lighting Design",
                "Furniture Selection",
              ].map((service, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <a
                    href="#"
                    className="hover:text-white transition-colors flex items-center group"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">
              Get In Touch
            </h3>
            <div className="space-y-4 text-slate-300">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600/20 p-2 rounded-lg mt-0.5">
                  <MapPin className="h-4 w-4 text-blue-400" />
                </div>
                <div>
                  <p>House 123, Road 456</p>
                  <p>Dhanmondi, Dhaka 1205</p>
                  <p>Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-purple-600/20 p-2 rounded-lg">
                  <Phone className="h-4 w-4 text-purple-400" />
                </div>
                <div>
                  <p>+880 1234 567890</p>
                  <p>+880 9876 543210</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-amber-600/20 p-2 rounded-lg">
                  <Mail className="h-4 w-4 text-amber-400" />
                </div>
                <div>
                  <p>info@studioace.com</p>
                  <p>design@studioace.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Subscription */}
        <motion.div
          className="mt-16 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl border border-white/10 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Stay Updated
              </h3>
              <p className="text-slate-300">
                Subscribe to our newsletter for design tips and exclusive offers
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <motion.button
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-slate-400 text-sm flex items-center">
            © 2024 Studio Ace. All rights reserved. Designed with{" "}
            <Heart className="h-3 w-3 mx-1 text-rose-400" /> in Bangladesh.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              Sitemap
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
