"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const news = [
  {
    category: "Press Release",
    title: "Skyloft Group Announces Strategic Partnership with Global Tech Leader",
    excerpt: "Expanding our technology capabilities to serve clients better across the region.",
    date: "March 1, 2026",
    image: "/images/news-meeting.jpg",
  },
  {
    category: "Company News",
    title: "Undulus International Opens New Regional Office",
    excerpt: "Strengthening our global trade network with expanded presence in key markets.",
    date: "February 25, 2026",
    image: "/images/hero-business.jpg",
  },
  {
    category: "Awards",
    title: "Skyloft Recognized as Top Employer 2026",
    excerpt: "Honored for our commitment to employee development and workplace excellence.",
    date: "February 15, 2026",
    image: "/images/news-office.jpg",
  },
  {
    category: "Innovation",
    title: "Sandpiper Launches New AI-Powered Business Solutions",
    excerpt: "Revolutionizing how businesses leverage artificial intelligence for growth.",
    date: "February 1, 2026",
    image: "/images/news-ai.jpg",
  },
  {
    category: "Community",
    title: "Skyloft Foundation Supports Local Education Initiative",
    excerpt: "Investing in the future through education and skill development programs.",
    date: "January 20, 2026",
    image: "/images/news-education.jpg",
  },
  {
    category: "Business",
    title: "Black & White Osprey Advises on Major Merger Deal",
    excerpt: "Our consulting arm plays key role in landmark business transaction.",
    date: "January 10, 2026",
    image: "/images/news-consulting.jpg",
  },
];

const mediaContacts = [
  {
    name: "Sarah Ahmed",
    role: "Head of Communications",
    email: "sarah.ahmed@skyloft.com",
    phone: "+92 21 1234 5678",
  },
  {
    name: "Media Relations",
    role: "Press Inquiries",
    email: "media@skyloft.com",
    phone: "+92 21 1234 5679",
  },
];

export default function NewsMediaPage() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0B1425] via-[#001F3F] to-[#0A2540]">
        <div className="absolute inset-0 bg-[url('/images/news-header.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              News &{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Media
              </span>
            </h1>
            <p className="text-xl text-[#C0D4FF] leading-relaxed">
              Stay updated with the latest from Skyloft Group
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Latest{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                Updates
              </span>
            </h2>
            <p className="text-[#C0D4FF] text-lg">
              News, announcements, and stories from across our organization
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden border-0 rounded-3xl bg-gradient-to-br from-[#1A2538] to-[#0F1724] shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.2)] transition-all duration-500 group hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-[#00D4FF] text-[#0B1425] hover:bg-[#00E0FF]">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="text-sm text-[#8899B8] mb-2">{item.date}</div>
                    <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-[#00D4FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#C0D4FF] text-sm line-clamp-3">
                      {item.excerpt}
                    </p>
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="mt-4 text-[#00D4FF] font-medium text-sm flex items-center"
                    >
                      Read More
                      <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-[#1A2538]" />

      {/* Media Resources */}
      <section className="py-20 bg-gradient-to-br from-[#050B18] to-[#1A2538]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Media Kit */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-black mb-6 text-white">
                Media{" "}
                <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                  Resources
                </span>
              </h2>
              <p className="text-[#C0D4FF] mb-6">
                Download our press kit, logos, and other media assets for your coverage.
              </p>
              <div className="space-y-4">
                {[
                  { name: "Company Logo Pack", size: "2.4 MB" },
                  { name: "Executive Headshots", size: "5.1 MB" },
                  { name: "Brand Guidelines", size: "8.3 MB" },
                  { name: "Fact Sheet 2026", size: "1.2 MB" },
                ].map((resource) => (
                  <motion.div
                    key={resource.name}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 bg-[#1A2538]/50 rounded-lg cursor-pointer hover:bg-[#1A2538] transition-colors border border-[#1A2538]"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-medium text-white">{resource.name}</div>
                        <div className="text-sm text-[#8899B8]">{resource.size}</div>
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-[#8899B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Media Contacts */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-black mb-6 text-white">
                Media{" "}
                <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
                  Contacts
                </span>
              </h2>
              <p className="text-[#C0D4FF] mb-6">
                For press inquiries and media relations, please contact our communications team.
              </p>
              <div className="space-y-6">
                {mediaContacts.map((contact) => (
                  <div key={contact.name} className="p-6 bg-[#1A2538]/50 rounded-lg border border-[#1A2538]">
                    <div className="font-bold text-white text-lg">{contact.name}</div>
                    <div className="text-[#00D4FF] text-sm mb-4">{contact.role}</div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 text-[#C0D4FF]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a href={`mailto:${contact.email}`} className="hover:text-[#00D4FF] transition-colors">
                          {contact.email}
                        </a>
                      </div>
                      <div className="flex items-center space-x-3 text-[#C0D4FF]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{contact.phone}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-[#0B1425] to-[#050B18] text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black mb-4 text-white">
              Stay Informed
            </h2>
            <p className="text-xl text-[#C0D4FF] mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest news and updates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-white bg-[#1A2538] border border-[#1A2538] focus:outline-none focus:ring-2 focus:ring-[#00D4FF]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)]"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
