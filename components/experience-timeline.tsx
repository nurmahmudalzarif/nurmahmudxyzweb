"use client";

import { motion } from "framer-motion";
import { Briefcase, Award, BookOpen, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    id: 1,
    title: "Lead Smart Contract Developer",
    company: "DeFi Protocol Labs",
    period: "2023 - Present",
    description: "Leading the development of innovative DeFi protocols, focusing on security, gas optimization, and cross-chain functionality.",
    achievements: [
      "Developed and audited smart contracts for a lending protocol with $50M+ TVL",
      "Implemented gas optimization techniques reducing transaction costs by 35%",
      "Led a team of 5 blockchain developers across multiple projects"
    ],
    icon: <Briefcase className="h-6 w-6" />,
  },
  {
    id: 2,
    title: "Blockchain Engineer",
    company: "Web3 Innovations",
    period: "2021 - 2023",
    description: "Designed and implemented smart contracts for NFT marketplaces, DAOs, and DeFi applications on Ethereum and Polygon.",
    achievements: [
      "Built a custom NFT marketplace with royalty distribution system",
      "Created a DAO governance framework used by 3 major projects",
      "Integrated Layer 2 solutions reducing gas fees by over 90%"
    ],
    icon: <Briefcase className="h-6 w-6" />,
  },
  {
    id: 3,
    title: "Smart Contract Auditor",
    company: "Blockchain Security Partners",
    period: "2020 - 2021",
    description: "Conducted comprehensive security audits of smart contracts, identifying vulnerabilities and recommending improvements.",
    achievements: [
      "Audited 30+ smart contracts, identifying critical vulnerabilities",
      "Developed security best practices documentation for client teams",
      "Prevented potential exploits that could have resulted in millions in losses"
    ],
    icon: <Shield className="h-6 w-6" />,
  },
  {
    id: 4,
    title: "Certified Blockchain Developer",
    company: "Blockchain Council",
    period: "2020",
    description: "Advanced certification in blockchain development, smart contract programming, and security best practices.",
    achievements: [],
    icon: <Award className="h-6 w-6" />,
  },
  {
    id: 5,
    title: "Learning in Computer Science",
    company: "Open Source",
    period: "2017 - Present",
    description: "Specialized in distributed systems, cryptography, and blockchain technology.",
    achievements: [
      "Thesis: 'Optimizing Smart Contract Execution in Ethereum Virtual Machine'",
      "Published research on gas optimization techniques"
    ],
    icon: <BookOpen className="h-6 w-6" />,
  },
];

export function ExperienceTimeline() {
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & Education</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey in blockchain development and smart contract engineering.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-border"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                  {exp.icon}
                </div>

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"} pl-12 md:pl-0`}>
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-md transition-all duration-300 hover:border-primary/20">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl">{exp.title}</CardTitle>
                          <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                        <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                          {exp.period}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{exp.description}</p>
                      {exp.achievements.length > 0 && (
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm flex items-start">
                              <span className="mr-2 text-primary">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}