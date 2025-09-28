// "use client";

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowRight,
//   Play,
//   ChevronLeft,
//   ChevronRight,
//   Star,
//   Award,
//   Users,
//   Calendar,
// } from "lucide-react";
// import { Button } from "./ui/button";
// import ServiceSidebar from "./ServiceSidebar";

// export function HeroSection() {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const heroImages = [
//     {
//       src: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
//       alt: "Luxury modern living room",
//       title: "Luxury Living Redefined",
//       subtitle: "Where Elegance Meets Comfort",
//     },
//     {
//       src: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
//       alt: "Minimalist bedroom",
//       title: "Serene Bedroom Sanctuaries",
//       subtitle: "Rest in Perfect Harmony",
//     },
//     {
//       src: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
//       alt: "Contemporary kitchen",
//       title: "Culinary Masterpieces",
//       subtitle: "Where Function Meets Beauty",
//     },
//     {
//       src: "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
//       alt: "Elegant dining room",
//       title: "Sophisticated Dining",
//       subtitle: "Gather in Style",
//     },
//     {
//       src: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
//       alt: "Luxury bathroom",
//       title: "Spa-Like Retreats",
//       subtitle: "Indulge in Luxury",
//     },
//   ];

//   useEffect(() => {
//     const t = setInterval(
//       () => setCurrentSlide((p) => (p + 1) % heroImages.length),
//       6000
//     );
//     return () => clearInterval(t);
//   }, []);

//   const nextSlide = () => setCurrentSlide((p) => (p + 1) % heroImages.length);
//   const prevSlide = () =>
//     setCurrentSlide((p) => (p - 1 + heroImages.length) % heroImages.length);

//   return (
//     <section
//       id="home"
//       className="
//         relative isolate overflow-hidden h-[85vh]
//         bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900
//       "
//       /* height strategy: ensure a stable hero without forcing content overlap */
//     >

//        {/* === Service Sidebar === */}
//       <div
//         className="
//           absolute top-1/2 left-10
//           -translate-y-1/2
//           z-20
//         "
//       >
//         <ServiceSidebar
//           onSelect={(item) => console.log("Selected:", item)}
//           onSearch={(q) => console.log("Search:", q)}
//         />
//       </div>

//       {/* Background (bounded) */}
//       <div className="absolute inset-0 -z-10">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={currentSlide}
//             className="absolute inset-0"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <img
//               src={heroImages[currentSlide].src}
//               alt={heroImages[currentSlide].alt}
//               className="w-full h-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-br from-blue-900/45 via-purple-900/35 to-slate-900/45" />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Content container: keeps layout from colliding on zoom */}
//       <div
//         className="
//           container mx-auto px-4 sm:px-6 lg:px-8
//           pt-10 md:pt-14
//           pb-10 md:pb-14
//         "
//       >
//         {/* Navigation arrows: smaller, non-overlapping, hidden on very small screens */}
//         <div className="relative">
//           <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
//             <button
//               onClick={prevSlide}
//               className="
//                 pointer-events-auto
//                 hidden xs:flex items-center justify-center
//                 bg-white/10 hover:bg-white/20
//                 backdrop-blur-xl rounded-xl
//                 p-2.5 md:p-3 border border-white/20 shadow-lg
//               "
//               aria-label="Previous slide"
//             >
//               <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-white" />
//             </button>
//             <button
//               onClick={nextSlide}
//               className="
//                 pointer-events-auto
//                 hidden xs:flex items-center justify-center
//                 bg-white/10 hover:bg-white/20
//                 backdrop-blur-xl rounded-xl
//                 p-2.5 md:p-3 border border-white/20 shadow-lg
//               "
//               aria-label="Next slide"
//             >
//               <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-white" />
//             </button>
//           </div>

//           {/* Main text block (uses clamp + min-w-0 to avoid overflow on zoom) */}
//           <div className="text-center text-white mx-auto max-w-5xl min-w-0">
//             {/* badge */}
//             <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 mb-4 sm:mb-5">
//               <Star className="h-4 w-4 text-amber-300 mr-2" />
//               <span className="text-white/90 font-semibold text-[0.85rem] sm:text-sm md:text-base">
//                 Award-Winning Design Studio
//               </span>
//               <Star className="h-4 w-4 text-amber-300 ml-2" />
//             </div>

//             {/* title with clamp: never too big to collide when zoomed */}
//             <AnimatePresence mode="wait">
//               <motion.h1
//                 key={currentSlide}
//                 className="
//                   font-bold mb-2 sm:mb-3 leading-tight text-balance
//                 "
//                 style={{
//                   fontSize: "clamp(1.6rem, 5vw, 4rem)",
//                 }} /* ~26px–56px */
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -8 }}
//                 transition={{ duration: 0.4 }}
//               >
//                 <span className="bg-gradient-to-r from-white via-blue-100 via-purple-100 to-pink-100 bg-clip-text text-transparent">
//                   {heroImages[currentSlide].title}
//                 </span>
//               </motion.h1>
//             </AnimatePresence>

//             {/* subtitle with clamp */}
//             <AnimatePresence mode="wait">
//               <motion.p
//                 key={currentSlide}
//                 className="font-light text-blue-100 mb-3 sm:mb-4 text-pretty"
//                 style={{
//                   fontSize: "clamp(0.95rem, 2.2vw, 1.5rem)",
//                 }} /* ~15px–22px */
//                 initial={{ opacity: 0, y: 8 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -6 }}
//                 transition={{ duration: 0.35 }}
//               >
//                 {heroImages[currentSlide].subtitle}
//               </motion.p>
//             </AnimatePresence>

//             <p
//               className="
//                 mx-auto max-w-3xl text-gray-200/90 font-light
//                 mb-6 sm:mb-7 md:mb-8
//                 text-pretty
//               "
//               style={{
//                 fontSize: "clamp(0.95rem, 1.8vw, 1.25rem)",
//               }} /* ~15px–18px */
//             >
//               Transform your space into a masterpiece with our interior design
//               expertise—from concept to completion.
//             </p>

//             {/* CTAs: wrap safely on zoom */}
//             <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5 md:gap-4 mb-6 sm:mb-8">
//               <Button
//                 className="
//                   bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
//                   hover:from-blue-700 hover:via-purple-700 hover:to-pink-700
//                   text-white text-lg
//                   px-5 sm:px-8 py-5 rounded-full border border-white/20
//                 "
//               >
//                 Start Your Dream Project
//                 <ArrowRight className="ml-2 h-5 w-5" />
//               </Button>

//               <Button
//                 variant="outline"
//                 className="
//                   text-white text-lg border border-white/40
//                   hover:bg-white/10
//                   px-5 sm:px-8 py-5 rounded-full
//                   backdrop-blur-xl bg-white/5
//                 "
//               >
//                 <Play className="mr-2 h-5 w-5" />
//                 Watch Our Portfolio
//               </Button>
//             </div>
//           </div>

//           {/* Stats grid: auto-fit, minmax → prevents squeeze/overlap at any zoom */}
//           <div
//             className="
//               mx-auto mt-6 sm:mt-8
//               w-full max-w-6xl
//               grid gap-3 sm:gap-4
//               [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]
//             "
//           >
//             {[
//               {
//                 number: "500+",
//                 label: "Projects Completed",
//                 icon: Award,
//                 gradient: "from-blue-400 via-cyan-400 to-teal-400",
//                 bgGradient: "from-blue-500/15 via-cyan-500/15 to-teal-500/15",
//               },
//               {
//                 number: "15+",
//                 label: "Years Experience",
//                 icon: Calendar,
//                 gradient: "from-purple-400 via-violet-400 to-indigo-400",
//                 bgGradient:
//                   "from-purple-500/15 via-violet-500/15 to-indigo-500/15",
//               },
//               {
//                 number: "98%",
//                 label: "Client Satisfaction",
//                 icon: Users,
//                 gradient: "from-pink-400 via-rose-400 to-red-400",
//                 bgGradient: "from-pink-500/15 via-rose-500/15 to-red-500/15",
//               },
//               {
//                 number: "50+",
//                 label: "Design Awards",
//                 icon: Star,
//                 gradient: "from-amber-400 via-orange-400 to-yellow-400",
//                 bgGradient:
//                   "from-amber-500/15 via-orange-500/15 to-yellow-500/15",
//               },
//             ].map((stat, i) => (
//               <div
//                 key={i}
//                 className={`min-w-0 text-center bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-4 sm:p-5 border border-white/15 shadow-lg`}
//               >
//                 <div
//                   className={`mx-auto mb-2.5 w-10 h-10 rounded-xl grid place-items-center bg-gradient-to-br ${stat.gradient}`}
//                 >
//                   <stat.icon className="h-5 w-5 text-white" />
//                 </div>
//                 <div
//                   className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}
//                 >
//                   {stat.number}
//                 </div>
//                 <div className="text-sm text-white/90 font-medium">
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Indicators: wrap on small widths to avoid overlap */}
//           <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2">
//             {heroImages.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentSlide(index)}
//                 className={`
//                   rounded-full transition-all
//                   ${
//                     index === currentSlide
//                       ? "w-8 h-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
//                       : "w-2.5 h-2.5 bg-white/40 hover:bg-white/60"
//                   }
//                 `}
//                 aria-label={`Go to slide ${index + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* subtle bottom fade (bounded) */}
//       <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-t from-slate-900/50 to-transparent" />
//     </section>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, Search } from "lucide-react";
import ServiceSidebar from "./ServiceSidebar";

type HeroProps = {
  brand?: string;
};

export function HeroSection({ brand = "NAMESA INTERIOR" }: HeroProps) {
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();

  const heroImages = useMemo(
    () => [
      {
        src: "image1.jpg",
        alt: "Luxury modern living room",
      },
      {
        src: "image2.jpg",
        alt: "Minimalist bedroom",
      },
      {
        src: "image3.jpg",
        alt: "Contemporary kitchen",
      },
      {
        src: "image4.jpg",
        alt: "Elegant dining room",
      },
      {
        src: "image5.jpg",
        alt: "Luxury bathroom",
      },
    ],
    []
  );

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(
      () => setCurrent((p) => (p + 1) % heroImages.length),
      6000
    );
    return () => clearInterval(t);
  }, [heroImages.length, reduce]);

  return (
    <section
      id="home"
      className="relative isolate h-[85vh] min-h-[620px] w-full overflow-hidden bg-white"
    >
      {/* ===== Colorful background slides (subtle vignette only) ===== */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <motion.img
              src={heroImages[current].src}
              alt={heroImages[current].alt}
              className="h-full w-full object-cover"
              initial={{ scale: 1.03 }}
              animate={{ scale: reduce ? 1.0 : 1.08 }}
              transition={{ duration: 6, ease: "linear" }}
            />
            {/* keep colors, only a faint vignette for readability */}
            <div className="absolute inset-0 bg-[radial-gradient(85%_65%_at_55%_45%,rgba(0,0,0,0.18),transparent_60%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ===== Thin vertical divider on the extreme left ===== */}
      <div className="absolute left-0 top-0 z-20 h-full w-[1px] bg-black/10" />

      {/* ===== Your sidebar (no extra wrapper/title added) ===== */}
      <div
        className="
          absolute top-4/9 left-10
          -translate-y-1/2
          z-20
        "
      >
        <ServiceSidebar
          onSelect={(item) => console.log("Selected:", item)}
          onSearch={(q) => console.log("Search:", q)}
        />
      </div>

      {/* ===== Bottom translucent bar with icons & brand ===== */}
      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex w-full items-center justify-between gap-4 border-t border-black/10 bg-white/40 px-4 py-3 backdrop-blur-sm md:px-6">
          <div className="flex items-center gap-3">
            <button
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/70 text-gray-700 shadow-sm hover:bg-white"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              aria-label="Search"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/70 text-gray-700 shadow-sm hover:bg-white"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          <div className="hidden flex-1 md:block">
            <div className="h-px w-full bg-black/10" />
          </div>

          <div className="select-none text-[26px] md:text-[34px] font-[550] tracking-[0.25em] text-gray-900/95">
            {brand}
          </div>
        </div>
      </div>
    </section>
  );
}
