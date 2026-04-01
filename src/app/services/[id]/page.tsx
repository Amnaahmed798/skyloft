import { notFound } from "next/navigation";
import ServiceClientWrapper from "./ServiceClientWrapper";

type Service = {
  id: string;
  icon: "Code2" | "Users" | "TrendingUp" | "Rocket" | "GraduationCap" | "Lightbulb";
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  image: string;
  gradient: string;
  features: string[];
  benefits: string[];
};

const services: Service[] = [
  {
    id: "it-services",
    icon: "Code2",
    title: "IT Services",
    tagline: "Transform Your Digital Future",
    description: "Transform your business with cutting-edge technology solutions.",
    fullDescription: "We provide comprehensive IT services including custom software development, cloud solutions, cybersecurity, digital transformation consulting, and IT infrastructure management. Our expert team leverages the latest technologies to deliver scalable, secure, and innovative solutions.",
    image: "/images/it-services-detail.jpg",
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
    icon: "Users",
    title: "HR Consultancy Services",
    tagline: "Building Your Dream Team",
    description: "Strategic HR solutions to build and nurture your workforce.",
    fullDescription: "Our comprehensive HR services cover everything from talent acquisition and recruitment to employee development, performance management, and HR compliance. We help you build a workforce that drives success.",
    image: "/images/hr-services-detail.jpg",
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
    icon: "TrendingUp",
    title: "Finance Consultency",
    tagline: "Smart Finance, Smarter Future",
    description: "Expert financial guidance for optimal business performance.",
    fullDescription: "From financial planning and analysis to investment advisory, tax consulting, and risk management, our financial experts provide strategic insights to maximize your profitability and ensure sustainable growth.",
    image: "/images/financial-services-detail.jpg",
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
    icon: "Rocket",
    title: "Business Startup Ideas Services",
    tagline: "From Idea to Reality",
    description: "From idea validation to successful market launch.",
    fullDescription: "We nurture entrepreneurs from ideation to execution. Our startup services include business plan development, market research, funding assistance, mentorship, incubation support, and go-to-market strategies.",
    image: "/images/startups-detail.jpg",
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
    icon: "GraduationCap",
    title: "IT Tranings Services",
    tagline: "Empowering Through Education",
    description: "Industry-leading training to upskill your workforce.",
    fullDescription: "Our training programs cover technical skills, leadership development, soft skills, and industry-specific certifications. We offer customized corporate training, workshops, seminars, and e-learning solutions.",
    image: "/images/training-detail.jpg",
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
    icon: "Lightbulb",
    title: "Consultency",
    tagline: "Expert Guidance for Success",
    description: "Building a better future for people and planet.",
    fullDescription: "Our consultancy services span multiple domains, providing expert guidance to help you navigate complex business challenges and seize new opportunities.",
    image: "/images/consultancy-detail.jpg",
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

export function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const service = services.find((s) => s.id === resolvedParams.id);

  if (!service) {
    notFound();
  }

  return <ServiceClientWrapper service={service} />;
}
