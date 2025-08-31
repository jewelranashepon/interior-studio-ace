

"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  User,
  ArrowRight,
  Clock,
  Sparkles,
  Eye,
  Heart,
} from "lucide-react";

export function BlogSection() {
  const posts = [
    {
      title: "10 Interior Design Trends That Will Dominate 2024",
      excerpt:
        "Discover the latest trends in interior design that are shaping modern homes and offices this year.",
      author: "Sarah Johnson",
      date: "Dec 15, 2023",
      category: "Trends",
      image:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      readTime: "5 min read",
      views: "1.2K",
      likes: "89",
      color: "from-rose-500 to-pink-500",
      accentColor: "bg-rose-500",
    },
    {
      title: "How to Choose the Perfect Color Palette for Your Home",
      excerpt:
        "Learn the art of selecting colors that create harmony and reflect your personality in every room.",
      author: "Emily Rodriguez",
      date: "Dec 12, 2023",
      category: "Tips",
      image:
        "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      readTime: "7 min read",
      views: "2.4K",
      likes: "156",
      color: "from-blue-500 to-cyan-500",
      accentColor: "bg-blue-500",
    },
    {
      title: "Maximizing Small Spaces: Design Solutions That Work",
      excerpt:
        "Transform cramped spaces into functional, beautiful areas with these proven design strategies.",
      author: "Michael Chen",
      date: "Dec 10, 2023",
      category: "Solutions",
      image:
        "https://images.pexels.com/photos/7031613/pexels-photo-7031613.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      readTime: "6 min read",
      views: "1.8K",
      likes: "112",
      color: "from-purple-500 to-indigo-500",
      accentColor: "bg-purple-500",
    },
    {
      title: "Sustainable Materials for Eco-Friendly Interior Design",
      excerpt:
        "Explore environmentally conscious materials that don't compromise on style or durability.",
      author: "David Kim",
      date: "Dec 8, 2023",
      category: "Sustainability",
      image:
        "https://images.pexels.com/photos/1374125/pexels-photo-1374125.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      readTime: "8 min read",
      views: "2.1K",
      likes: "134",
      color: "from-emerald-500 to-green-500",
      accentColor: "bg-emerald-500",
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
            className="inline-flex items-center justify-center mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Badge className="px-5 py-2.5 rounded-full text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
              <Sparkles className="h-4 w-4 mr-2" />
              Latest Insights
            </Badge>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance leading-tight">
            Design{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Tips & Inspiration
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Stay updated with the latest trends, tips, and insights from our
            design experts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="h-full"
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white h-full rounded-2xl group">
                <CardContent className="p-0">
                  {/* Blog image - cropped to avoid empty top spaces */}
                  <div className="relative overflow-hidden h-48">
                    <motion.img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{ objectPosition: "center center" }}
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <Badge
                        className={`text-white text-xs font-medium px-2 py-1 shadow-md ${post.accentColor}`}
                      >
                        {post.category}
                      </Badge>
                    </div>

                    {/* Stats overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-white text-xs">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1 bg-black/30 backdrop-blur-sm rounded-full px-2 py-1">
                          <Eye className="h-3 w-3" />
                          <span>{post.views}</span>
                        </div>
                        <div className="flex items-center space-x-1 bg-black/30 backdrop-blur-sm rounded-full px-2 py-1">
                          <Heart className="h-3 w-3" />
                          <span>{post.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 mb-4 line-clamp-3 leading-relaxed text-sm">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span className="text-xs">{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span className="text-xs">{post.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-blue-600 font-medium">
                        <Clock className="h-3 w-3" />
                        <span className="text-xs">{post.readTime}</span>
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="inline-flex items-center text-blue-600 font-semibold text-sm cursor-pointer"
                    >
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="px-7 py-4 rounded-xl text-white font-semibold shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl transition-all"
            >
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
