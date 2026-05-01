"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Atom, Brain, Shield, Rocket } from "lucide-react";

const interests = [
  {
    icon: Atom,
    title: "Quantum Computing",
    description: "Exploring Quantum Machine Learning and Quantum Cryptography for next-generation security solutions.",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Developing ML models for fraud detection, behavioral analysis, and real-world applications.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Building secure authentication systems and exploring advanced cryptographic protocols.",
  },
  {
    icon: Rocket,
    title: "Space Technology",
    description: "Contributing to CubeSat projects with hands-on experience in satellite tracking and telemetry.",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider">ABOUT ME</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
            Exploring the Frontiers of Technology
          </h2>
          <div className="max-w-3xl">
            <p className="text-muted-foreground leading-relaxed mb-4">
              I am a third-year Computer Science Engineering student with a deep passion for 
              emerging technologies. My journey spans across multiple domains including 
              <span className="text-primary"> Quantum Machine Learning</span>, 
              <span className="text-primary"> Quantum Cryptography</span>, and 
              <span className="text-primary"> AI-driven security systems</span>.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I believe in continuous learning and applying theoretical knowledge to solve 
              real-world problems. From building behavioral biometric authentication systems 
              to contributing to CubeSat missions, I thrive on challenges that push the 
              boundaries of what&apos;s possible.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My goal is to bridge the gap between cutting-edge research and practical 
              applications, creating solutions that are both innovative and impactful.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <interest.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{interest.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{interest.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
