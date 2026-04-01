"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const initiatives = [
  {
    icon: "🌱",
    title: "Environmental Stewardship",
    description: "Minimizing our carbon footprint through sustainable practices and green technologies.",
    items: ["Carbon Neutral Operations", "Waste Reduction Programs", "Renewable Energy Adoption"],
  },
  {
    icon: "🤝",
    title: "Social Impact",
    description: "Creating positive change in communities through education, healthcare, and empowerment.",
    items: ["Education Support Programs", "Healthcare Initiatives", "Community Development"],
  },
  {
    icon: "⚖️",
    title: "Corporate Governance",
    description: "Upholding the highest standards of ethics, transparency, and accountability.",
    items: ["Ethical Business Practices", "Transparent Reporting", "Stakeholder Engagement"],
  },
  {
    icon: "💼",
    title: "Economic Value",
    description: "Driving sustainable economic growth while creating shared value for all stakeholders.",
    items: ["Job Creation", "Local Sourcing", "Economic Development"],
  },
];

const goals = [
  { year: "2025", target: "Carbon Neutral Operations", progress: 75 },
  { year: "2026", target: "100% Renewable Energy", progress: 50 },
  { year: "2027", target: "Zero Waste to Landfill", progress: 40 },
  { year: "2030", target: "Net Positive Impact", progress: 25 },
];

export default function SustainabilityPage() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540]">
        <div className="absolute inset-0 bg-[url('/images/sustainability-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Sustainability at{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Skyloft
              </span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Building a better future for people, planet, and prosperity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black mb-6 text-white">
                Our Commitment to a{" "}
                <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                  Sustainable Future
                </span>
              </h2>
              <p className="text-[#C0D4FF] leading-relaxed mb-4">
                At Skyloft, we believe that business success and environmental responsibility go hand in hand. We are committed to operating in a way that protects the environment, supports communities, and drives sustainable economic growth.
              </p>
              <p className="text-[#C0D4FF] leading-relaxed">
                Our sustainability strategy is integrated into every aspect of our operations, from the way we source materials to how we engage with communities and manage our environmental impact.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#00D4FF]/20 to-[#00E0FF]/20 rounded-2xl blur-xl" />
                <img
                  src="/images/sustainability-content.jpg"
                  alt="Sustainability"
                  className="relative rounded-2xl shadow-xl w-full border border-[#1A2538]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Separator className="bg-[#1A2538]" />

      {/* ESG Pillars */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Our ESG{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Pillars
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
              Environmental, Social, and Governance principles guiding our actions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 hover:-translate-y-2">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{initiative.icon}</div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {initiative.title}
                    </h3>
                    <p className="text-[#C0D4FF] text-sm mb-4">
                      {initiative.description}
                    </p>
                    <ul className="space-y-2">
                      {initiative.items.map((item) => (
                        <li key={item} className="flex items-center space-x-2 text-sm text-[#C0D4FF]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals Progress */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Sustainability{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Goals
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg">
              Our targets and progress towards a sustainable future
            </p>
          </motion.div>

          <div className="space-y-6">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-bold text-white">{goal.target}</span>
                    <span className="text-[#8899B8] text-sm ml-2">by {goal.year}</span>
                  </div>
                  <span className="text-[#00D4FF] font-bold">{goal.progress}%</span>
                </div>
                <div className="h-3 bg-[#1A2538] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${goal.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                    className="h-full bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
