"use client";

import { motion } from "framer-motion";
import { 
  Code, 
  Shield, 
  Cpu, 
  Database, 
  Layers, 
  GitBranch, 
  Zap, 
  Workflow 
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const skills = [
  {
    icon: <Code className="h-10 w-10 text-blue-500" />,
    title: "Smart Contract Development",
    description: "Expert in Solidity and Rust for building secure, efficient smart contracts on various blockchain platforms.",
  },
  {
    icon: <Shield className="h-10 w-10 text-green-500" />,
    title: "Security Auditing",
    description: "Thorough security analysis and auditing of smart contracts to prevent vulnerabilities and exploits.",
  },
  {
    icon: <Cpu className="h-10 w-10 text-purple-500" />,
    title: "Blockchain Architecture",
    description: "Designing scalable and efficient blockchain architectures for enterprise and DeFi applications.",
  },
  {
    icon: <Database className="h-10 w-10 text-yellow-500" />,
    title: "DeFi Protocols",
    description: "Building decentralized finance protocols including lending platforms, DEXs, and yield farming solutions.",
  },
  {
    icon: <Layers className="h-10 w-10 text-red-500" />,
    title: "Layer 2 Solutions",
    description: "Implementing Layer 2 scaling solutions like Optimistic Rollups and zkRollups for Ethereum.",
  },
  {
    icon: <GitBranch className="h-10 w-10 text-indigo-500" />,
    title: "Web3 Integration",
    description: "Seamless integration of Web3 technologies with frontend applications using ethers.js and web3.js.",
  },
  {
    icon: <Zap className="h-10 w-10 text-orange-500" />,
    title: "Gas Optimization",
    description: "Specialized techniques for optimizing gas usage in smart contracts to reduce transaction costs.",
  },
  {
    icon: <Workflow className="h-10 w-10 text-teal-500" />,
    title: "Cross-Chain Development",
    description: "Building bridges and cross-chain applications to enable interoperability between blockchains.",
  },
];

export function SkillsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Expertise & Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Specialized in blockchain technologies and smart contract development,
            with a focus on security, efficiency, and innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-md transition-all duration-300 hover:border-primary/20">
                <CardHeader>
                  <div className="mb-2">{skill.icon}</div>
                  <CardTitle>{skill.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {skill.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}