"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface Node {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  label: string;
  type: "skyloft" | "company";
  color: string;
  size: number;
  phase: number;
  speed: number;
}

interface Connection {
  from: number;
  to: number;
  color: string;
  width: number;
  phase: number;
  speed: number;
}

const COLORS = {
  skyloft: "#c084fc",
  undulus: "#22d3ee",
  sandpiper: "#f472b6",
  osprey: "#60a5fa",
};

const companiesData = [
  {
    name: "Undulus International",
    tagline: "Overseas Employment & Manpower Recruitment",
    description: "Government authorized overseas employment promoter since 2007, connecting talent with opportunities across the Middle East and beyond.",
    gradient: "from-blue-500 to-cyan-500",
    href: "/our-business/undulus-international",
    logo: "/images/UndulusInternationallogo.png",
  },
  {
    name: "Sandpiper",
    tagline: "Manpower, Construction & Electromechanical Services",
    description: "Leading provider of manpower supply, construction, electromechanical, and landscaping services in the Kingdom of Saudi Arabia.",
    gradient: "from-purple-500 to-pink-500",
    href: "/our-business/sandpiper",
    logo: "/images/sandpiperlogo.png",
  },
  {
    name: "Black & White Osprey",
    tagline: "Digital Solutions & Creative Branding",
    description: "Comprehensive digital solutions including web/mobile development, AI automation, creative design, and social media marketing.",
    gradient: "from-gray-700 to-gray-900",
    href: "/our-business/black-and-white-osprey",
    logo: "/images/blackandwhiteosperylogo1.png",
  },
];

export function CompaniesNetworkSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const timeRef = useRef(0);
  const [nodePositions, setNodePositions] = useState<{ x: number; y: number; label: string; color: string }[]>([]);

  const createNetwork = useCallback((width: number, height: number) => {
    const nodes: Node[] = [];
    const connections: Connection[] = [];

    const centerX = width / 2;
    const isMobile = width < 768;

    const topY = height * 0.2;
    const midY = height * 0.55;

    const skyloftSize = isMobile ? 10 : 14;
    const companySize = isMobile ? 8 : 10;

    const companyOffset = isMobile ? 0.25 : 0.3;

    // Skyloft (center top)
    nodes.push({
      x: centerX,
      y: topY,
      baseX: centerX,
      baseY: topY,
      label: "SKYLOFT",
      type: "skyloft",
      color: COLORS.skyloft,
      size: skyloftSize,
      phase: 0,
      speed: 1,
    });

    // Companies (middle row)
    const companies = [
      { name: "UNDULUS", color: COLORS.undulus, xOffset: -companyOffset, logo: companiesData[0].logo },
      { name: "SANDPIPER", color: COLORS.sandpiper, xOffset: 0, logo: companiesData[1].logo },
      { name: "B&W OSPREY", color: COLORS.osprey, xOffset: companyOffset, logo: companiesData[2].logo },
    ];

    companies.forEach((company, index) => {
      nodes.push({
        x: centerX + company.xOffset * width,
        y: midY,
        baseX: centerX + company.xOffset * width,
        baseY: midY,
        label: company.name,
        type: "company",
        color: company.color,
        size: companySize,
        phase: index * 0.5,
        speed: 0.8,
      });
    });

    // Store positions for name overlays
    setNodePositions([
      { x: centerX, y: topY, label: "SKYLOFT", color: COLORS.skyloft },
      ...companies.map((c, i) => ({
        x: centerX + c.xOffset * width,
        y: midY,
        label: companiesData[i].name,
        color: c.color,
      })),
    ]);

    // Connections from Skyloft to each company
    for (let i = 0; i < 3; i++) {
      connections.push({
        from: 0,
        to: i + 1,
        color: companies[i].color,
        width: isMobile ? 2 : 3,
        phase: i * 0.3,
        speed: 0.015,
      });
    }

    nodesRef.current = nodes;
    connectionsRef.current = connections;
  }, []);

  const drawNode = useCallback((ctx: CanvasRenderingContext2D, node: Node, time: number) => {
    const pulse = Math.sin(time * node.speed + node.phase) * 0.4 + 0.6;
    const currentSize = node.size;

    // Outer pulsing rings
    for (let i = 3; i > 0; i--) {
      const ringAlpha = (1 - i / 4) * pulse * 0.5;
      const ringSize = currentSize * (1 + i * 0.8);
      
      ctx.beginPath();
      ctx.arc(node.x, node.y, ringSize * 2, 0, Math.PI * 2);
      ctx.fillStyle = node.color + Math.floor(ringAlpha * 255).toString(16).padStart(2, "0");
      ctx.fill();
    }

    // Strong glow effect
    const gradient = ctx.createRadialGradient(
      node.x, node.y, 0,
      node.x, node.y, currentSize * 4
    );
    gradient.addColorStop(0, node.color + "cc");
    gradient.addColorStop(0.4, node.color + "66");
    gradient.addColorStop(1, "transparent");

    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 4, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Outer colored ring
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 2, 0, Math.PI * 2);
    ctx.fillStyle = node.color;
    ctx.fill();

    // Inner white core
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 1.2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    // Center colored dot
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 0.7, 0, Math.PI * 2);
    ctx.fillStyle = node.color;
    ctx.fill();
  }, []);

  const drawConnection = useCallback((ctx: CanvasRenderingContext2D, connection: Connection, time: number) => {
    const fromNode = nodesRef.current[connection.from];
    const toNode = nodesRef.current[connection.to];

    if (!fromNode || !toNode) return;

    const pulse = Math.sin(time * connection.speed + connection.phase) * 0.5 + 0.5;
    const alpha = 0.4 + pulse * 0.6;

    // Draw outer glow line
    ctx.strokeStyle = connection.color + Math.floor(alpha * 255).toString(16).padStart(2, "0");
    ctx.lineWidth = connection.width * 1.5;
    ctx.shadowColor = connection.color;
    ctx.shadowBlur = 20;
    ctx.lineCap = "round";

    // Draw square/rectangular path (flowchart style)
    const midY = fromNode.y + (toNode.y - fromNode.y) * 0.5;

    ctx.beginPath();
    ctx.moveTo(fromNode.x, fromNode.y);
    // Vertical line down from top node
    ctx.lineTo(fromNode.x, midY);
    // Horizontal line to align with bottom node
    ctx.lineTo(toNode.x, midY);
    // Vertical line down to bottom node
    ctx.lineTo(toNode.x, toNode.y);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Animate particle along the square path
    const totalLength = Math.abs(midY - fromNode.y) + Math.abs(toNode.x - fromNode.x) + Math.abs(toNode.y - midY);
    const t = ((time * 0.4 + connection.phase) % 1);
    const distance = t * totalLength;

    let particleX = fromNode.x;
    let particleY = fromNode.y;
    let traveled = 0;

    // First segment (vertical down)
    const seg1Length = Math.abs(midY - fromNode.y);
    if (distance <= seg1Length) {
      particleY = fromNode.y + distance;
    } else {
      traveled = seg1Length;
      particleY = midY;

      // Second segment (horizontal)
      const seg2Length = Math.abs(toNode.x - fromNode.x);
      if (distance <= traveled + seg2Length) {
        const remaining = distance - traveled;
        particleX = fromNode.x + (toNode.x > fromNode.x ? remaining : -remaining);
      } else {
        traveled += seg2Length;
        particleX = toNode.x;

        // Third segment (vertical down)
        const remaining = distance - traveled;
        particleY = midY + remaining;
      }
    }

    // Large particle glow
    const particleGlow = ctx.createRadialGradient(
      particleX, particleY, 0,
      particleX, particleY, 25
    );
    particleGlow.addColorStop(0, connection.color + "ff");
    particleGlow.addColorStop(0.4, connection.color + "aa");
    particleGlow.addColorStop(1, "transparent");

    ctx.beginPath();
    ctx.arc(particleX, particleY, 25, 0, Math.PI * 2);
    ctx.fillStyle = particleGlow;
    ctx.fill();

    // Particle core
    ctx.beginPath();
    ctx.arc(particleX, particleY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(particleX, particleY, 4, 0, Math.PI * 2);
    ctx.fillStyle = connection.color;
    ctx.fill();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        createNetwork(canvas.width, canvas.height);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      timeRef.current += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      connectionsRef.current.forEach(conn => {
        drawConnection(ctx, conn, timeRef.current);
      });

      nodesRef.current.forEach(node => {
        drawNode(ctx, node, timeRef.current);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [createNetwork, drawNode, drawConnection]);

  return (
    <>
      {/* Combined Global Network & Companies Section */}
      <section className="relative py-12 bg-gradient-to-br from-[#0B1425] via-[#050B18] to-[#1A2538] overflow-hidden">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#00D4FF] rounded-full blur-xl opacity-30 animate-pulse" />
              <div className="relative px-8 py-3 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] rounded-full shadow-[0_10px_30px_rgba(0,212,255,0.25)]">
                <span className="text-[#0B1425] font-black text-lg tracking-wider">SKYLOFT</span>
              </div>
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
            Our{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
              Companies
            </span>
          </h2>
          <p className="text-[#C0D4FF] text-lg max-w-2xl mx-auto">
            A diverse portfolio of excellence across industries
          </p>
        </div>

        {/* Network Animation Canvas - Full Width */}
        <div className="relative h-[300px] md:h-[400px] mb-0 overflow-hidden">
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          {/* Name Overlays */}
          {nodePositions.map((node, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2"
              style={{
                left: node.x,
                top: index === 0 ? node.y - 60 : node.y + 40
              }}
            >
              <p className="text-white font-bold text-sm md:text-base tracking-wider whitespace-nowrap" style={{ color: node.color, textShadow: `0 0 20px ${node.color}` }}>
                {node.label}
              </p>
            </div>
          ))}
        </div>

        {/* Companies Cards */}
        <div className="container mx-auto px-6 -mt-8">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {companiesData.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={company.href} className="group block">
                  <Card className="h-full overflow-hidden border-0 rounded-3xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 group-hover:-translate-y-3">
                    <div className={`h-2 bg-gradient-to-r ${company.gradient}`} />
                    <div className="relative h-40 overflow-hidden bg-white p-6 flex items-center justify-center">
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
                    <CardHeader className="pt-4 pb-4">
                      <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-[#00D4FF] transition-colors">
                        {company.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 font-medium">
                        {company.tagline}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm mb-4">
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

          <div className="text-center mt-12">
            <Link
              href="/our-business"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] text-[#0B1425] font-bold rounded-full hover:from-[#00E0FF] hover:to-[#00D4FF] transition-all shadow-[0_10px_30px_rgba(0,212,255,0.25)] hover:shadow-[0_20px_40px_rgba(0,212,255,0.35)] hover:-translate-y-1"
            >
              Learn More About Our Companies
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
