"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Users,
  HardHat,
  Zap,
  Trees,
  Clock,
  Phone,
  MapPin,
  Mail,
  Globe,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    icon: Users,
    title: "Manpower Supply",
    description: "Skilled workforce for diverse industries",
    image: "/images/manpower-supply.jpg",
    accentColor: "from-[#00D4FF] to-[#00E0FF]",
  },
  {
    icon: HardHat,
    title: "Construction Services",
    description: "Complete construction solutions from ground up",
    image: "/images/construction-services.jpg",
    accentColor: "from-[#00C4FF] to-[#00D4FF]",
  },
  {
    icon: Zap,
    title: "Electromechanical Services",
    description: "Expert electrical and mechanical installations",
    image: "/images/electromechanical-services.jpg",
    accentColor: "from-[#00B4FF] to-[#00C4FF]",
  },
  {
    icon: Trees,
    title: "Landscaping Services",
    description: "Beautiful outdoor spaces designed and maintained",
    image: "/images/landscaping.jpg",
    accentColor: "from-[#00A4FF] to-[#00B4FF]",
  },
];

const contactInfo = {
  address: "Office No. 6, 1st Floor, 4506, 10th Street, Madinat Al Umal, Al Khobar 34442, Kingdom of Saudi Arabia",
  email: "info@sandpiperplc.com",
  website: "https://sandpiperplc.com/",
  hours: "Sun - Thu: 9:00 AM to 5:00 PM",
};

export default function SandpiperPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/services-hero.jpg')] bg-cover bg-center opacity-10" />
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
                  src="/images/sandpiperlogo.png"
                  alt="Sandpiper Logo"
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
              Sandpiper
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed mb-4">
              Technology & Innovation | Manpower & Construction Services
            </p>
            <p className="text-lg text-[#8899B8] max-w-2xl mx-auto">
              Delivering excellence across Saudi Arabia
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
              Building the{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Future
              </span>{" "}
              Together
            </h2>
            <p className="text-[#C0D4FF] text-lg leading-relaxed mb-8">
              Sandpiper is a leading provider of manpower supply, construction, electromechanical, and landscaping services in the Kingdom of Saudi Arabia.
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
              Comprehensive solutions for your business needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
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

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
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
                Sandpiper
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              "Licensed in Saudi Arabia",
              "Experienced Professionals",
              "Quality Assurance",
              "Timely Delivery",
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
              Ready to start your next project? Contact us today.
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
                  <p className="text-white text-sm font-medium">+966 3 895 0000</p>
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
                  <p className="text-white text-sm leading-relaxed">{contactInfo.address}</p>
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
                    className="text-[#00D4FF] text-sm hover:text-[#00E0FF] transition-colors inline-flex items-center justify-center font-medium"
                  >
                    Visit Site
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
