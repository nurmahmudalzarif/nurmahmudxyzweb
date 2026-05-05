"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.scale(dpr, dpr);

    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
    }[] = [];

    const createParticles = () => {
      const particleCount = Math.min(Math.floor(window.innerWidth / 25), 40);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * 1.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          color: `rgba(${Math.floor(Math.random() * 60 + 160)}, ${Math.floor(
            Math.random() * 60 + 160
          )}, 255, ${Math.random() * 0.3 + 0.15})`,
        });
      }
    };

    createParticles();

    let frameCount = 0;
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      frameCount++;
      // Skip every other frame for performance (30fps instead of 60fps)
      if (frameCount % 2 !== 0) return;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x > w) p.x = 0;
        else if (p.x < 0) p.x = w;

        if (p.y > h) p.y = 0;
        else if (p.y < 0) p.y = h;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Only check connections every 3rd particle to reduce calculations
        if (i % 3 === 0) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const distanceSq = dx * dx + dy * dy;

            if (distanceSq < 6400) {
              const distance = Math.sqrt(distanceSq);
              ctx.beginPath();
              ctx.strokeStyle = `rgba(150, 150, 255, ${0.15 - distance / 450})`;
              ctx.lineWidth = 0.5;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }
    };

    animate();

    const handleResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      createParticles();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
      />
      <div className="container mx-auto px-4 z-10 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Building the Future of{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
                Decentralization
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
              Expert Smart Contract Developer specializing in Solidity, Rust, and Web3 technologies.
              Crafting secure, efficient, and innovative blockchain solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/contact">
                  Let&apos;s Connect <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto lg:mx-0 max-w-md"
          >
            <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-xl bg-card/30 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 z-0"></div>
              <div className="relative z-10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xs text-muted-foreground">smart-contract.sol</div>
                </div>
                <pre className="text-xs sm:text-sm overflow-x-auto p-4 rounded bg-muted/50">
                  <code className="language-solidity">
{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract DecentralizedFuture {
    address public owner;
    uint256 public projectCount;
    
    struct Project {
        uint256 id;
        string name;
        string description;
        uint256 fundingGoal;
        uint256 currentFunding;
    }
    
    mapping(uint256 => Project) public projects;
    
    event ProjectCreated(uint256 id, string name);
    event ProjectFunded(uint256 id, uint256 amount);
    
    constructor() {
        owner = msg.sender;
    }
    
    function createProject(
        string memory _name,
        string memory _description,
        uint256 _fundingGoal
    ) external {
        projectCount++;
        projects[projectCount] = Project({
            id: projectCount,
            name: _name,
            description: _description,
            fundingGoal: _fundingGoal,
            currentFunding: 0
        });
        
        emit ProjectCreated(projectCount, _name);
    }
    
    function fundProject(uint256 _id) external payable {
        require(_id > 0 && _id <= projectCount, "Invalid project ID");
        require(msg.value > 0, "Must send ETH to fund");
        
        Project storage project = projects[_id];
        project.currentFunding += msg.value;
        
        emit ProjectFunded(_id, msg.value);
    }
}`}
                  </code>
                </pre>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-30"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-20"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}