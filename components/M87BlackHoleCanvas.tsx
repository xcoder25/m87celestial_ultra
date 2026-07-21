'use client';

import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  angle: number;
  distance: number;
  speed: number;
  size: number;
  color: string;
  opacity: number;
}

export default function M87BlackHoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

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

        // Orange accretion disk gradient colors
        // Core is bright white-orange, middle is vibrant orange, outer is deep space red-brown
        const ratio = (distance - minRadius) / (maxRadius - minRadius);
        let color = '#FFBF69'; // Brilliant white-orange
        if (ratio > 0.15 && ratio <= 0.6) {
          color = '#FF7A1A'; // Vibrant Orange
        } else if (ratio > 0.6) {
          color = '#9E2A2B'; // Deep Reddish Brown
        }

        particles.push({
          x: 0,
          y: 0,
          angle,
          distance,
          speed,
          size,
          color,
          opacity: 0.3 + Math.random() * 0.7,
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
      
      // Interpolate mouse coordinates for lazy inertia
      const mouse = mouseRef.current;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      // Dark Space Fill with slight motion trails (captures gas flow and accretion blur!)
      ctx.fillStyle = 'rgba(5, 5, 5, 0.12)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const coreRadius = Math.min(width, height) * 0.075;

      // 1. Draw Static Deep Background Stars
      backgroundStars.forEach((star) => {
        // Gravitational Lensing simulation on background stars:
        // Stars are warped slightly when they pass close to the center
        let sx = star.x;
        let sy = star.y;
        
        const dx = sx - centerX;
        const dy = sy - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Warp calculation
        if (dist < coreRadius * 4 && dist > 10) {
          const force = (coreRadius * 1.8) / dist;
          sx += dx * force * 0.25;
          sy += dy * force * 0.25;
        }

        ctx.fillStyle = `rgba(247, 247, 247, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Slow parallax drift
        star.y += star.speed;
        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }
      });

      // 2. Draw Relativistic Energy Jets (SpaceX / Tesla style cosmic vertical plasma rays)
      const jetWidth = coreRadius * 0.85;
      const jetGlow = ctx.createLinearGradient(centerX - jetWidth, centerY, centerX + jetWidth, centerY);
      jetGlow.addColorStop(0, 'rgba(0, 184, 255, 0)');
      jetGlow.addColorStop(0.5, 'rgba(0, 184, 255, 0.06)');
      jetGlow.addColorStop(1, 'rgba(0, 184, 255, 0)');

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

      // 3. Draw Accretion Disk Dust & Gases (Glowing Particles)
      // We project the particles onto an elliptical disk (inclined coordinate space)
      const inclination = 0.28; // Tilted angle of the black hole ring

      particles.forEach((p) => {
        p.angle += p.speed;

        // Dynamic coordinate calculations
        let rx = Math.cos(p.angle) * p.distance;
        let ry = Math.sin(p.angle) * p.distance * inclination;

        // Orbit rotation around center (slight tilt)
        const cosTilt = Math.cos(0.25);
        const sinTilt = Math.sin(0.25);
        
        let tx = rx * cosTilt - ry * sinTilt;
        let ty = rx * sinTilt + ry * cosTilt;

        // Apply Mouse Gravitational pull (warp coordinates slightly towards mouse)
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

        // Particle Glow & Draw
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        // Dynamic stretching based on speed to simulate motion blur
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // 4. Draw Gravitational Lensing Halo (Orange Glowing Ring)
      // Accretion light is pulled and bent around the event horizon
      const lensGradient = ctx.createRadialGradient(
        centerX, centerY, coreRadius * 0.8,
        centerX, centerY, coreRadius * 2.2
      );
      lensGradient.addColorStop(0, 'rgba(255, 122, 26, 0)');
      lensGradient.addColorStop(0.2, 'rgba(255, 122, 26, 0.95)');
      lensGradient.addColorStop(0.5, 'rgba(255, 122, 26, 0.4)');
      lensGradient.addColorStop(1, 'rgba(255, 122, 26, 0)');

      ctx.fillStyle = lensGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Additional bright white inner accretion edge
      const innerEdgeGlow = ctx.createRadialGradient(
        centerX, centerY, coreRadius * 0.95,
        centerX, centerY, coreRadius * 1.15
      );
      innerEdgeGlow.addColorStop(0, 'rgba(5, 5, 5, 1)');
      innerEdgeGlow.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
      innerEdgeGlow.addColorStop(0.5, 'rgba(255, 122, 26, 0.7)');
      innerEdgeGlow.addColorStop(1, 'rgba(255, 122, 26, 0)');

      ctx.fillStyle = innerEdgeGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // 5. Draw the Event Horizon (Solid Deep Black Singularity)
      ctx.fillStyle = '#050505';
      ctx.shadowColor = '#FF7A1A';
      ctx.shadowBlur = 40;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
      ctx.fill();
      
      // Reset shadow for next drawings
      ctx.shadowBlur = 0;

      // Draw subtle orbital rings representing space coordinates warping
      ctx.strokeStyle = 'rgba(255, 122, 26, 0.03)';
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
      
      {/* Background radial overlay to darken outer areas */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050505_80%)] pointer-events-none" />
    </div>
  );
}
