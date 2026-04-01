"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Globe,
  Package,
  Truck,
  Clock,
  Users,
  TrendingUp,
  Award,
  Handshake,
  Briefcase,
  Shield,
  Phone,
  MapPin,
  Mail,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    icon: Users,
    title: "Overseas Employment",
    description: "Connecting skilled professionals with global opportunities",
    image: "/images/overseas-employment.jpg",
    accentColor: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: Briefcase,
    title: "Manpower Recruitment",
    description: "Expert recruitment solutions for diverse industries",
    image: "/images/manpower-supply.jpg",
    accentColor: "from-[#00C4FF] to-[#00D4FF]",
  },
  {
    icon: Package,
    title: "Packing & Storage",
    description: "Secure packing and warehousing solutions",
    image: "/images/warehouse-storage.jpg",
    accentColor: "from-[#00B4FF] to-[#00C4FF]",
  },
  {
    icon: Truck,
    title: "Multi-modal Transport",
    description: "Integrated logistics across air, sea, and land",
    image: "/images/logistics-transport.jpg",
    accentColor: "from-[#00A4FF] to-[#00B4FF]",
  },
  {
    icon: Clock,
    title: "Time Bound Deliveries",
    description: "Reliable and punctual service guaranteed",
    image: "/images/services-hero.jpg",
    accentColor: "from-[#0094FF] to-[#00A4FF]",
  },
  {
    icon: Shield,
    title: "Licensed & Certified",
    description: "Government authorized and fully compliant",
    image: "/images/licensed-certified.jpg",
    accentColor: "from-[#0084FF] to-[#0094FF]",
  },
];

const stats = [
  {
    icon: TrendingUp,
    title: "Exponential Growth",
    description: "Our recommendations ensure rapid expansion of business.",
  },
  {
    icon: Award,
    title: "Brand Equity",
    description: "The brands have exceptional premium value of equity.",
  },
  {
    icon: Handshake,
    title: "Trusted by Leaders",
    description: "The leaders' trust in us empowers our operations.",
  },
  {
    icon: Briefcase,
    title: "Diverse Portfolio",
    description: "Our range of clients encompasses the big & the small.",
  },
  {
    icon: Users,
    title: "Pioneers in Consultancy",
    description: "We pioneered the agency concept by launching our own unit.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Connecting talent with opportunities across the Middle East and beyond.",
  },
];

const contactInfo = {
  phone: ["(+92) 213 531 2815", "(+92) 311 001 88 92"],
  address: "1st Floor, 1 C, Sunset Lane # 4, Phase II Ext., DHA",
  email: "info@undulushr.com",
  website: "https://undulusinternational.com/",
  license: "Overseas Employment Agency License No. 2538/KAR",
};

export default function UndulusInternationalPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/packing-storage.jpg')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/5 to-transparent" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <div className="relative w-48 h-48 bg-white rounded-2xl p-4 shadow-[0_20px_60px_rgba(255,255,255,0.1)] flex items-center justify-center">
                <Image
                  src="/images/UndulusInternationallogo.png"
                  alt="Undulus International Logo"
                  width={240}
                  height={240}
                  className="object-contain"
                />
              </div>
            </div>
            <Badge className="mb-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] border-0 px-4 py-2 text-sm font-semibold shadow-[0_10px_30px_rgba(0,212,255,0.3)]">
              Part of Skyloft Group
            </Badge>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Undulus{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                International
              </span>
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed mb-4">
              Global Trade & Commerce | Overseas Employment Promoter
            </p>
            <p className="text-lg text-[#8899B8] max-w-2xl mx-auto">
              Government authorized since 2007 | License No. 2538/KAR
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
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <h2 className="text-4xl font-black mb-6 text-white">
              Connecting{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Talent with Opportunity
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg leading-relaxed mb-8">
              Undulus International was incorporated in April 2007 as a government authorized Overseas Employment Promoter in Pakistan. We hold Overseas Employment Agency License No. 2538/KAR.
            </p>
            <Link
              href={contactInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-semibold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.3)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.4)] hover:-translate-y-0.5"
            >
              <Globe className="mr-2 w-5 h-5" />
              Visit Website
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Separator />

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538] relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #00D4FF 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              Comprehensive overseas employment solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full overflow-hidden border-0 bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 group-hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.accentColor} flex items-center justify-center shadow-lg`}>
                        <service.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6 relative">
                    <div className="absolute -top-6 left-6">
                      <div className="px-4 py-2 bg-gradient-to-r from-[#1A2538] to-[#0F1724] rounded-lg shadow-lg border border-[#1A2538]">
                        <span className={`text-xs font-bold bg-gradient-to-r ${service.accentColor} bg-clip-text text-transparent`}>
                          SERVICE
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 mt-4">
                      {service.title}
                    </h3>
                    <p className="text-[#C0D4FF] text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href={contactInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-semibold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.3)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.4)] hover:-translate-y-0.5"
            >
              <Globe className="mr-2 w-5 h-5" />
              View Full Services on Website
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Track Record Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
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
                Track Record
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              Building excellence through trusted partnerships
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-[#1A2538] bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] flex items-center justify-center">
                        <stat.icon className="w-6 h-6 text-[#0B1425]" />
                      </div>
                      <h3 className="text-lg font-bold text-white">{stat.title}</h3>
                    </div>
                    <p className="text-[#C0D4FF]">{stat.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Undulus
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              "Government Licensed & Certified",
              "17+ Years of Experience",
              "Global Employer Network",
              "End-to-End Support",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-3 p-4 bg-gradient-to-br from-[#1A2538]/50 to-[#0F1724]/50 rounded-xl border border-[#1A2538]"
              >
                <CheckCircle className="w-6 h-6 text-[#00D4FF] flex-shrink-0" />
                <span className="text-white font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Get In{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              Ready to explore overseas employment opportunities? Contact us today.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full bg-gradient-to-br from-[#1A2538] to-[#0F1724] border-[#1A2538] shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#00E0FF] flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#0B1425]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#8899B8] mb-2">Phone</h3>
                  {contactInfo.phone.map((p) => (
                    <p key={p} className="text-white text-sm font-medium">{p}</p>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full bg-gradient-to-br from-[#1A2538] to-[#0F1724] border-[#1A2538] shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#00E0FF] flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#0B1425]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#8899B8] mb-2">Address</h3>
                  <p className="text-white text-sm">{contactInfo.address}</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-full bg-gradient-to-br from-[#1A2538] to-[#0F1724] border-[#1A2538] shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#00E0FF] flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#0B1425]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#8899B8] mb-2">Email</h3>
                  <p className="text-white text-sm break-all">{contactInfo.email}</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="h-full bg-gradient-to-br from-[#1A2538] to-[#0F1724] border-[#1A2538] shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#00E0FF] flex items-center justify-center">
                    <Globe className="w-6 h-6 text-[#0B1425]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#8899B8] mb-2">Website</h3>
                  <Link
                    href={contactInfo.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00D4FF] text-sm hover:text-[#00E0FF] transition-colors inline-flex items-center font-medium"
                  >
                    Visit Website
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact-us"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-semibold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.3)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.4)] hover:-translate-y-0.5"
            >
              Contact Skyloft Group
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
