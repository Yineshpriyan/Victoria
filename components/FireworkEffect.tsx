
import React, { useEffect, useRef } from 'react';

interface FireworkEffectProps {
  isLightMode?: boolean;
}

const FireworkEffect: React.FC<FireworkEffectProps> = ({ isLightMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      gravity: number;
      friction: number;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.color = color;
        this.gravity = 0.05;
        this.friction = 0.96;
      }

      update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.015; // Slightly faster decay for cleaner look on white
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2); // Slightly larger particles
        ctx.fill();
        ctx.restore();
      }
    }

    // More saturated colors for light background
    const lightModeColors = ['#ff007f', '#d4af37', '#9c27b0', '#673ab7', '#e91e63'];
    const darkModeColors = ['#ff69b4', '#ffd700', '#da70d6', '#ba55d3', '#ffffff'];
    const colors = isLightMode ? lightModeColors : darkModeColors;

    const createFirework = (x: number, y: number) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const particleCount = isLightMode ? 30 : 40; // Fewer particles for light mode to avoid clutter
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y, color));
      }
    };

    const loop = () => {
      // Clear with semi-transparent background color (white for light mode)
      ctx.fillStyle = isLightMode ? 'rgba(250, 250, 250, 0.2)' : 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(p => p.alpha > 0);
      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });

      if (Math.random() < 0.04) {
        createFirework(
          Math.random() * canvas.width,
          Math.random() * canvas.height * 0.7
        );
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLightMode]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};

export default FireworkEffect;
