"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Key, Satellite, Image, Brain, ExternalLink, ChevronRight } from "lucide-react";

const projects = [
  {
    icon: Shield,
    title: "QML-Based Behavioral Biometric Authentication",
    category: "Quantum Machine Learning • Security",
    problem: "Current authentication systems only provide pre-login security and fail to detect bots post-login. CAPTCHA and similar verification tasks disrupt user experience.",
    solution: "Developed a continuous behavioral analysis system that runs in the background without disturbing users.",
    features: [
      "Pre-login and post-login protection",
      "Seamless user experience with no interruptions for humans",
      "Immediate access denial for detected bots",
      "Quantum Machine Learning for enhanced fraud detection",
    ],
    impact: "70% effectiveness in authentication system performance",
  },
  {
    icon: Key,
    title: "BB84 Quantum Key Distribution Simulator",
    category: "Quantum Cryptography • Python",
    problem: "Understanding and demonstrating the vulnerabilities in quantum key distribution protocols.",
    solution: "Built a comprehensive Python simulator modeling real-world QKD scenarios.",
    features: [
      "Channel attenuation modeling",
      "Detector inefficiency and dark count simulation",
      "Multiple attack simulations: Coherent, Translucent, Intercept-Resend",
      "User-defined parameters for distance, noise, and attack type",
      "8 visualization graphs for analysis",
    ],
    outputs: ["Quantum Bit Error Rate (QBER)", "Secret Key Rate (SKR)", "Channel safety decision (abort/continue)"],
  },
  {
    icon: Image,
    title: "SAR Image Colorization Platform",
    category: "Smart India Hackathon • Deep Learning",
    problem: "Grayscale satellite imagery limits usability for scientists and researchers.",
    solution: "Developed a web platform that converts grayscale satellite images to color using deep learning.",
    features: [
      "Automated grayscale to color conversion",
      "Web platform for scientists and students",
      "Save and export processed data",
      "Focus on real-world satellite data usability",
    ],
    impact: "Enhanced satellite data accessibility for research community",
  },
  {
    icon: Satellite,
    title: "Satellite Navigation Tracking System",
    category: "CubeSat • Hardware",
    problem: "Need for affordable satellite position tracking in CubeSat projects.",
    solution: "Designed a low-cost satellite tracking system using embedded hardware.",
    features: [
      "Raspberry Pi integration",
      "Neo-6M GPS module implementation",
      "Real-time position tracking",
      "Used in CubeSat prototype launches",
    ],
    impact: "30% improvement in CubeSat telemetry data collection",
  },
  {
    icon: Brain,
    title: "AI Fraud Detection for Microfinance",
    category: "Final Year Project • Machine Learning",
    problem: "Fraudulent loan applications in rural and urban microfinance systems.",
    solution: "Building an AI model that analyzes behavioral and financial data to detect fraud.",
    features: [
      "Behavioral data analysis",
      "Financial pattern recognition",
      "Fake claims and documents detection",
      "Designed for rural and urban microfinance systems",
    ],
    status: "In Progress",
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6 bg-card/50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider">PROJECTS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Featured Work
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A collection of projects showcasing my expertise in quantum computing, 
            AI, and systems engineering.
          </p>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group bg-card border border-border rounded-xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <project.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                    {project.status && (
                      <span className="inline-flex w-fit px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {project.status}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-primary/80 mb-4">{project.category}</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-1">Problem</h4>
                      <p className="text-sm text-muted-foreground">{project.problem}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-1">Solution</h4>
                      <p className="text-sm text-muted-foreground">{project.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">Key Features</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {project.outputs && (
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2">Outputs</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.outputs.map((output, i) => (
                            <span key={i} className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full">
                              {output}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {project.impact && (
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-lg">
                          <ExternalLink className="w-4 h-4" />
                          Impact: {project.impact}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
