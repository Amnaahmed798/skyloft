"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const companies = [
  {
    id: "undulus",
    name: "Undulus International",
    tagline: "Global Trade & Commerce",
    description: "Government authorized overseas employment promoter connecting Pakistani workers with global opportunities since 2007.",
    image: "/images/packing-storage.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    logo: "/images/UndulusInternationallogo.png",
    href: "/our-business/undulus-international",
  },
  {
    id: "sandpiper",
    name: "Sandpiper",
    tagline: "Technology & Innovation",
    description: "Leading provider of manpower supply, construction, electromechanical, and landscaping services in Saudi Arabia.",
    image: "/images/services-hero.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    logo: "/images/sandpiperlogo.png",
    href: "/our-business/sandpiper",
  },
  {
    id: "osprey",
    name: "Black & White Osprey",
    tagline: "Business Consulting & Ventures",
    description: "Delivering innovative digital solutions including web development, mobile apps, AI automation, and creative branding.",
    image: "/images/news-consulting.jpg",
    gradient: "from-[#00B8FF] to-[#00C4FF]",
    logo: "/images/blackandwhiteosperylogo.png",
    href: "/our-business/black-and-white-osprey",
  },
];

export default function OurBusinessPage() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540]">
        <div className="absolute inset-0 bg-[url('/images/hero-business.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Companies
              </span>
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed">
              A diverse portfolio of companies excelling in their respective domains
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-6 text-white">
              Building{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Excellence
              </span>{" "}
              Across Industries
            </h2>
            <p className="text-[#C0D4FF] text-lg leading-relaxed">
              Skyloft Group operates through three specialized subsidiaries, each bringing unique expertise and innovation to their respective markets. Together, we create synergies that drive growth and deliver exceptional value.
            </p>
          </motion.div>
        </div>
      </section>

      <Separator className="bg-[#1A2538]" />

      {/* Company Cards */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Companies
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              A diverse portfolio of excellence across industries
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {companies.map((company, index) => (
              <motion.div
                key={company.id}
                id={company.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={company.href} className="block group">
                  <Card className="h-full overflow-hidden border-0 rounded-3xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 group-hover:-translate-y-3">
                    <div className={`h-2 bg-gradient-to-r ${company.gradient}`} />
                    <div className="relative h-48 overflow-hidden bg-white p-6 flex items-center justify-center">
                      <div className="relative w-full h-full">
                        <Image
                          src={company.logo}
                          alt={`${company.name} Logo`}
                          fill
                          className="object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <div className="mx-6">
                      <div className={`h-px bg-gradient-to-r ${company.gradient} opacity-50`} />
                    </div>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-[#00D4FF] transition-colors">
                        {company.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 font-medium">
                        {company.tagline}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm leading-relaxed mb-4">
                        {company.description}
                      </p>
                      <div className="inline-flex items-center text-sm font-semibold text-[#00D4FF] group-hover:text-[#00E0FF] transition-colors">
                        Learn more
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18] text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black mb-6 text-white">
              Ready to Partner With Us?
            </h2>
            <p className="text-xl text-[#C0D4FF] mb-8 max-w-2xl mx-auto">
              Discover how our group of companies can help you achieve your business goals
            </p>
            <motion.a
              href="/contact-us"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1"
            >
              Get in Touch
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
