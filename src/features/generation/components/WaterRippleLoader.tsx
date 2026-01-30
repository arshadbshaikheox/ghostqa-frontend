/**
 * Water Ripple Loader - AI Test Generation
 * 
 * An immersive full-page loader with:
 * - Canvas-based water ripple animation
 * - AI-themed central icon with glow effect
 * - Rotating workflow status messages
 * - Modern gradient styling
 * 
 * The water ripple effect simulates drops falling into water,
 * expanding outward to represent AI processing and data propagation.
 */

import React, { useEffect, useRef, useState } from 'react';
import '../styles/water-ripple-loader.css';

interface WaterRippleLoaderProps {
  isLoading: boolean;
}

/**
 * Water Ripple Canvas Handler
 * Creates authentic ripple effects using canvas
 */
class WaterRippleAnimation {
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
   * Create a new ripple at the center
   * Ripples expand outward with a fade effect
   */
  public createRipple() {
    const centerX = this.canvas.offsetWidth / 2;
    const centerY = this.canvas.offsetHeight / 2;

    this.ripples.push({
      x: centerX,
      y: centerY,
      age: 0,
      maxAge: 1500, // milliseconds
      opacity: 1,
    });
  }

  /**
   * Draw a single ripple as a circular gradient
   */
  private drawRipple(ripple: typeof this.ripples[0]) {
    const progress = ripple.age / ripple.maxAge;
    const maxRadius = 250;
    const radius = progress * maxRadius;
    const opacity = ripple.opacity * (1 - progress);

    // Create radial gradient for ripple
    const gradient = this.ctx.createRadialGradient(
      ripple.x,
      ripple.y,
      0,
      ripple.x,
      ripple.y,
      radius
    );

    // Gradient from cyan to purple with fade
    gradient.addColorStop(0, `rgba(6, 182, 212, ${opacity * 0.6})`);
    gradient.addColorStop(0.5, `rgba(59, 130, 246, ${opacity * 0.4})`);
    gradient.addColorStop(1, `rgba(168, 85, 247, ${opacity * 0})`);

    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
    this.ctx.fill();

    // Add bright outer ring
    const ringGradient = this.ctx.createRadialGradient(
      ripple.x,
      ripple.y,
      radius - 15,
      ripple.x,
      ripple.y,
      radius + 5
    );
    ringGradient.addColorStop(0, `rgba(34, 211, 238, ${opacity * 0.8})`);
    ringGradient.addColorStop(1, `rgba(6, 182, 212, ${opacity * 0})`);

    this.ctx.fillStyle = ringGradient;
    this.ctx.beginPath();
    this.ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /**
   * Render all active ripples and update their state
   */
  private render = () => {
    // Clear canvas with semi-transparent background for trail effect
    this.ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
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

    // Create new ripples at intervals
    setInterval(() => {
      if (this.isRunning) {
        this.createRipple();
      }
    }, 800);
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

export const WaterRippleLoader: React.FC<WaterRippleLoaderProps> = ({
  isLoading,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<WaterRippleAnimation | null>(null);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const messages = [
    'Analyzing Application',
    'Understanding User Flows',
    'Generating Test Scenarios',
    'Finalizing Test Cases',
  ];

  // Initialize canvas animation
  useEffect(() => {
    if (!isLoading || !canvasRef.current) return;

    animationRef.current = new WaterRippleAnimation(canvasRef.current);
    animationRef.current.start();

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [isLoading]);

  // Rotate messages every 2.5 seconds
  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isLoading, messages.length]);

  if (!isLoading) return null;

  return (
    <div className="water-ripple-overlay">
      {/* Canvas for ripple animation */}
      <canvas ref={canvasRef} className="water-ripple-canvas" />

      {/* Content overlay */}
      <div className="water-ripple-content">
        {/* Central AI Icon with glow */}
        <div className="ripple-ai-icon">
          <div className="ai-glow"></div>
          <div className="ai-center">⚡</div>
        </div>

        {/* Primary text */}
        <h2 className="ripple-loader-title">AI Test Generation</h2>

        {/* Rotating workflow text */}
        <div className="ripple-status-container">
          <p className="ripple-status-message">
            <span className="ripple-status-text">{messages[currentMessageIndex]}</span>
          </p>
        </div>

        {/* Animated dots */}
        <div className="ripple-loader-dots">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>

        {/* Secondary text */}
        <p className="ripple-loader-subtitle">
          Powered by advanced AI analysis
        </p>
      </div>
    </div>
  );
};
