"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Lightbulb, Award, BookOpen } from "lucide-react";

const publications = [
  {
    type: "Conference Paper",
    icon: FileText,
    title: "Architecting for Scale: Load Balancing vs Microservices in Web Applications",
    venue: "ICEAT 2025",
    contribution: "50% Contribution",
    domain: "Cloud Computing",
    status: "Published",
  },
  {
    type: "Patent",
    icon: Lightbulb,
    title: "SmartEdge360",
    description: "Offline Edge-AI platform with local digital twins and voice compliance designed for MSMEs, particularly in rural areas.",
    status: "Filed",
  },
  {
    type: "Hackathon Research",
    icon: Award,
    title: "QML for Fraud Detection: Behavioural Biometric Authentication",
    venue: "Amaravati Quantum Valley Hackathon",
    achievement: "Semi-finalist",
    focus: "Behavioral fraud detection using Quantum Machine Learning",
  },
];

const researchAreas = [
  {
    title: "Double Quantum Dot Systems",
    description: "Studying double quantum dot systems with fermionic reservoirs, including ML classification for Markovian vs Non-Markovian dynamics and temperature impact analysis.",
  },
  {
    title: "Variational Quantum Circuits",
    description: "Research on VQC architectures and Hamiltonian evolution for quantum computing applications.",
  },
];

export function ResearchSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider">RESEARCH & PUBLICATIONS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Academic Contributions
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Contributing to the advancement of knowledge in quantum computing, cloud architecture, 
            and AI-driven security systems.
          </p>
        </motion.div>

        {/* Publications */}
        <div className="grid gap-6 mb-12">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <pub.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 text-xs font-medium bg-secondary text-secondary-foreground rounded">
                      {pub.type}
                    </span>
                    {pub.status && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded">
                        {pub.status}
                      </span>
                    )}
                    {pub.achievement && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded">
                        {pub.achievement}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-2">{pub.title}</h3>
                  
                  {pub.venue && (
                    <p className="text-sm text-primary/80 mb-2">{pub.venue}</p>
                  )}
                  
                  {pub.description && (
                    <p className="text-sm text-muted-foreground mb-2">{pub.description}</p>
                  )}
                  
                  {pub.focus && (
                    <p className="text-sm text-muted-foreground mb-2">Focus: {pub.focus}</p>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mt-3">
                    {pub.contribution && (
                      <span className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full">
                        {pub.contribution}
                      </span>
                    )}
                    {pub.domain && (
                      <span className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full">
                        {pub.domain}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research Areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Ongoing Research Areas
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {researchAreas.map((area, index) => (
              <div
                key={area.title}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
              >
                <h4 className="text-lg font-medium text-foreground mb-2">{area.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
