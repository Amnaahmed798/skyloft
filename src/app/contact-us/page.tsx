"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Visit Us",
    details: [
      "Skyloft Headquarters",
      "P.O.Box: 40413 Ind.Area 2",
      "Ajman, United Arab Emirates",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Call Us",
    details: [
      "+971 6 749 2994",
      "+971 56 103 1399",
      "800-5334 (Toll Free)",
    ],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Email Us",
    details: [
      "network@skyloftglobal.com",
      "24/7 Online Support",
    ],
  },
];

const departments = [
  { name: "General Inquiries", email: "info@skyloft.com" },
  { name: "IT Services", email: "it@skyloft.com" },
  { name: "HR Services", email: "hr@skyloft.com" },
  { name: "Financial Services", email: "finance@skyloft.com" },
  { name: "Media Relations", email: "media@skyloft.com" },
];

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    department: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540]">
        <div className="absolute inset-0 bg-[url('/images/contact-us-hero.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Get in{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed">
              We'd love to hear from you. Let's start a conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#00E0FF] text-[#0B1425] shadow-[0_10px_30px_rgba(0,212,255,0.3)]">
                      {info.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">
                      {info.title}
                    </h3>
                    <div className="space-y-2">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-[#C0D4FF] text-sm leading-relaxed">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-3xl font-black mb-2 text-white">
                Send us a{" "}
                <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                  Message
                </span>
              </h2>
              <p className="text-[#C0D4FF] mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <Card className="border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] overflow-hidden">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[#C0D4FF] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-[#1A2538] bg-[#0B1425]/50 rounded-xl text-white focus:ring-2 focus:ring-[#00D4FF] focus:border-transparent transition-all placeholder-[#8899B8] hover:border-[#00D4FF]/50"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#C0D4FF] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-[#1A2538] bg-[#0B1425]/50 rounded-xl text-white focus:ring-2 focus:ring-[#00D4FF] focus:border-transparent transition-all placeholder-[#8899B8] hover:border-[#00D4FF]/50"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[#C0D4FF] mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3 border border-[#1A2538] bg-[#0B1425]/50 rounded-xl text-white focus:ring-2 focus:ring-[#00D4FF] focus:border-transparent transition-all placeholder-[#8899B8] hover:border-[#00D4FF]/50"
                          placeholder="Your company name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#C0D4FF] mb-2">
                          Department
                        </label>
                        <select
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                          className="w-full px-4 py-3 border border-[#1A2538] bg-[#0B1425]/50 rounded-xl text-white focus:ring-2 focus:ring-[#00D4FF] focus:border-transparent transition-all hover:border-[#00D4FF]/50"
                        >
                          <option value="" className="bg-[#0B1425]">Select a department</option>
                          {departments.map((dept) => (
                            <option key={dept.name} value={dept.name} className="bg-[#0B1425]">
                              {dept.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#C0D4FF] mb-2">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 border border-[#1A2538] bg-[#0B1425]/50 rounded-xl text-white focus:ring-2 focus:ring-[#00D4FF] focus:border-transparent transition-all resize-none placeholder-[#8899B8] hover:border-[#00D4FF]/50"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-xl hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1"
                    >
                      Send Message
                    </motion.button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 flex items-start"
            >
              <div className="flex justify-center pt-32 w-full">
                <div className="relative h-64 md:h-80 w-full max-w-md rounded-2xl overflow-hidden border-2 border-[#00D4FF] shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.979369343686!2d55.3838!3d25.3178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5cd1c3c2c3c3%3A0x3e5f5cd1c3c2c3c3!2sAjman%2C%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "hue-rotate(190deg) saturate(0.8)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Quick{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Answers
              </span>
            </h2>
            <p className="text-[#C0D4FF]">
              Common questions about getting in touch with us
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { q: "What are your business hours?", a: "Our offices are open Monday to Friday, 9:00 AM to 6:00 PM PKT." },
              { q: "Do you offer remote consultations?", a: "Yes, we offer virtual meetings via Zoom, Teams, or phone calls." },
              { q: "How quickly will I receive a response?", a: "We typically respond within 24 hours during business days." },
              { q: "Can I visit your office without an appointment?", a: "We recommend scheduling an appointment for the best experience." },
            ].map((item, index) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-[#1A2538]/50 border border-[#1A2538] rounded-xl"
              >
                <h4 className="font-bold text-white mb-2">{item.q}</h4>
                <p className="text-[#C0D4FF] text-sm">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
