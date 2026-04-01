"use client";

import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";
import { CompaniesNetworkSection } from "@/components/CompaniesNetworkSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

function StatCounter({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const startTime = Date.now();
      const duration = 2000; // 2 seconds
      const delayMs = delay * 1000;
      let animationFrame: number;

      const animate = () => {
        const elapsed = Date.now() - startTime;

        if (elapsed < delayMs) {
          setCount(0);
          animationFrame = requestAnimationFrame(animate);
        } else {
          const progress = Math.min((elapsed - delayMs) / duration, 1);
          // Ease out quart
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = Math.floor(eased * value);
          setCount(current);

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, value, delay]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black text-transparent bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text mb-2">
        {count}{suffix}
      </div>
      <div className="text-[#C0D4FF] font-medium">{label}</div>
    </div>
  );
}

const services = [
  {
    image: "/images/itservices.jpg",
    title: "IT Services",
    description: "Transform your business with cutting-edge technology solutions.",
    href: "/services/it-services",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    image: "/images/hrconsltency.jpg",
    title: "HR Consultancy Services",
    description: "Strategic HR solutions to build and nurture your workforce.",
    href: "/services/hr-services",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    image: "/images/financeconsultency.jpg",
    title: "Finance Consultency",
    description: "Expert financial guidance for optimal business performance.",
    href: "/services/financial-services",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    image: "/images/businessstatupideasservices.jpg",
    title: "Business Startup Ideas Services",
    description: "From idea validation to successful market launch.",
    href: "/services/startups",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    image: "/images/ittraningservices.jpg",
    title: "IT Tranings Services",
    description: "Industry-leading training to upskill your workforce.",
    href: "/services/training",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    image: "/images/consultency.jpg",
    title: "Consultency",
    description: "Building a better future for people and planet.",
    href: "/services/consultency",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
  },
];

const companies = [
  {
    name: "Undulus International",
    tagline: "Global Trade & Commerce",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    logo: "/images/UndulusInternationallogo.png",
  },
  {
    name: "Sandpiper",
    tagline: "Technology & Innovation",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    logo: "/images/sandpiperlogo.png",
  },
  {
    name: "Black & White Osprey",
    tagline: "Business Consulting",
    gradient: "from-[#CDA434] to-[#E0B440]",
    logo: "/images/blackandwhiteosperylogo1.png",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />

      {/* Services Preview */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] via-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 text-white">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              Comprehensive business solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link key={service.title} href={service.href} className="block">
                <Card className="h-full overflow-hidden border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 group hover:-translate-y-2">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-[#C0D4FF] text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                  <div className="px-6 pb-6">
                    <div className="inline-flex items-center text-sm font-semibold text-[#00D4FF] group-hover:text-[#00E0FF] transition-colors">
                      Learn more
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1 transition-all duration-300"
            >
              View All Services
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Combined Business Network & Companies Section */}
      <CompaniesNetworkSection />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18] text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 5, suffix: "+", label: "Years of Excellence" },
              { value: 50, suffix: "+", label: "Corporate Clients" },
              { value: 200, suffix: "+", label: "Projects Delivered" },
              { value: 100, suffix: "+", label: "Team Members" },
            ].map((stat, index) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#1A2538]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-6 text-white">
            Ready to{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
              Get Started
            </span>
            ?
          </h2>
          <p className="text-xl text-[#C0D4FF] mb-8 max-w-2xl mx-auto">
            Let's discuss how Skyloft can help transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1"
            >
              Contact Us
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/about-us"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-[#00D4FF] font-bold rounded-full border-2 border-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#0B1425] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.15)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)]"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
