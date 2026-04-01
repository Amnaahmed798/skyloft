"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Node {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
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

const NODE_COLORS = [
  "#22d3ee",
  "#a855f7",
  "#ec4899",
  "#34d399",
  "#60a5fa",
  "#f472b6",
];

const LINE_COLORS = [
  "rgba(34, 211, 238, 0.4)",
  "rgba(168, 85, 247, 0.4)",
  "rgba(236, 72, 153, 0.4)",
  "rgba(52, 211, 153, 0.4)",
  "rgba(96, 165, 250, 0.4)",
];

// Ecosystem node positions (normalized 0-1)
const ECOSYSTEM_NODES = [
  // Skyloft (center top)
  { x: 0.5, y: 0.15, label: "skyloft" },
  // Undulus International (left)
  { x: 0.25, y: 0.45, label: "undulus" },
  // Sandpiper (center)
  { x: 0.5, y: 0.5, label: "sandpiper" },
  // Black & White Osprey (right)
  { x: 0.75, y: 0.45, label: "osprey" },
  // Undulus Services (bottom left cluster)
  { x: 0.12, y: 0.75, label: "undulus-service-1" },
  { x: 0.2, y: 0.8, label: "undulus-service-2" },
  { x: 0.28, y: 0.78, label: "undulus-service-3" },
  { x: 0.15, y: 0.85, label: "undulus-service-4" },
  { x: 0.25, y: 0.88, label: "undulus-service-5" },
  { x: 0.32, y: 0.85, label: "undulus-service-6" },
  // Sandpiper Services (bottom center cluster)
  { x: 0.42, y: 0.78, label: "sandpiper-service-1" },
  { x: 0.5, y: 0.82, label: "sandpiper-service-2" },
  { x: 0.58, y: 0.78, label: "sandpiper-service-3" },
  { x: 0.45, y: 0.88, label: "sandpiper-service-4" },
  { x: 0.55, y: 0.88, label: "sandpiper-service-5" },
  // Osprey Services (bottom right cluster)
  { x: 0.68, y: 0.78, label: "osprey-service-1" },
  { x: 0.76, y: 0.82, label: "osprey-service-2" },
  { x: 0.84, y: 0.78, label: "osprey-service-3" },
  { x: 0.72, y: 0.88, label: "osprey-service-4" },
  { x: 0.8, y: 0.88, label: "osprey-service-5" },
];

const undulusServices = [
  "Higher Returns",
  "Professional Agency",
  "Customized Plans",
  "Certified Agency",
  "Deep Examination",
  "Overseas Employment",
];

const sandpiperServices = [
  "Technology Services",
  "Overseas Recruitment",
  "Delivery Services",
  "IT Solutions",
  "Innovation Hub",
];

const ospreyServices = [
  "Web Development",
  "Mobile App Dev",
  "AI Automation",
  "Creative Branding",
  "Digital Marketing",
];

export function BusinessEcosystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const timeRef = useRef(0);

  const createHexGrid = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const hexSize = 40;
    const hexHeight = hexSize * Math.sqrt(3);
    
    ctx.strokeStyle = "rgba(30, 58, 138, 0.08)";
    ctx.lineWidth = 0.5;
    
    const rows = Math.ceil(height / hexHeight) + 1;
    const cols = Math.ceil(width / (hexSize * 1.5)) + 1;
    
    for (let row = -1; row < rows; row++) {
      for (let col = -1; col < cols; col++) {
        const x = col * hexSize * 1.5 + (row % 2 === 0 ? 0 : hexSize * 0.75);
        const y = row * hexHeight * 0.5;
        
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const hx = x + hexSize * Math.cos(angle);
          const hy = y + hexSize * Math.sin(angle);
          if (i === 0) {
            ctx.moveTo(hx, hy);
          } else {
            ctx.lineTo(hx, hy);
          }
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
  }, []);

  const createNodes = useCallback((width: number, height: number) => {
    const nodes: Node[] = ECOSYSTEM_NODES.map((loc, index) => ({
      x: loc.x * width,
      y: loc.y * height,
      baseX: loc.x * width,
      baseY: loc.y * height,
      color: NODE_COLORS[index % NODE_COLORS.length],
      size: loc.label === "skyloft" ? 8 : loc.label.includes("skyloft") || loc.label.includes("undulus") || loc.label.includes("sandpiper") || loc.label.includes("osprey") && !loc.label.includes("service") ? 5 : 3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.5,
    }));
    nodesRef.current = nodes;
  }, []);

  const createConnections = useCallback(() => {
    const nodes = nodesRef.current;
    const connections: Connection[] = [];
    
    // Connect Skyloft to companies (indices 0 -> 1, 2, 3)
    connections.push({ from: 0, to: 1, color: LINE_COLORS[0], width: 2, phase: 0, speed: 0.03 });
    connections.push({ from: 0, to: 2, color: LINE_COLORS[1], width: 2, phase: 1, speed: 0.03 });
    connections.push({ from: 0, to: 3, color: LINE_COLORS[2], width: 2, phase: 2, speed: 0.03 });
    
    // Connect Undulus to its services (index 1 -> 4-9)
    for (let i = 4; i <= 9; i++) {
      connections.push({ from: 1, to: i, color: LINE_COLORS[0], width: 1, phase: Math.random(), speed: 0.02 + Math.random() * 0.02 });
    }
    
    // Connect Sandpiper to its services (index 2 -> 10-14)
    for (let i = 10; i <= 14; i++) {
      connections.push({ from: 2, to: i, color: LINE_COLORS[1], width: 1, phase: Math.random(), speed: 0.02 + Math.random() * 0.02 });
    }
    
    // Connect Osprey to its services (index 3 -> 15-19)
    for (let i = 15; i <= 19; i++) {
      connections.push({ from: 3, to: i, color: LINE_COLORS[2], width: 1, phase: Math.random(), speed: 0.02 + Math.random() * 0.02 });
    }
    
    connectionsRef.current = connections;
  }, []);

  const drawNode = useCallback((ctx: CanvasRenderingContext2D, node: Node, time: number) => {
    const pulse = Math.sin(time * node.speed + node.phase) * 0.3 + 0.7;
    const currentSize = node.size * (0.8 + pulse * 0.4);
    
    const hexToRgba = (hex: string, alpha: number) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };
    
    const gradient = ctx.createRadialGradient(
      node.x, node.y, 0,
      node.x, node.y, currentSize * 3
    );
    gradient.addColorStop(0, hexToRgba(node.color, 0.8));
    gradient.addColorStop(0.5, hexToRgba(node.color, 0.3));
    gradient.addColorStop(1, "transparent");
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 3, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize, 0, Math.PI * 2);
    ctx.fillStyle = node.color;
    ctx.fill();
  }, []);

  const drawConnection = useCallback((ctx: CanvasRenderingContext2D, connection: Connection, time: number) => {
    const fromNode = nodesRef.current[connection.from];
    const toNode = nodesRef.current[connection.to];
    
    if (!fromNode || !toNode) return;
    
    const pulse = Math.sin(time * connection.speed + connection.phase) * 0.5 + 0.5;
    const alpha = 0.2 + pulse * 0.3;
    
    const baseColor = connection.color.match(/rgba\((\d+),\s*(\d+),\s*(\d+)/);
    const lineColor = baseColor 
      ? `rgba(${baseColor[1]}, ${baseColor[2]}, ${baseColor[3]}, ${alpha})`
      : connection.color;
    
    ctx.beginPath();
    ctx.moveTo(fromNode.x, fromNode.y);
    ctx.lineTo(toNode.x, toNode.y);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = connection.width * (0.8 + pulse * 0.4);
    ctx.stroke();
    
    const particlePos = ((time * connection.speed * 50 + connection.phase) % 1);
    const particleX = fromNode.x + (toNode.x - fromNode.x) * particlePos;
    const particleY = fromNode.y + (toNode.y - fromNode.y) * particlePos;
    
    const particleColor = baseColor 
      ? `rgba(${baseColor[1]}, ${baseColor[2]}, ${baseColor[3]}, 0.9)`
      : connection.color;
    
    ctx.beginPath();
    ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
    ctx.fillStyle = particleColor;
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
        createNodes(canvas.width, canvas.height);
        createConnections();
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      timeRef.current += 0.016;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      createHexGrid(ctx, canvas.width, canvas.height);
      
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
  }, [createHexGrid, createNodes, createConnections, drawNode, drawConnection]);

  return (
    <section className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Animated Network Background */}
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          style={{ opacity: 0.6 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-black mb-4"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] bg-clip-text text-transparent">
              Business Ecosystem
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Connected excellence across industries and services
          </motion.p>
        </div>

        {/* Ecosystem Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Undulus International */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full overflow-hidden border-0 rounded-3xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 hover:-translate-y-2">
              <div className="h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500" />
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900">Undulus International</CardTitle>
                <Badge className="w-fit bg-blue-100 text-blue-700 hover:bg-blue-200 border-0 font-medium">
                  Global Trade & Commerce
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {undulusServices.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 text-sm rounded-full font-medium border border-blue-100"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sandpiper */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="h-full overflow-hidden border-0 rounded-3xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 hover:-translate-y-2">
              <div className="h-1.5 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF]" />
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900">Sandpiper</CardTitle>
                <Badge className="w-fit bg-[#00D4FF]/10 text-[#00D4FF] hover:bg-[#00D4FF]/20 border-0 font-medium">
                  Technology & Innovation
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {sandpiperServices.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1.5 bg-gradient-to-r from-[#00D4FF]/10 to-[#00E0FF]/10 text-[#00D4FF] text-sm rounded-full font-medium border border-[#00D4FF]/20"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Black & White Osprey */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="h-full overflow-hidden border-0 rounded-3xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_60px_rgba(0,212,255,0.25)] transition-all duration-500 hover:-translate-y-2">
              <div className="h-1.5 bg-gradient-to-r from-gray-700 to-gray-900" />
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900">Black & White Osprey</CardTitle>
                <Badge className="w-fit bg-gray-100 text-gray-700 hover:bg-gray-200 border-0 font-medium">
                  Business Consulting
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {ospreyServices.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1.5 bg-gradient-to-r from-gray-50 to-slate-50 text-gray-700 text-sm rounded-full font-medium border border-gray-100"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Skyloft Center Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute top-20 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] rounded-full blur-xl opacity-30 animate-pulse" />
            <div className="relative px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#00E0FF] rounded-full shadow-2xl">
              <span className="text-[#0B1425] font-black text-xl tracking-wider">SKYLOFT</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
