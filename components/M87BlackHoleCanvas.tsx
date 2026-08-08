'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  angle: number;
  distance: number;
  speed: number;
  size: number;
  colorDark: string;
  colorLight: string;
  opacity: number;
}

export default function M87BlackHoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let backgroundStars: { x: number; y: number; size: number; alpha: number; speed: number }[] = [];

    const resize = () => {
      const container = containerRef.current;
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;

      // Reset coordinates for mouse target
      mouseRef.current.tx = width / 2;
      mouseRef.current.ty = height / 2;
      mouseRef.current.x = width / 2;
      mouseRef.current.y = height / 2;

      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = 300;
      
      // Accretion disk particles
      for (let i = 0; i < count; i++) {
        // Closer particles have tighter orbits, further have wider orbits
        const minRadius = Math.min(width, height) * 0.08;
        const maxRadius = Math.min(width, height) * 0.35;
        
        // Distribution biased toward the core
        const distance = minRadius + Math.pow(Math.random(), 1.8) * (maxRadius - minRadius);
        const angle = Math.random() * Math.PI * 2;
        
        // Keplerian orbital speed: v = sqrt(G * M / r)
        const speed = (0.015 + Math.random() * 0.01) * Math.sqrt(minRadius / distance);
        const size = 0.8 + Math.random() * 1.5;

        // Color profiles based on radius ratio
        const ratio = (distance - minRadius) / (maxRadius - minRadius);
        
        // Dark Mode: Purple / Cyan
        let colorDark = '#e9d5ff'; // Inner bright lavender-white
        if (ratio > 0.15 && ratio <= 0.6) {
          colorDark = '#a855f7'; // Cosmic purple
        } else if (ratio > 0.6) {
          colorDark = '#00f0ff'; // Electric cyan outer edge
        }

        // Light Mode: Lavender / Cyber Blue
        let colorLight = '#818cf8'; // Inner vibrant lavender
        if (ratio > 0.15 && ratio <= 0.6) {
          colorLight = '#6366f1'; // Indigo violet
        } else if (ratio > 0.6) {
          colorLight = '#0284c7'; // Cyan blue outer edge
        }

        particles.push({
          x: 0,
          y: 0,
          angle,
          distance,
          speed,
          size,
          colorDark,
          colorLight,
          opacity: 0.35 + Math.random() * 0.65,
        });
      }

      // Stars in deep background
      backgroundStars = [];
      for (let i = 0; i < 150; i++) {
        backgroundStars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 0.5 + Math.random() * 1.2,
          alpha: 0.1 + Math.random() * 0.6,
          speed: 0.05 + Math.random() * 0.1,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.tx = e.clientX - rect.left;
      mouseRef.current.ty = e.clientY - rect.top;
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      mouseRef.current.tx = width / 2;
      mouseRef.current.ty = height / 2;
      setIsHovered(false);
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Initial trigger
    resize();

    // Render Loop
    let time = 0;
    const render = () => {
      time += 0.005;
      const isDark = themeRef.current === 'dark';
      
      // Interpolate mouse coordinates for lazy inertia
      const mouse = mouseRef.current;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      // Fill with motion trail opacity based on theme
      ctx.fillStyle = isDark ? 'rgba(2, 2, 8, 0.14)' : 'rgba(248, 250, 252, 0.14)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const coreRadius = Math.min(width, height) * 0.075;

      // 1. Draw Static Deep Background Stars / Particles
      backgroundStars.forEach((star) => {
        let sx = star.x;
        let sy = star.y;
        
        const dx = sx - centerX;
        const dy = sy - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < coreRadius * 4 && dist > 10) {
          const force = (coreRadius * 1.8) / dist;
          sx += dx * force * 0.25;
          sy += dy * force * 0.25;
        }

        ctx.fillStyle = isDark 
          ? `rgba(248, 250, 252, ${star.alpha})`
          : `rgba(99, 102, 241, ${star.alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;
        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }
      });

      // 2. Draw Relativistic Energy Jets
      const jetWidth = coreRadius * 0.85;
      const jetGlow = ctx.createLinearGradient(centerX - jetWidth, centerY, centerX + jetWidth, centerY);
      
      if (isDark) {
        jetGlow.addColorStop(0, 'rgba(0, 240, 255, 0)');
        jetGlow.addColorStop(0.5, 'rgba(0, 240, 255, 0.08)');
        jetGlow.addColorStop(1, 'rgba(0, 240, 255, 0)');
      } else {
        jetGlow.addColorStop(0, 'rgba(99, 102, 241, 0)');
        jetGlow.addColorStop(0.5, 'rgba(99, 102, 241, 0.06)');
        jetGlow.addColorStop(1, 'rgba(99, 102, 241, 0)');
      }

      ctx.fillStyle = jetGlow;
      // Top Jet
      ctx.beginPath();
      ctx.moveTo(centerX - jetWidth, centerY);
      ctx.lineTo(centerX, 0);
      ctx.lineTo(centerX + jetWidth, centerY);
      ctx.fill();
      // Bottom Jet
      ctx.beginPath();
      ctx.moveTo(centerX - jetWidth, centerY);
      ctx.lineTo(centerX, height);
      ctx.lineTo(centerX + jetWidth, centerY);
      ctx.fill();

      // 3. Draw Accretion Disk Dust & Gases
      const inclination = 0.28;

      particles.forEach((p) => {
        p.angle += p.speed;

        let rx = Math.cos(p.angle) * p.distance;
        let ry = Math.sin(p.angle) * p.distance * inclination;

        const cosTilt = Math.cos(0.25);
        const sinTilt = Math.sin(0.25);
        
        let tx = rx * cosTilt - ry * sinTilt;
        let ty = rx * sinTilt + ry * cosTilt;

        const mx = mouse.x - centerX;
        const my = mouse.y - centerY;
        const mouseDist = Math.sqrt(mx * mx + my * my);

        if (mouseDist > 10) {
          const influence = Math.max(0, 1 - p.distance / (Math.min(width, height) * 0.5));
          tx += (mx * influence) * 0.15;
          ty += (my * influence) * 0.15;
        }

        const px = centerX + tx;
        const py = centerY + ty;

        ctx.fillStyle = isDark ? p.colorDark : p.colorLight;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // 4. Draw Gravitational Lensing Halo
      const lensGradient = ctx.createRadialGradient(
        centerX, centerY, coreRadius * 0.8,
        centerX, centerY, coreRadius * 2.2
      );

      if (isDark) {
        lensGradient.addColorStop(0, 'rgba(168, 85, 247, 0)');
        lensGradient.addColorStop(0.2, 'rgba(168, 85, 247, 0.9)');
        lensGradient.addColorStop(0.5, 'rgba(0, 240, 255, 0.3)');
        lensGradient.addColorStop(1, 'rgba(168, 85, 247, 0)');
      } else {
        lensGradient.addColorStop(0, 'rgba(99, 102, 241, 0)');
        lensGradient.addColorStop(0.2, 'rgba(99, 102, 241, 0.7)');
        lensGradient.addColorStop(0.5, 'rgba(2, 132, 199, 0.3)');
        lensGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
      }

      ctx.fillStyle = lensGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Additional bright inner accretion edge
      const innerEdgeGlow = ctx.createRadialGradient(
        centerX, centerY, coreRadius * 0.95,
        centerX, centerY, coreRadius * 1.15
      );

      if (isDark) {
        innerEdgeGlow.addColorStop(0, 'rgba(2, 2, 8, 1)');
        innerEdgeGlow.addColorStop(0.2, 'rgba(255, 255, 255, 0.95)');
        innerEdgeGlow.addColorStop(0.5, 'rgba(168, 85, 247, 0.8)');
        innerEdgeGlow.addColorStop(1, 'rgba(168, 85, 247, 0)');
      } else {
        innerEdgeGlow.addColorStop(0, 'rgba(248, 250, 252, 1)');
        innerEdgeGlow.addColorStop(0.2, 'rgba(99, 102, 241, 0.95)');
        innerEdgeGlow.addColorStop(0.5, 'rgba(2, 132, 199, 0.6)');
        innerEdgeGlow.addColorStop(1, 'rgba(99, 102, 241, 0)');
      }

      ctx.fillStyle = innerEdgeGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // 5. Draw the Event Horizon
      ctx.fillStyle = isDark ? '#020208' : '#0f172a';
      ctx.shadowColor = isDark ? '#a855f7' : '#6366f1';
      ctx.shadowBlur = 40;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.shadowBlur = 0;

      // Draw subtle orbital rings
      ctx.strokeStyle = isDark ? 'rgba(168, 85, 247, 0.05)' : 'rgba(99, 102, 241, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, coreRadius * 2.8, coreRadius * 2.8 * inclination, 0.25, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(centerX, centerY, coreRadius * 3.6, coreRadius * 3.6 * inclination, 0.25, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-auto overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full cursor-crosshair" />
      
      {/* Background radial overlay to blend with section background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,var(--bg-space-black)_85%)] pointer-events-none transition-colors duration-700" />
    </div>
  );
}

