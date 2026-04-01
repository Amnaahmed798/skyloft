"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  color: string;
  phase: number;
  speed: number;
  label?: string;
}

interface Connection {
  from: number;
  to: number;
  width: number;
  phase: number;
  speed: number;
}

const COLORS = {
  primary: "#a855f7",
  secondary: "#22d3ee",
  accent: "#f472b6",
  gold: "#fbbf24",
};

export function AboutHeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const connectionsRef = useRef<Connection[]>([]);
  const timeRef = useRef(0);

  const createConstellation = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    const connections: Connection[] = [];
    const centerX = width / 2;
    const centerY = height / 2;

    // Central hub (Skyloft)
    particles.push({
      x: centerX,
      y: centerY,
      baseX: centerX,
      baseY: centerY,
      size: 12,
      color: COLORS.primary,
      phase: 0,
      speed: 1,
      label: "SKYLOFT",
    });

    // Inner ring - 3 companies
    const innerRadius = Math.min(width, height) * 0.18;
    const companyAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
    const companyColors = [COLORS.secondary, COLORS.accent, COLORS.gold];
    const companyNames = ["UNDULUS", "SANDPIPER", "B&W OSPREY"];

    companyAngles.forEach((angle, i) => {
      particles.push({
        x: centerX + Math.cos(angle) * innerRadius,
        y: centerY + Math.sin(angle) * innerRadius,
        baseX: centerX + Math.cos(angle) * innerRadius,
        baseY: centerY + Math.sin(angle) * innerRadius,
        size: 8,
        color: companyColors[i],
        phase: i * 0.5,
        speed: 0.8,
        label: companyNames[i],
      });

      // Connect to center
      connections.push({
        from: 0,
        to: i + 1,
        width: 2.5,
        phase: i * 0.3,
        speed: 0.02,
      });
    });

    // Outer ring - 8 values
    const outerRadius = Math.min(width, height) * 0.35;
    const valueCount = 8;
    const valueLabels = ["EXCELLENCE", "INNOVATION", "TEAMWORK", "INTEGRITY", "GROWTH", "TRUST", "IMPACT", "VISION"];

    for (let i = 0; i < valueCount; i++) {
      const angle = (i / valueCount) * Math.PI * 2 - Math.PI / 2;
      particles.push({
        x: centerX + Math.cos(angle) * outerRadius,
        y: centerY + Math.sin(angle) * outerRadius,
        baseX: centerX + Math.cos(angle) * outerRadius,
        baseY: centerY + Math.sin(angle) * outerRadius,
        size: 5,
        color: COLORS.primary,
        phase: i * 0.3,
        speed: 0.6,
        label: valueLabels[i],
      });

      // Connect to nearest company
      const companyIndex = Math.floor(i / 3) + 1;
      connections.push({
        from: companyIndex,
        to: i + 4,
        width: 1.5,
        phase: i * 0.2,
        speed: 0.015,
      });
    }

    // Outer connections (ring)
    for (let i = 4; i < 4 + valueCount - 1; i++) {
      connections.push({
        from: i,
        to: i + 1,
        width: 1,
        phase: i * 0.1,
        speed: 0.01,
      });
    }
    connections.push({ from: 4 + valueCount - 1, to: 4, width: 1, phase: 0, speed: 0.01 });

    particlesRef.current = particles;
    connectionsRef.current = connections;
  }, []);

  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle, time: number) => {
    const pulse = Math.sin(time * particle.speed + particle.phase) * 0.3 + 0.7;
    const currentSize = particle.size * (0.9 + pulse * 0.3);

    // Multiple glow layers
    for (let i = 3; i > 0; i--) {
      const alpha = (1 - i / 4) * pulse * 0.4;
      const size = currentSize * (1 + i * 0.6);
      
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, size * 2, 0, Math.PI * 2);
      ctx.fillStyle = particle.color + Math.floor(alpha * 255).toString(16).padStart(2, "0");
      ctx.fill();
    }

    // Strong glow
    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, currentSize * 3
    );
    gradient.addColorStop(0, particle.color + "aa");
    gradient.addColorStop(0.5, particle.color + "44");
    gradient.addColorStop(1, "transparent");

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, currentSize * 3, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Outer ring
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, currentSize * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = particle.color;
    ctx.fill();

    // Inner white core
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, currentSize * 0.8, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    // Center dot
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, currentSize * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = particle.color;
    ctx.fill();
  }, []);

  const drawConnection = useCallback((ctx: CanvasRenderingContext2D, connection: Connection, time: number) => {
    const from = particlesRef.current[connection.from];
    const to = particlesRef.current[connection.to];

    if (!from || !to) return;

    const pulse = Math.sin(time * connection.speed + connection.phase) * 0.5 + 0.5;
    const alpha = 0.3 + pulse * 0.5;

    // Outer glow line
    ctx.strokeStyle = from.color + Math.floor(alpha * 255).toString(16).padStart(2, "0");
    ctx.lineWidth = connection.width * 2;
    ctx.shadowColor = from.color;
    ctx.shadowBlur = 15;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Inner bright line
    ctx.strokeStyle = "#ffffff" + Math.floor(alpha * 180).toString(16).padStart(2, "0");
    ctx.lineWidth = connection.width;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    // Animated particle
    const t = ((time * connection.speed * 30 + connection.phase) % 1);
    const particleX = from.x + (to.x - from.x) * t;
    const particleY = from.y + (to.y - from.y) * t;

    const particleGlow = ctx.createRadialGradient(
      particleX, particleY, 0,
      particleX, particleY, 15
    );
    particleGlow.addColorStop(0, from.color + "ff");
    particleGlow.addColorStop(0.5, from.color + "66");
    particleGlow.addColorStop(1, "transparent");

    ctx.beginPath();
    ctx.arc(particleX, particleY, 15, 0, Math.PI * 2);
    ctx.fillStyle = particleGlow;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(particleX, particleY, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }, []);

  const drawLabel = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    if (!particle.label) return;

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 10px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    const labelY = particle.y + particle.size * 3;
    ctx.fillText(particle.label, particle.x, labelY);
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
        createConstellation(canvas.width, canvas.height);
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      timeRef.current += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections first (behind particles)
      connectionsRef.current.forEach(conn => {
        drawConnection(ctx, conn, timeRef.current);
      });

      // Draw particles
      particlesRef.current.forEach(particle => {
        drawParticle(ctx, particle, timeRef.current);
      });

      // Draw labels
      particlesRef.current.forEach(particle => {
        drawLabel(ctx, particle);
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
  }, [createConstellation, drawParticle, drawConnection, drawLabel]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ opacity: 0.8 }}
    />
  );
}
