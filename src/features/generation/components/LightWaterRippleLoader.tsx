/**
 * Light Theme Water Ripple Loader - AI Test Generation
 * 
 * A premium, light-themed full-page loader featuring:
 * - Canvas-based water ripple animation with light colors
 * - Smooth, calming aesthetic with soft gradients
 * - AI-themed central icon with subtle glow
 * - Rotating workflow status messages
 * - Perfect for modern, minimalist UI design
 * 
 * The water ripple effect uses soft blues and teals to represent
 * the flow of AI processing through your application data.
 */

import React, { useEffect, useRef, useState } from 'react';
import '../styles/light-water-ripple-loader.css';

interface LightWaterRippleLoaderProps {
  isLoading: boolean;
}

/**
 * Canvas-based Water Ripple Animation Handler
 * Renders light, elegant ripples that fade naturally
 */
class LightWaterRippleAnimation {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;
  private ripples: Array<{
    x: number;
    y: number;
    age: number;
    maxAge: number;
    opacity: number;
  }> = [];
  private animationId: number | null = null;
  private isRunning: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
    this.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    this.setupCanvas();
  }

  private setupCanvas() {
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
  }

  /**
   * Create a new light ripple from center point
   * Light colors: soft teals, light blues, translucent whites
   */
  public createRipple() {
    const centerX = this.canvas.offsetWidth / 2;
    const centerY = this.canvas.offsetHeight / 2;

    this.ripples.push({
      x: centerX,
      y: centerY,
      age: 0,
      maxAge: 2000, // Longer duration for subtle effect
      opacity: 0.8,
    });
  }

  /**
   * Draw a single ripple with light gradient colors
   * Uses soft teals and light blues for calming effect
   */
  private drawRipple(ripple: typeof this.ripples[0]) {
    const progress = ripple.age / ripple.maxAge;
    const maxRadius = 280;
    const radius = progress * maxRadius;
    const opacity = ripple.opacity * (1 - progress);

    // Main ripple gradient - soft light blues and teals
    const gradient = this.ctx.createRadialGradient(
      ripple.x,
      ripple.y,
      0,
      ripple.x,
      ripple.y,
      radius
    );

    // Light cyan to light blue gradient with fade
    gradient.addColorStop(0, `rgba(165, 243, 252, ${opacity * 0.3})`);      // Very light cyan
    gradient.addColorStop(0.5, `rgba(126, 234, 255, ${opacity * 0.5})`);    // Light cyan-blue
    gradient.addColorStop(1, `rgba(147, 197, 253, ${opacity * 0})`);         // Light blue fade

    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
    this.ctx.fill();

    // Subtle outer ring - light teal/blue
    const ringGradient = this.ctx.createRadialGradient(
      ripple.x,
      ripple.y,
      radius - 20,
      ripple.x,
      ripple.y,
      radius + 8
    );
    ringGradient.addColorStop(0, `rgba(94, 234, 212, ${opacity * 0.4})`);   // Light teal
    ringGradient.addColorStop(1, `rgba(34, 211, 238, ${opacity * 0})`);     // Light cyan fade

    this.ctx.fillStyle = ringGradient;
    this.ctx.beginPath();
    this.ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
    this.ctx.fill();

    // Subtle line stroke for definition
    this.ctx.strokeStyle = `rgba(126, 234, 255, ${opacity * 0.3})`;
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  /**
   * Render all active ripples and update their state
   */
  private render = () => {
    // Clear canvas with minimal background wash
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    this.ctx.fillRect(0, 0, this.canvas.offsetWidth, this.canvas.offsetHeight);

    // Update and draw ripples
    this.ripples = this.ripples.filter((ripple) => {
      if (ripple.age < ripple.maxAge) {
        this.drawRipple(ripple);
        ripple.age += 16.67; // ~60fps update
        return true;
      }
      return false;
    });

    if (this.isRunning) {
      this.animationId = requestAnimationFrame(this.render);
    }
  };

  public start() {
    this.isRunning = true;
    this.render();

    // Create new ripples at intervals - slower for subtle effect
    setInterval(() => {
      if (this.isRunning) {
        this.createRipple();
      }
    }, 1200); // Longer interval for calm, continuous effect
  }

  public stop() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  public destroy() {
    this.stop();
    this.ripples = [];
  }
}

export const LightWaterRippleLoader: React.FC<LightWaterRippleLoaderProps> = ({
  isLoading,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<LightWaterRippleAnimation | null>(null);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const workflowMessages = [
    'Analyzing application structure',
    'Understanding user flows',
    'Generating test scenarios',
    'Optimizing edge cases',
  ];

  // Initialize canvas animation
  useEffect(() => {
    if (!isLoading || !canvasRef.current) return;

    animationRef.current = new LightWaterRippleAnimation(canvasRef.current);
    animationRef.current.start();

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [isLoading]);

  // Rotate workflow messages every 3 seconds
  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % workflowMessages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isLoading, workflowMessages.length]);

  if (!isLoading) return null;

  return (
    <div className="light-ripple-overlay">
      {/* Canvas for ripple animation */}
      <canvas ref={canvasRef} className="light-ripple-canvas" />

      {/* Content overlay - centered */}
      <div className="light-ripple-content">
        {/* Central AI Icon with subtle glow */}
        <div className="light-ripple-ai-icon">
          <div className="light-ai-glow"></div>
          <div className="light-ai-center">🧠</div>
        </div>

        {/* Primary text */}
        <h2 className="light-ripple-title">AI is generating test cases...</h2>

        {/* Animated workflow steps */}
        <div className="light-workflow-container">
          <div className="light-workflow-steps">
            {workflowMessages.map((message, index) => (
              <div
                key={index}
                className={`light-workflow-step ${
                  index === currentMessageIndex ? 'active' : ''
                }`}
              >
                <span className="light-step-dot"></span>
                <span className="light-step-text">{message}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rotating status message */}
        <p className="light-ripple-status">
          <span className="light-status-text">
            {workflowMessages[currentMessageIndex]}
          </span>
        </p>

        {/* Subtle progress indicator */}
        <div className="light-ripple-progress">
          <div className="light-progress-bar"></div>
        </div>
      </div>
    </div>
  );
};
