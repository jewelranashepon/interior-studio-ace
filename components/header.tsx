import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      className="relative bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 shadow-2xl sticky top-0 z-50 backdrop-blur-xl border-b border-white/20"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Top contact bar */}
      <div className="hidden lg:block bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 text-white py-2">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-blue-300" />
                <span className="font-medium">+880 1234 567890</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-purple-300" />
                <span className="font-medium">info@studioace.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-amber-300" />
                <span className="font-medium">Dhaka, Bangladesh</span>
              </div>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2 text-green-300" />
              <span className="font-medium">Mon - Sat: 9:00 AM - 6:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <motion.div
            className="flex items-center group cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <div className="relative">
              <motion.div
                className="w-14 h-14 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 rounded-2xl shadow-xl flex items-center justify-center group-hover:shadow-2xl transition-shadow duration-300"
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="font-bold text-2xl text-white tracking-wider">
                  SA
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full border-2 border-white shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div className="ml-4">
              <motion.span
                className="text-3xl font-bold bg-gradient-to-r from-blue-800 via-purple-700 to-blue-900 bg-clip-text text-transparent leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Studio Ace
              </motion.span>
              <motion.p
                className="text-sm text-gray-600 font-medium tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Premium Interior Design
              </motion.p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {[
              { name: "Home", color: "from-blue-600 to-blue-700" },
              { name: "About", color: "from-purple-600 to-purple-700" },
              { name: "Services", color: "from-indigo-600 to-indigo-700" },
              { name: "Portfolio", color: "from-violet-600 to-violet-700" },
              { name: "Reviews", color: "from-pink-600 to-pink-700" },
              { name: "Contact", color: "from-rose-600 to-rose-700" },
            ].map((item, index) => (
              <motion.a
                key={item.name}
                href={`#${item.name.toLowerCase()}`}
                className="relative px-4 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-xl transition-all duration-300 group overflow-hidden"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <span className="relative z-10">{item.name}</span>
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl`}
                />
                <motion.div
                  className={`absolute bottom-0 left-1/2 w-0 h-1 bg-gradient-to-r ${item.color} rounded-full`}
                  whileHover={{ width: "80%", x: "-50%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* CTA Section */}
          <div className="hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
            >
              <Button className="relative overflow-hidden group shadow-xl">
                <motion.div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center">
                  Get Free Quote
                  <motion.div
                    className="ml-2"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </span>
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <motion.button
            className="lg:hidden p-3 rounded-xl hover:bg-white/50 backdrop-blur-sm transition-all duration-200 shadow-lg border border-white/30"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-2xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6">
                <nav className="flex flex-col space-y-2 mb-6">
                  {[
                    { name: "Home", color: "from-blue-600 to-blue-700" },
                    { name: "About", color: "from-purple-600 to-purple-700" },
                    {
                      name: "Services",
                      color: "from-indigo-600 to-indigo-700",
                    },
                    {
                      name: "Portfolio",
                      color: "from-violet-600 to-violet-700",
                    },
                    { name: "Reviews", color: "from-pink-600 to-pink-700" },
                    { name: "Contact", color: "from-rose-600 to-rose-700" },
                  ].map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={`#${item.name.toLowerCase()}`}
                      className="relative px-4 py-3 text-gray-700 hover:text-white font-medium rounded-xl transition-all duration-300 group overflow-hidden"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="relative z-10">{item.name}</span>
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`}
                      />
                    </motion.a>
                  ))}
                </nav>

                {/* Mobile contact info */}
                <div className="border-t border-gray-200 pt-6 space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-5 w-5 mr-3 text-blue-600" />
                    <span className="font-medium">+880 1234 567890</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-5 w-5 mr-3 text-purple-600" />
                    <span className="font-medium">info@studioace.com</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-5 w-5 mr-3 text-amber-600" />
                    <span className="font-medium">Dhaka, Bangladesh</span>
                  </div>
                </div>

                <Button className="w-full" size="lg">
                  Get Free Quote
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 via-pink-500 to-amber-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
      />

      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-4 right-20 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-4 left-20 w-24 h-24 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
    </motion.header>
  );
}
