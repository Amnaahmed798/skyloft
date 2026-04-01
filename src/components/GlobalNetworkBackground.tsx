"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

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
  "#22d3ee", // cyan-400
  "#a855f7", // purple-500
  "#ec4899", // pink-500
  "#34d399", // emerald-400
  "#60a5fa", // blue-400
  "#f472b6", // pink-400
];

const LINE_COLORS = [
  "rgba(34, 211, 238, 0.4)", // cyan
  "rgba(168, 85, 247, 0.4)", // purple
  "rgba(236, 72, 153, 0.4)", // pink
  "rgba(52, 211, 153, 0.4)", // emerald
  "rgba(96, 165, 250, 0.4)", // blue
];

// Approximate global city coordinates (normalized 0-1)
const GLOBAL_LOCATIONS = [
  // North America
  { x: 0.18, y: 0.35 }, // New York
  { x: 0.12, y: 0.38 }, // Los Angeles
  { x: 0.15, y: 0.42 }, // Chicago
  { x: 0.17, y: 0.52 }, // Mexico City
  // South America
  { x: 0.25, y: 0.65 }, // São Paulo
  { x: 0.22, y: 0.58 }, // Bogotá
  { x: 0.28, y: 0.75 }, // Buenos Aires
  // Europe
  { x: 0.52, y: 0.28 }, // London
  { x: 0.54, y: 0.30 }, // Paris
  { x: 0.56, y: 0.29 }, // Berlin
  { x: 0.58, y: 0.32 }, // Moscow
  { x: 0.53, y: 0.35 }, // Madrid
  { x: 0.57, y: 0.33 }, // Warsaw
  // Africa
  { x: 0.50, y: 0.52 }, // Lagos
  { x: 0.55, y: 0.48 }, // Cairo
  { x: 0.54, y: 0.62 }, // Cape Town
  // Asia
  { x: 0.72, y: 0.35 }, // Beijing
  { x: 0.78, y: 0.38 }, // Tokyo
  { x: 0.70, y: 0.42 }, // Mumbai
  { x: 0.73, y: 0.40 }, // Shanghai
  { x: 0.68, y: 0.45 }, // Dubai
  { x: 0.75, y: 0.50 }, // Singapore
  { x: 0.71, y: 0.48 }, // Bangkok
  // Oceania
  { x: 0.85, y: 0.72 }, // Sydney
  { x: 0.83, y: 0.68 }, // Melbourne
];

export function GlobalNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const timeRef = useRef(0);

  const createHexGrid = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const hexSize = 50;
    const hexHeight = hexSize * Math.sqrt(3);
    
    ctx.strokeStyle = "rgba(30, 58, 138, 0.15)"; // Very subtle blue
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
    const nodes: Node[] = GLOBAL_LOCATIONS.map((loc, index) => ({
      x: loc.x * width,
      y: loc.y * height,
      baseX: loc.x * width,
      baseY: loc.y * height,
      color: NODE_COLORS[index % NODE_COLORS.length],
      size: 3 + Math.random() * 3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.5,
    }));
    nodesRef.current = nodes;
  }, []);

  const createConnections = useCallback(() => {
    const nodes = nodesRef.current;
    const connections: Connection[] = [];
    const maxDistance = Math.min(nodes.length * 150, 400);
    
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].baseX - nodes[j].baseX;
        const dy = nodes[i].baseY - nodes[j].baseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxDistance) {
          connections.push({
            from: i,
            to: j,
            color: LINE_COLORS[Math.floor(Math.random() * LINE_COLORS.length)],
            width: 0.5 + Math.random() * 1,
            phase: Math.random() * Math.PI * 2,
            speed: 0.02 + Math.random() * 0.03,
          });
        }
      }
    }
    connectionsRef.current = connections;
  }, []);

  const drawNode = useCallback((ctx: CanvasRenderingContext2D, node: Node, time: number) => {
    const pulse = Math.sin(time * node.speed + node.phase) * 0.3 + 0.7;
    const currentSize = node.size * (0.8 + pulse * 0.4);
    
    // Convert hex to rgba
    const hexToRgba = (hex: string, alpha: number) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };
    
    // Glow effect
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
    
    // Core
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
    
    // Parse connection color (rgba string) and adjust alpha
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
    
    // Animated particle along the line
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
      
      // Draw hex grid
      createHexGrid(ctx, canvas.width, canvas.height);
      
      // Draw connections first (behind nodes)
      connectionsRef.current.forEach(conn => {
        drawConnection(ctx, conn, timeRef.current);
      });
      
      // Draw nodes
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="absolute inset-0"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: 0.7 }}
      />
    </motion.div>
  );
}
