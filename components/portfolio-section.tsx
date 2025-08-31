"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink, Eye, Heart, Sparkles } from "lucide-react";

export function PortfolioSection() {
  const projects = [
    {
      title: "Modern Living Room",
      category: "Residential",
      image:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description:
        "A contemporary living space featuring clean lines and natural materials.",
      color: "from-rose-500 to-pink-500",
      accentColor: "bg-rose-500",
      views: "2.5k",
      likes: "180",
    },
    {
      title: "Luxury Bedroom Suite",
      category: "Residential",
      image:
        "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      description:
        "Elegant bedroom design with premium finishes and comfortable luxury.",
      color: "from-blue-500 to-cyan-500",
      accentColor: "bg-blue-500",
      views: "3.2k",
      likes: "245",
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      image:
        "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description:
        "Professional workspace designed for productivity and collaboration.",
      color: "from-purple-500 to-indigo-500",
      accentColor: "bg-purple-500",
      views: "1.8k",
      likes: "156",
    },
    {
      title: "Gourmet Kitchen",
      category: "Kitchen",
      image:
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description:
        "Functional kitchen design with high-end appliances and storage solutions.",
      color: "from-orange-500 to-red-500",
      accentColor: "bg-orange-500",
      views: "4.1k",
      likes: "320",
    },
    {
      title: "Spa Bathroom",
      category: "Bathroom",
      image:
        "https://images.pexels.com/photos/7080407/pexels-photo-7080407.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description:
        "Luxurious bathroom retreat with spa-like amenities and finishes.",
      color: "from-green-500 to-emerald-500",
      accentColor: "bg-green-500",
      views: "2.9k",
      likes: "210",
    },
    {
      title: "Restaurant Interior",
      category: "Commercial",
      image:
        "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description:
        "Inviting restaurant space that enhances the dining experience.",
      color: "from-teal-500 to-blue-500",
      accentColor: "bg-teal-500",
      views: "3.7k",
      likes: "280",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="portfolio"
      className="py-24 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden"
    >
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
              Our Portfolio
            </Badge>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance leading-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-orange-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto text-pretty leading-relaxed">
            Discover our transformative designs that blend aesthetic beauty with
            functional excellence, creating spaces that enhance daily life and
            business success.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="h-full"
            >
              <Card className="group not-prose overflow-hidden bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-500 h-full rounded-2xl p-0 flex flex-col">
                <CardContent className="p-0 flex flex-col grow">
                  {/* Media area (gap-proof) */}
                  <div className="relative overflow-hidden h-64 rounded-t-2xl leading-none [line-height:0]">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 block m-0 align-middle w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 select-none pointer-events-none"
                    />

                    {/* Hover veil + CTA (desktop only) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 hidden md:flex items-end p-6">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="w-full"
                      >
                        <Button
                          size="sm"
                          className={`w-full bg-gradient-to-r ${project.color} text-white border-0 shadow-md hover:shadow-lg`}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Project
                        </Button>
                      </motion.div>
                    </div>

                    {/* Top-right counters */}
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center text-slate-800 text-xs font-medium shadow-sm">
                        <Eye className="h-3 w-3 mr-1" />
                        {project.views}
                      </div>
                      <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center text-slate-800 text-xs font-medium shadow-sm">
                        <Heart className="h-3 w-3 mr-1" />
                        {project.likes}
                      </div>
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <Badge
                        className={`text-white text-xs font-medium px-3 py-1 shadow-md ${project.accentColor}`}
                      >
                        {project.category}
                      </Badge>
                    </div>

                    {/* Accent bar */}
                    <div
                      className={`absolute bottom-0 left-0 w-full h-1 ${project.accentColor}`}
                    />
                  </div>

                  {/* Text block */}
                  <div className="p-6 grow">
                    <h3 className="font-bold text-xl mb-3 text-slate-900 group-hover:text-slate-800 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm text-pretty leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom button (always visible) */}
                  <div className="px-6 pb-6 pt-0 mt-auto">
                    <Button
                      className={`w-full font-medium text-white bg-gradient-to-r ${project.color} hover:shadow-md hover:brightness-110 border-0 transition-all rounded-lg py-3`}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Ready to create your dream space?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Explore our complete portfolio and discover how we can transform
              your vision into reality.
            </p>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                className="px-7 py-4 rounded-xl text-white font-semibold shadow-lg bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 hover:brightness-110 hover:shadow-xl transition-all"
              >
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
