"use client";

import { motion, useInView } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Code2,
  Users,
  TrendingUp,
  Rocket,
  GraduationCap,
  ArrowRight,
  CheckCircle,
  Star,
  Zap,
  Shield,
  Globe,
  Lightbulb,
  Target,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Generate particles on client side only to avoid hydration mismatch
function useParticles() {
  const [particles, setParticles] = useState<Array<{ x: string; y: string; duration: number; delay: number }>>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }, () => ({
        x: `${Math.random() * 100}%`,
        y: `${Math.random() * 100}%`,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 2,
      }))
    );
  }, []);

  return particles;
}

const services = [
  {
    id: "it-services",
    icon: Code2,
    title: "IT Services",
    tagline: "Transform Your Digital Future",
    description: "Transform your business with cutting-edge technology solutions.",
    fullDescription: "We provide comprehensive IT services including custom software development, cloud solutions, cybersecurity, digital transformation consulting, and IT infrastructure management. Our expert team leverages the latest technologies to deliver scalable, secure, and innovative solutions.",
    image: "/images/itservices.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    features: [
      "Custom Software Development",
      "Cloud Migration & Management",
      "Cybersecurity Solutions",
      "IT Infrastructure Consulting",
      "Digital Transformation",
      "24/7 Technical Support",
    ],
    benefits: [
      "Increased operational efficiency",
      "Reduced IT costs",
      "Enhanced security posture",
      "Scalable solutions",
    ],
  },
  {
    id: "hr-services",
    icon: Users,
    title: "HR Consultancy Services",
    tagline: "Building Your Dream Team",
    description: "Strategic HR solutions to build and nurture your workforce.",
    fullDescription: "Our comprehensive HR services cover everything from talent acquisition and recruitment to employee development, performance management, and HR compliance. We help you build a workforce that drives success.",
    image: "/images/hrconsltency.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    features: [
      "Talent Acquisition & Recruitment",
      "Employee Training & Development",
      "Performance Management",
      "HR Compliance & Policy",
      "Compensation & Benefits",
      "Employee Engagement Programs",
    ],
    benefits: [
      "Access to top talent pool",
      "Improved employee retention",
      "Compliance assurance",
      "Enhanced workplace culture",
    ],
  },
  {
    id: "financial-services",
    icon: TrendingUp,
    title: "Finance Consultency",
    tagline: "Smart Finance, Smarter Future",
    description: "Expert financial guidance for optimal business performance.",
    fullDescription: "From financial planning and analysis to investment advisory, tax consulting, and risk management, our financial experts provide strategic insights to maximize your profitability and ensure sustainable growth.",
    image: "/images/financeconsultency.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    features: [
      "Financial Planning & Analysis",
      "Investment Advisory",
      "Tax Consulting & Compliance",
      "Risk Management",
      "Audit Support",
      "Business Valuation",
    ],
    benefits: [
      "Improved financial health",
      "Strategic investment decisions",
      "Tax optimization",
      "Risk mitigation",
    ],
  },
  {
    id: "startups",
    icon: Rocket,
    title: "Business Startup Ideas Services",
    tagline: "From Idea to Reality",
    description: "From idea validation to successful market launch.",
    fullDescription: "We nurture entrepreneurs from ideation to execution. Our startup services include business plan development, market research, funding assistance, mentorship, incubation support, and go-to-market strategies.",
    image: "/images/businessstatupideasservices.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    features: [
      "Business Idea Validation",
      "Business Plan Development",
      "Market Research & Analysis",
      "Funding & Investment Support",
      "Mentorship & Guidance",
      "Incubation Services",
    ],
    benefits: [
      "Reduced startup risks",
      "Access to funding networks",
      "Expert mentorship",
      "Faster time to market",
    ],
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "IT Tranings Services",
    tagline: "Empowering Through Education",
    description: "Industry-leading training to upskill your workforce.",
    fullDescription: "Our training programs cover technical skills, leadership development, soft skills, and industry-specific certifications. We offer customized corporate training, workshops, seminars, and e-learning solutions.",
    image: "/images/ittraningservices.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    features: [
      "Technical Skills Training",
      "Leadership Development",
      "Soft Skills Workshops",
      "Industry Certifications",
      "Corporate Training Programs",
      "E-Learning Solutions",
    ],
    benefits: [
      "Enhanced employee capabilities",
      "Improved productivity",
      "Career advancement",
      "Competitive advantage",
    ],
  },
  {
    id: "consultency",
    icon: Lightbulb,
    title: "Consultency",
    tagline: "Expert Guidance for Success",
    description: "Building a better future for people and planet.",
    fullDescription: "Our consultancy services span multiple domains, providing expert guidance to help you navigate complex business challenges and seize new opportunities.",
    image: "/images/consultency.jpg",
    gradient: "from-[#00D4FF] to-[#00E0FF]",
    features: [
      "Business Strategy Consulting",
      "Operational Excellence",
      "Digital Transformation",
      "Change Management",
      "Process Optimization",
      "Market Entry Strategy",
    ],
    benefits: [
      "Improved business performance",
      "Strategic clarity",
      "Operational efficiency",
      "Sustainable growth",
    ],
  },
];

function StatCounter({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const startTime = Date.now();
      const duration = 2000;
      const delayMs = delay * 1000;
      let animationFrame: number;

      const animate = () => {
        const elapsed = Date.now() - startTime;

        if (elapsed < delayMs) {
          setCount(0);
          animationFrame = requestAnimationFrame(animate);
        } else {
          const progress = Math.min((elapsed - delayMs) / duration, 1);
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

export default function ServicesPage() {
  const particles = useParticles();

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/services-hero.jpg')] bg-cover bg-center opacity-10" />

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              initial={{
                x: particle.x,
                y: particle.y,
                opacity: 0
              }}
              animate={{
                y: [null, `calc(${particle.y} - 200px)`],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="px-6 py-2 bg-[#1A2538]/50 backdrop-blur-sm rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold tracking-wider text-[#00D4FF]">COMPREHENSIVE SOLUTIONS</span>
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed max-w-3xl mx-auto">
              Empowering businesses with innovative solutions across multiple domains
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 500, suffix: "+", label: "Projects Completed" },
              { value: 200, suffix: "+", label: "Happy Clients" },
              { value: 50, suffix: "+", label: "Expert Professionals" },
              { value: 15, suffix: "+", label: "Industries Served" },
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

      {/* Services Grid Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] via-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <div className="px-4 py-1.5 bg-[#1A2538] rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold text-[#00D4FF]">WHAT WE OFFER</span>
              </div>
            </div>
            <h2 className="text-4xl font-black mb-4 text-white">
              Explore Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              Comprehensive business solutions tailored to your unique needs
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={`/services/${service.id}`} className="block">
                    <Card className="h-full overflow-hidden border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 group hover:-translate-y-2">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 right-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center shadow-lg`}>
                            <ServiceIcon className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00D4FF] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-[#C0D4FF] text-sm leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <div className="inline-flex items-center text-sm font-semibold text-[#00D4FF]">
                          View Details
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <div className="px-4 py-1.5 bg-[#1A2538]/50 backdrop-blur-sm rounded-full border border-[#1A2538]">
                <span className="text-sm font-semibold tracking-wider text-[#00D4FF]">WHY CHOOSE US</span>
              </div>
            </div>
            <h2 className="text-4xl font-black mb-4 text-white">
              The Skyloft{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Advantage
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: "Fast Delivery", desc: "Quick turnaround without compromising quality" },
              { icon: Shield, title: "Trusted Partner", desc: "Proven track record of success" },
              { icon: Globe, title: "Global Standards", desc: "International quality benchmarks" },
              { icon: Heart, title: "Client First", desc: "Your success is our priority" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] flex items-center justify-center shadow-[0_10px_30px_rgba(0,212,255,0.25)]">
                      <item.icon className="w-8 h-8 text-[#0B1425]" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-white">{item.title}</h3>
                    <p className="text-[#C0D4FF] text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
