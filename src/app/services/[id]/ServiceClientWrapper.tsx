"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Target,
  Code2,
  Users,
  TrendingUp,
  Rocket,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const iconMap = {
  Code2,
  Users,
  TrendingUp,
  Rocket,
  GraduationCap,
  Lightbulb,
};

type Service = {
  id: string;
  icon: keyof typeof iconMap;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  image: string;
  gradient: string;
  features: string[];
  benefits: string[];
};

export default function ServiceClientWrapper({ service }: { service: Service }) {
  const ServiceIcon = iconMap[service.icon];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/services-hero.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center shadow-[0_20px_60px_rgba(0,212,255,0.3)]`}>
                <ServiceIcon className="w-10 h-10 text-white" />
              </div>
            </div>
            <Badge className={`mb-4 bg-gradient-to-r ${service.gradient} text-[#0B1425] border-0 px-4 py-2 text-sm font-semibold shadow-[0_10px_30px_rgba(0,212,255,0.3)]`}>
              {service.tagline}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              {service.title}
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed max-w-3xl mx-auto">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <Card className="border-0 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden bg-gradient-to-br from-[#1A2538] to-[#0F1724]">
              <div className={`h-2 bg-gradient-to-r ${service.gradient}`} />
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={500}
                      height={350}
                      className="rounded-2xl shadow-xl w-full"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-[#C0D4FF] text-lg leading-relaxed mb-6">
                      {service.fullDescription}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-[#00D4FF]" />
                      Key Features
                    </h4>
                    <div className="space-y-3">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center text-[#C0D4FF]">
                          <CheckCircle className="w-5 h-5 mr-3 text-[#00D4FF] flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-[#00D4FF]" />
                      Benefits
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.benefits.map((benefit, i) => (
                        <Badge key={i} variant="secondary" className="bg-[#0B1425] text-[#C0D4FF] border-[#1A2538] font-medium hover:bg-[#1A2538]">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Link
                    href="/contact-us"
                    className={`inline-flex items-center px-8 py-4 bg-gradient-to-r ${service.gradient} text-[#0B1425] font-bold rounded-full hover:shadow-lg transition-all hover:-translate-y-0.5`}
                  >
                    Get Started
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </div>

                <div className="mt-8 text-center">
                  <Link
                    href="/services"
                    className="inline-flex items-center text-[#00D4FF] hover:text-[#00E0FF] transition-colors font-semibold"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to All Services
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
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
                Get Started
              </span>
              ?
            </h2>
            <p className="text-xl text-[#C0D4FF] mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can transform your business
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
