"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, Sparkles, HelpCircle } from "lucide-react";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does a typical interior design project take?",
      answer:
        "Project timelines vary based on scope and complexity. A single room typically takes 4–6 weeks, while full home renovations can take 3–6 months. We provide detailed timelines during consultation.",
      category: "Project Timeline",
    },
    {
      question: "Do you work within specific budgets?",
      answer:
        "Yes. We tailor plans to your budget and maximize value. During consultation, we align on budget and show multiple options at different price points.",
      category: "Budget & Pricing",
    },
    {
      question: "Can you work with existing furniture and decor?",
      answer:
        "Absolutely. We assess what you already own and integrate meaningful pieces seamlessly, recommending complementary additions where helpful.",
      category: "Design Process",
    },
    {
      question: "Do you provide 3D visualizations?",
      answer:
        "Yes. You'll receive detailed 3D renderings and virtual walkthroughs before build-out so you can approve with confidence.",
      category: "Visualization",
    },
    {
      question: "What areas do you serve?",
      answer:
        "Primarily Dhaka and surrounding regions. For projects outside our main area, we offer special consultations—contact us to discuss your location.",
      category: "Service Area",
    },
    {
      question: "Do you handle permits and contractors?",
      answer:
        "Yes. We manage permits, vendors, and contractors end-to-end with quality checks at each milestone.",
      category: "Project Management",
    },
  ];

  // Color gradients for each FAQ item
  const gradients = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-amber-500 to-orange-500",
    "from-emerald-500 to-teal-500",
    "from-violet-500 to-indigo-500",
    "from-rose-500 to-red-500",
  ];

  const sectionFade = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50/30 py-20">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100/40 rounded-full -translate-y-36 translate-x-36 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-100/40 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center justify-center mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Badge className="px-5 py-2.5 rounded-full text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
              <Sparkles className="h-4 w-4 mr-2" />
              FAQs
            </Badge>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance leading-tight">
            Frequently{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Asked Questions
            </span>
          </h2>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto text-pretty leading-relaxed">
            Find answers to common questions about our interior design services
            and process.
          </p>
        </motion.div>

        {/* FAQ Grid - 2 columns on larger screens */}
        <div className="grid md:grid-cols-1 gap-6 max-w-6xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const grad = gradients[index % gradients.length];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden group">
                  <CardContent className="p-0">
                    {/* FAQ Header */}
                    <motion.button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-2xl"
                      whileHover={{
                        backgroundColor: "rgba(241, 245, 249, 0.7)",
                      }}
                      transition={{ duration: 0.15 }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${grad} shadow-md mt-0.5`}
                        >
                          <HelpCircle className="h-5 w-5 text-white" />
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-semibold text-slate-500 mb-1">
                            {faq.category}
                          </div>
                          <h3 className="text-lg font-semibold text-slate-900 pr-8">
                            {faq.question}
                          </h3>
                        </div>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0"
                      >
                        <div
                          className={`p-2 rounded-lg bg-gradient-to-r ${grad} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}
                        >
                          <ChevronDown
                            className={`h-5 w-5 ${
                              isOpen ? "text-blue-600" : "text-slate-600"
                            }`}
                          />
                        </div>
                      </motion.div>
                    </motion.button>

                    {/* FAQ Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${index}`}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 text-slate-700 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Still have questions?
            </h3>
            <p className="text-slate-600 mb-6">
              We're here to help. Contact our team for personalized assistance
              with your project.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl text-white font-semibold shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
