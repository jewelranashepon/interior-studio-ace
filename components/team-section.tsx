"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  Sparkles,
  Award,
  Clock,
  Users,
} from "lucide-react";

export function TeamSection() {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Lead Interior Designer",
      experience: "12+ Years",
      specialty: "Luxury Residential",
      image:
        "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      color: "from-rose-500 to-pink-500",
      accentColor: "bg-rose-500",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      name: "Michael Chen",
      role: "Senior Architect",
      experience: "10+ Years",
      specialty: "Commercial Spaces",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      color: "from-blue-500 to-cyan-500",
      accentColor: "bg-blue-500",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      name: "Emily Rodriguez",
      role: "Creative Director",
      experience: "8+ Years",
      specialty: "Modern Minimalism",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      color: "from-purple-500 to-indigo-500",
      accentColor: "bg-purple-500",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      name: "David Kim",
      role: "Project Manager",
      experience: "15+ Years",
      specialty: "Project Coordination",
      image:
        "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      color: "from-orange-500 to-amber-500",
      accentColor: "bg-orange-500",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
  ];

  const stats = [
    {
      icon: Award,
      value: "50+",
      label: "Design Awards",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Clock,
      value: "15+",
      label: "Years Experience",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      value: "500+",
      label: "Happy Clients",
      color: "from-rose-500 to-pink-500",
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
              Our Team
            </Badge>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance leading-tight">
            Meet Our{" "}
            <span className="bg-gradient-to-r from-fuchsia-600 to-orange-500 bg-clip-text text-transparent">
              Expert Team
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto text-pretty">
            Our talented team of designers and architects bring years of
            experience and creative vision to every project
          </p>
        </motion.div>

        {/* Team stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} mb-4`}
              >
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {stat.value}
              </div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="h-full"
            >
              <Card className="group not-prose overflow-hidden bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full rounded-2xl p-0">
                <CardContent className="p-0">
                  {/* Media area (gap-proof) */}
                  <div className="relative h-80 overflow-hidden rounded-t-2xl leading-none [line-height:0]">
                    <motion.img
                      src={member.image}
                      alt={member.name}
                      className="absolute inset-0 block m-0 align-middle w-full h-full object-cover will-change-transform"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />

                    {/* Dark veil on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Social links overlay */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                      <motion.div
                        initial={{ y: 16, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {member.social?.linkedin && (
                          <a
                            href={member.social.linkedin}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${member.name} on LinkedIn`}
                            className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition"
                          >
                            <Linkedin className="h-4 w-4 text-white" />
                          </a>
                        )}
                        {member.social?.twitter && (
                          <a
                            href={member.social.twitter}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${member.name} on X (Twitter)`}
                            className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition"
                          >
                            <Twitter className="h-4 w-4 text-white" />
                          </a>
                        )}
                        {member.social?.instagram && (
                          <a
                            href={member.social.instagram}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${member.name} on Instagram`}
                            className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition"
                          >
                            <Instagram className="h-4 w-4 text-white" />
                          </a>
                        )}
                        {member.social?.email && (
                          <a
                            href={`mailto:${member.social.email}`}
                            aria-label={`Email ${member.name}`}
                            className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition"
                          >
                            <Mail className="h-4 w-4 text-white" />
                          </a>
                        )}
                      </motion.div>
                    </div>

                    {/* Experience badge */}
                    <div className="absolute top-4 left-4">
                      <Badge
                        className={`text-white text-xs font-medium px-3 py-1 shadow-md ${member.accentColor}`}
                      >
                        {member.experience}
                      </Badge>
                    </div>
                  </div>

                  {/* Text block */}
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-800 transition-colors">
                      {member.name}
                    </h3>
                    <p
                      className={`font-semibold mb-3 bg-gradient-to-r ${member.color} bg-clip-text text-transparent`}
                    >
                      {member.role}
                    </p>
                    <div className="text-sm text-slate-600 bg-slate-50 rounded-lg py-2 px-3">
                      {member.specialty}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Ready to work with our team?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Let's discuss your project and how our expert team can bring your
              vision to life.
            </p>
            <motion.div
              className="flex flex-wrap justify-center gap-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <button className="px-6 py-3 rounded-xl text-white font-semibold shadow-lg bg-gradient-to-r from-fuchsia-600 via-rose-500 to-orange-500 hover:brightness-110 hover:shadow-xl transition-all">
                Schedule Consultation
              </button>
              <button className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-all">
                Meet the Team
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
