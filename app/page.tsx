"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { TeamSection } from "@/components/team-section"
import { CTASection } from "@/components/cta-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { BlogSection } from "@/components/blog-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import WhyChooseUs from "@/components/WhyChooseUs"
import WhyChooseOurCompany from "@/components/WhyChooseOurCompany"

export default function HomePage() {
  return (
    <motion.main
      className="min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <HeroSection />
      <WhyChooseUs />
      <WhyChooseOurCompany />
      {/* <AboutSection /> */}
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection />
      <TeamSection />
      <CTASection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      {/* <ContactSection /> */}
      <Footer />
    </motion.main>
  )
}
