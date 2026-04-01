"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

interface Node {
  x: number;
  y: number;
  label: string;
  type: "skyloft" | "company" | "service";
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
  skyloft: "#c084fc", // brighter purple
  undulus: "#22d3ee", // cyan
  sandpiper: "#f472b6", // bright pink
  osprey: "#60a5fa", // bright blue
  service: "#34d399", // emerald
};

export function BusinessNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const timeRef = useRef(0);

  // Define network structure: Skyloft → Companies → Services
  const createNetwork = useCallback((width: number, height: number) => {
    const nodes: Node[] = [];
    const connections: Connection[] = [];
    
    const centerX = width / 2;
    const isMobile = width < 768;
    
    // Responsive positioning with more spacing
    const topY = height * (isMobile ? 0.06 : 0.08);
    const midY = height * (isMobile ? 0.30 : 0.38);
    const bottomY = height * (isMobile ? 0.60 : 0.75);
    
    // Responsive node sizes
    const skyloftSize = isMobile ? 12 : 18;
    const companySize = isMobile ? 9 : 12;
    const serviceSize = isMobile ? 5 : 7;
    
    // Responsive spacing for companies
    const companyOffset = isMobile ? 0.20 : 0.28;
    
    // Skyloft (center top)
    nodes.push({
      x: centerX,
      y: topY,
      label: "SKYLOFT",
      type: "skyloft",
      color: COLORS.skyloft,
      size: skyloftSize,
      phase: 0,
      speed: 1,
    });
    
    // Companies (middle row)
    const companies = [
      { name: "UNDULUS", color: COLORS.undulus, xOffset: -companyOffset },
      { name: "SANDPIPER", color: COLORS.sandpiper, xOffset: 0 },
      { name: "B&W OSPREY", color: COLORS.osprey, xOffset: companyOffset },
    ];
    
    companies.forEach((company, index) => {
      nodes.push({
        x: centerX + company.xOffset * width,
        y: midY,
        label: company.name,
        type: "company",
        color: company.color,
        size: companySize,
        phase: index * 0.5,
        speed: 0.8,
      });
      
      // Connect Skyloft to each company
      connections.push({
        from: 0,
        to: index + 1,
        color: company.color,
        width: isMobile ? 2.5 : 4,
        phase: index * 0.3,
        speed: 0.015,
      });
    });
    
    // Services for each company (bottom row clusters)
    // Desktop labels (full names)
    const undulusServicesDesktop = [
      "Overseas Employment", "Higher Returns", "Professional",
      "Customized Plans", "Certified", "Deep Exam"
    ];
    const sandpiperServicesDesktop = [
      "Tech Services", "Overseas Recruit", "Delivery",
      "Furniture Supply", "Office Equipment", "Material Supply",
      "Equipment Rental", "CCTV", "Waste Mgmt", "Manpower"
    ];
    const ospreyServicesDesktop = [
      "Web Dev", "Mobile App", "AI Automation",
      "Design & Branding", "Digital Marketing"
    ];
    
    // Mobile labels (short names)
    const undulusServicesMobile = [
      "Overseas", "Returns", "Professional",
      "Customized", "Certified", "Exam"
    ];
    const sandpiperServicesMobile = [
      "Tech", "Recruit", "Delivery",
      "Furniture", "Office", "Material",
      "Rental", "CCTV", "Waste", "Manpower"
    ];
    const ospreyServicesMobile = [
      "Web", "Mobile", "AI",
      "Design", "Marketing"
    ];
    
    const serviceClusters = [
      { 
        services: isMobile ? undulusServicesMobile : undulusServicesDesktop, 
        companyIndex: 1, 
        color: COLORS.undulus 
      },
      { 
        services: isMobile ? sandpiperServicesMobile : sandpiperServicesDesktop, 
        companyIndex: 2, 
        color: COLORS.sandpiper 
      },
      { 
        services: isMobile ? ospreyServicesMobile : ospreyServicesDesktop, 
        companyIndex: 3, 
        color: COLORS.osprey 
      },
    ];
    
    let nodeIndex = 4;
    serviceClusters.forEach((cluster) => {
      const companyNode = nodes[cluster.companyIndex];
      const clusterWidth = isMobile ? 0.28 * width : 0.24 * width;
      const startX = companyNode.x - clusterWidth / 2;
      const stepX = clusterWidth / (cluster.services.length - 1 || 1);
      
      cluster.services.forEach((service, svcIndex) => {
        const svcX = cluster.services.length > 1 
          ? startX + stepX * svcIndex 
          : companyNode.x;
        
        nodes.push({
          x: svcX,
          y: bottomY + (svcIndex % 2) * (isMobile ? 35 : 50),
          label: service,
          type: "service",
          color: cluster.color,
          size: serviceSize,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 0.4,
        });
        
        // Connect company to service
        connections.push({
          from: cluster.companyIndex,
          to: nodeIndex,
          color: cluster.color,
          width: isMobile ? 1.2 : 2,
          phase: Math.random(),
          speed: 0.01 + Math.random() * 0.01,
        });
        
        nodeIndex++;
      });
    });
    
    nodesRef.current = nodes;
    connectionsRef.current = connections;
  }, []);

  const drawHexGrid = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const hexSize = 50;
    const hexHeight = hexSize * Math.sqrt(3);
    
    ctx.strokeStyle = "rgba(99, 102, 241, 0.12)";
    ctx.lineWidth = 1;
    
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
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
  }, []);

  const drawNode = useCallback((ctx: CanvasRenderingContext2D, node: Node, time: number) => {
    const pulse = Math.sin(time * node.speed + node.phase) * 0.4 + 0.6;
    const currentSize = node.size * (0.9 + pulse * 0.3);
    
    // Subtle tight glow
    const gradient = ctx.createRadialGradient(
      node.x, node.y, 0,
      node.x, node.y, currentSize * 2
    );
    gradient.addColorStop(0, node.color + "88");
    gradient.addColorStop(1, "transparent");
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 2, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Bright core
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    
    // Colored outer ring
    ctx.beginPath();
    ctx.arc(node.x, node.y, currentSize, 0, Math.PI * 2);
    ctx.fillStyle = node.color;
    ctx.fill();
    
    // Label background for readability
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    const textWidth = ctx.measureText(node.label).width;
    const labelHeight = 18;
    const labelY = node.y + currentSize + 20;
    ctx.beginPath();
    ctx.roundRect(
      node.x - textWidth / 2 - 6,
      labelY - labelHeight / 2,
      textWidth + 12,
      labelHeight,
      4
    );
    ctx.fill();
    
    // Label text
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 10px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.label, node.x, labelY);
  }, []);

  const drawConnection = useCallback((ctx: CanvasRenderingContext2D, connection: Connection, time: number) => {
    const fromNode = nodesRef.current[connection.from];
    const toNode = nodesRef.current[connection.to];
    
    if (!fromNode || !toNode) return;
    
    const pulse = Math.sin(time * connection.speed + connection.phase) * 0.5 + 0.5;
    const alpha = 0.3 + pulse * 0.5;
    
    // Simple curved line (bezier) instead of boxy flowchart
    const controlY = fromNode.y + (toNode.y - fromNode.y) * 0.5;
    
    ctx.strokeStyle = connection.color + Math.floor(alpha * 255).toString(16).padStart(2, "0");
    ctx.lineWidth = connection.width * (0.8 + pulse * 0.4);
    ctx.shadowColor = connection.color;
    ctx.shadowBlur = 15;
    ctx.lineCap = "round";
    
    // Draw curved path
    ctx.beginPath();
    ctx.moveTo(fromNode.x, fromNode.y);
    ctx.bezierCurveTo(
      fromNode.x, controlY,
      toNode.x, controlY,
      toNode.x, toNode.y
    );
    ctx.stroke();
    ctx.shadowBlur = 0;
    
    // Animated particle along bezier curve
    const t = ((time * 0.3 + connection.phase) % 1);
    
    // Bezier curve formula: B(t) = (1-t)³*P0 + 3(1-t)²*t*P1 + 3(1-t)*t²*P2 + t³*P3
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    
    const particleX = 
      mt2 * mt * fromNode.x +
      3 * mt2 * t * fromNode.x +
      3 * mt * t2 * toNode.x +
      t2 * t * toNode.x;
    
    const particleY = 
      mt2 * mt * fromNode.y +
      3 * mt2 * t * controlY +
      3 * mt * t2 * controlY +
      t2 * t * toNode.y;
    
    // Particle glow
    const particleGlow = ctx.createRadialGradient(
      particleX, particleY, 0,
      particleX, particleY, 20
    );
    particleGlow.addColorStop(0, connection.color + "ff");
    particleGlow.addColorStop(0.5, connection.color + "88");
    particleGlow.addColorStop(1, "transparent");
    
    ctx.beginPath();
    ctx.arc(particleX, particleY, 20, 0, Math.PI * 2);
    ctx.fillStyle = particleGlow;
    ctx.fill();
    
    // Particle core
    ctx.beginPath();
    ctx.arc(particleX, particleY, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(particleX, particleY, 3, 0, Math.PI * 2);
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
      
      drawHexGrid(ctx, canvas.width, canvas.height);
      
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
  }, [createNetwork, drawHexGrid, drawNode, drawConnection]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative py-[200px] bg-gradient-to-b from-[#050810] via-[#0a0f20] to-[#050810] overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />
    </motion.section>
  );
}
