"use client";

import { motion, useInView } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AboutHeroAnimation } from "@/components/AboutHeroAnimation";
import {
  Users,
  Target,
  Star,
  Lightbulb,
  Handshake,
  Shield,
  Globe,
  TrendingUp,
  Award,
  Rocket,
  Heart,
  Zap,
  CheckCircle,
  ArrowRight,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const values = [
  {
    icon: Users,
    title: "People",
    description: "Our greatest asset. We invest in our team's growth and well-being.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Target,
    title: "Customer Success",
    description: "Your success is our success. We go above and beyond for our clients.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "We strive for excellence in everything we do, every single day.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Embracing new ideas and technologies to stay ahead of the curve.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Handshake,
    title: "Teamwork",
    description: "Collaboration across all levels drives our collective success.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Shield,
    title: "Openness",
    description: "Transparent communication and honest relationships with all stakeholders.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Globe,
    title: "Social Responsibility",
    description: "Giving back to communities and making a positive impact.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: TrendingUp,
    title: "Sustained Profitability",
    description: "Building long-term value for sustainable growth.",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
];

const features = [
  {
    icon: Award,
    title: "Industry Leadership",
    description: "Recognized leaders in multiple sectors with a proven track record of success.",
    image: "/images/industryleadership.jpg",
  },
  {
    icon: Rocket,
    title: "Rapid Growth",
    description: "Exponential expansion through strategic partnerships and innovation.",
    image: "/images/rapidgrowth.jpg",
  },
  {
    icon: Heart,
    title: "Client-Centric Approach",
    description: "Your goals drive our actions. We're committed to your success.",
    image: "/images/clentcentricaproch.jg.webp",
  },
  {
    icon: Zap,
    title: "Agile Operations",
    description: "Quick adaptation to market changes and emerging opportunities.",
    image: "/images/agileoperation.jpg",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/about-us-hero.jpg')] bg-cover bg-center opacity-10" />
        
        {/* Animated Constellation Network - Background */}
        <div className="absolute inset-0 opacity-40">
          <AboutHeroAnimation />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              About{" "}
              <span className="text-white">
                Skyloft
              </span>
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed max-w-3xl mx-auto">
              A leading conglomerate committed to excellence, innovation, and sustainable growth across diverse industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-[#0B1425]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block mb-4">
                <div className="px-4 py-1.5 bg-[#1A2538] rounded-full border border-[#1A2538]">
                  <span className="text-sm font-semibold text-[#00D4FF]">OUR STORY</span>
                </div>
              </div>
              <h2 className="text-4xl font-black mb-6 text-white">
                Building the{" "}
                <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                  Future
                </span>{" "}
                Together
              </h2>
              <p className="text-[#C0D4FF] leading-relaxed mb-4 text-lg">
                Skyloft Group of Companies was founded with a vision to create a diversified business conglomerate that drives innovation and delivers exceptional value across multiple sectors.
              </p>
              <p className="text-[#C0D4FF] leading-relaxed mb-4 text-lg">
                From our humble beginnings, we have grown into a dynamic group of companies including <span className="font-semibold text-[#00D4FF]">Undulus International</span>, <span className="font-semibold text-[#00D4FF]">Sandpiper</span>, and <span className="font-semibold text-[#00D4FF]">Black & White Osprey</span>, each excelling in their respective domains.
              </p>
              <p className="text-[#C0D4FF] leading-relaxed text-lg">
                Our commitment to excellence, customer success, and sustainable growth has made us a trusted partner for businesses across Pakistan and beyond.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/our-business"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1"
                >
                  Our Companies
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center px-6 py-3 bg-transparent text-[#00D4FF] font-bold rounded-full border-2 border-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#0B1425] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.15)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)]"
                >
                  Get in Touch
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#00D4FF]/20 to-[#00E0FF]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative overflow-hidden rounded-2xl shadow-2xl border border-[#1A2538]">
                  <img
                    src="/images/team-collaboration.jpg"
                    alt="Our Team"
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1425]/50 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Our Founder Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] via-[#050B18] to-[#1A2538] overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-4">
              <div className="px-4 py-1.5 bg-[#1A2538] rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold text-[#00D4FF]">LEADERSHIP</span>
              </div>
            </div>
            <h2 className="text-4xl font-black mb-4 text-white">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Founder
              </span>
            </h2>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-2 gap-0 items-center"
            >
              {/* Founder Image */}
              <div className="relative md:ml-16">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#00D4FF]/20 to-[#00E0FF]/20 rounded-3xl blur-xl opacity-50" />
                <img
                  src="/images/founder.jpg"
                  alt="Meer Muhammad Khan Pahore"
                  className="relative h-[350px] md:h-[450px] rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.4)] object-contain bg-gradient-to-br from-[#1A2538] to-[#0F1724]"
                />
              </div>

              {/* Founder Info */}
              <div className="md:pr-8">
                <div className="inline-block mb-4">
                  <div className="px-4 py-1.5 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] rounded-full">
                    <span className="text-sm font-bold text-[#0B1425]">FOUNDER & CHAIRMAN</span>
                  </div>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
                  Meer Muhammad Khan Pahore
                </h3>
                <p className="text-[#C0D4FF] leading-relaxed mb-6 text-lg">
                  With a visionary mindset and unwavering commitment to excellence, Meer Muhammad Khan Pahore established Skyloft Group with the mission to create a diversified business conglomerate that drives innovation and delivers exceptional value.
                </p>
                <p className="text-[#C0D4FF] leading-relaxed mb-8 text-lg">
                  Under his leadership, Skyloft has grown into a dynamic group of companies, each excelling in their respective domains while maintaining the core values of integrity, innovation, and customer success.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-full bg-[#1A2538] flex items-center justify-center text-[#00D4FF] hover:bg-gradient-to-r hover:from-[#00D4FF] hover:to-[#00E0FF] hover:text-[#0B1425] transition-all duration-300 hover:scale-110 hover:shadow-[0_10px_30px_rgba(0,212,255,0.3)]">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-[#1A2538] flex items-center justify-center text-[#00D4FF] hover:bg-gradient-to-r hover:from-[#00D4FF] hover:to-[#00E0FF] hover:text-[#0B1425] transition-all duration-300 hover:scale-110 hover:shadow-[0_10px_30px_rgba(0,212,255,0.3)]">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-[#1A2538] flex items-center justify-center text-[#00D4FF] hover:bg-gradient-to-r hover:from-[#00D4FF] hover:to-[#00E0FF] hover:text-[#0B1425] transition-all duration-300 hover:scale-110 hover:shadow-[0_10px_30px_rgba(0,212,255,0.3)]">
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] via-[#0B1425] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <div className="px-4 py-1.5 bg-[#1A2538] rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold text-[#00D4FF]">WHY CHOOSE US</span>
              </div>
            </div>
            <h2 className="text-4xl font-black mb-4 text-white">
              What Makes Us{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Different
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              The qualities that set us apart in every industry we serve
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 group overflow-hidden hover:-translate-y-2">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A2538] to-transparent" />
                  </div>
                  <CardContent className="p-6 relative -mt-8">
                    <div className="relative">
                      <h3 className="text-lg font-bold text-white mb-2 text-center">
                        {feature.title}
                      </h3>
                      <p className="text-[#C0D4FF] text-sm leading-relaxed text-center">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] via-[#050B18] to-[#1A2538] overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <div className="px-4 py-1.5 bg-[#1A2538] rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold text-[#00D4FF]">CORE VALUES</span>
              </div>
            </div>
            <h2 className="text-4xl font-black mb-4 text-white">
              Our Core{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          {/* Infinite scrolling carousel */}
          <div className="relative">
            <div className="flex gap-6 animate-scroll">
              {[...values, ...values].map((value, index) => (
                <motion.div
                  key={`${value.title}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="min-w-[280px] max-w-[280px]"
                >
                  <Card className="h-full border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 overflow-hidden group hover:-translate-y-2">
                    <CardContent className="p-6 relative">
                      <div className="relative">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${value.gradient} flex items-center justify-center mb-4 shadow-[0_10px_30px_rgba(0,212,255,0.3)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 mx-auto`}>
                          <value.icon className="w-8 h-8 text-[#0B1425]" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2 text-center">
                          {value.title}
                        </h3>
                        <p className="text-[#C0D4FF] text-sm leading-relaxed text-center">
                          {value.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Gradient fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0B1425] via-[#050B18]/50 to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0B1425] via-[#050B18]/50 to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <div className="px-4 py-1.5 bg-[#1A2538]/50 backdrop-blur-sm rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold tracking-wider text-[#00D4FF]">OUR DIRECTION</span>
              </div>
            </div>
            <h2 className="text-4xl font-black mb-4 text-white">
              Mission &{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Vision
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <Card className="h-full border-0 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 group-hover:-translate-y-3">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/images/mission.jpg"
                    alt="Our Mission"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1425] via-[#0B1425]/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                  </div>
                </div>
                <CardContent className="p-8 pt-4">
                  <p className="text-gray-900 leading-relaxed text-lg">
                    To deliver innovative solutions and exceptional services that empower businesses to achieve their full potential while maintaining the highest standards of integrity and excellence.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <Card className="h-full border-0 rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 group-hover:-translate-y-3">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/images/ourvision.jpg"
                    alt="Our Vision"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1425] via-[#0B1425]/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                  </div>
                </div>
                <CardContent className="p-8 pt-4">
                  <p className="text-gray-900 leading-relaxed text-lg">
                    To be the most trusted and innovative business conglomerate in the region, known for transforming industries and creating lasting value for all stakeholders.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#1A2538]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black mb-6 text-white">
              Ready to{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Partner
              </span>{" "}
              With Us?
            </h2>
            <p className="text-xl text-[#C0D4FF] mb-8 max-w-2xl mx-auto">
              Let's discuss how Skyloft can help transform your business
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1"
            >
              Contact Us Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
