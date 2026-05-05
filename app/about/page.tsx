"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SkillsSection } from "@/components/skills-section";
import { ContactCTA } from "@/components/contact-cta";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  const [currentImage, setCurrentImage] = useState(0);
  const images = ["/image.jpg", "/image2.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
              <p className="text-xl text-muted-foreground mb-6">
                I&apos;m Nur Mahmud Al Zarif, a passionate Smart Contract Developer with expertise in blockchain technologies and decentralized applications.
              </p>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  With over 5 years of experience in the blockchain space, I&apos;ve dedicated my career to building secure, efficient, and innovative smart contracts that power the future of decentralized finance and Web3 applications.
                </p>
                <p>
                  My journey in blockchain development began during the early days of Ethereum, where I was fascinated by the potential of programmable money and trustless systems. Since then, I&apos;ve worked on numerous projects across DeFi, NFTs, DAOs, and cross-chain infrastructure.
                </p>
                <p>
                  I specialize in Solidity and Rust development, with a strong focus on security best practices, gas optimization, and creating user-friendly blockchain experiences. My goal is to bridge the gap between complex blockchain technology and real-world applications that solve genuine problems.
                </p>
                <p>
                  When I&apos;m not coding smart contracts, I enjoy contributing to open-source projects, writing technical articles about blockchain development, and mentoring aspiring Web3 developers.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto lg:mx-0 max-w-md hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 z-0"></div>
                <div className="relative aspect-[3/4] w-full group">
                  <AnimatePresence>
                    <motion.div
                      key={currentImage}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={images[currentImage]}
                        alt="Nur Mahmud Al Zarif"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-30"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-20"></div>
            </motion.div>
          </div>
        </div>
        <div className="lg:hidden fixed inset-0 z-[-1]">
          <AnimatePresence>
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="w-full h-full"
            >
              <Image
                src={images[currentImage]}
                alt="Nur Mahmud Al Zarif"
                fill
                className="object-cover opacity-20"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      
      <ExperienceTimeline />
      <SkillsSection />
      <ContactCTA />
      <Footer />
    </main>
  );
}