"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Zap, Code, Building2, Calendar } from "lucide-react";

const featuredHackathon = {
  title: "VLSI Design Contest",
  organizer: "VLSI Society of India",
  achievement: "Top 5 Nationally",
  location: "Pune (5-day event)",
  project: "4-Qubit Flip-Chip Transmon for Fraud Detection",
  description: "Designed and presented a cutting-edge quantum computing solution for fraud detection using 4-qubit flip-chip transmon architecture at the prestigious national VLSI design competition.",
};

const hackathons = [
  { name: "Smart India Hackathon", project: "SAR Image Colorization" },
  { name: "Amaravati Quantum Valley Hackathon", project: "QML Behavioral Authentication", achievement: "Semi-finalist" },
  { name: "Google Agentic AI Challenge", project: "AI Agent Development" },
  { name: "FinTech-a-Thon", project: "Financial Technology Solutions" },
  { name: "Simahastha Hackathon", project: "Community Solutions" },
  { name: "MSME Hackathon", project: "SmartEdge360 Platform" },
  { name: "SDG Hackathon", project: "Sustainable Development Goals" },
  { name: "Nimirundhu Nil", project: "Innovation Challenge" },
];

const symposiums = [
  {
    name: "Pragyan, NIT Trichy",
    events: [
      {
        title: "Innova-Con Talkathon",
        description: "On-spot thinking challenges and leadership discussions with industry experts.",
      },
      {
        title: "24-hour FinTech Hackathon",
        description: "Developed a behavioral authentication system for financial applications.",
      },
    ],
  },
];

export function HackathonsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="hackathons" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider">HACKATHONS & COMPETITIONS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Competitive Excellence
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Participating and excelling in national and international hackathons, 
            pushing innovation boundaries under pressure.
          </p>
        </motion.div>

        {/* Featured Hackathon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative bg-card border-2 border-primary/30 rounded-xl p-6 md:p-8 mb-12 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-6 h-6 text-primary" />
              <span className="px-3 py-1 text-sm font-semibold bg-primary/20 text-primary rounded-full">
                Featured Achievement
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-2">{featuredHackathon.title}</h3>
            <p className="text-primary/80 mb-4">{featuredHackathon.organizer}</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-medium">{featuredHackathon.achievement}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{featuredHackathon.location}</span>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground mb-1">Project</h4>
                <p className="text-primary">{featuredHackathon.project}</p>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">{featuredHackathon.description}</p>
          </div>
        </motion.div>

        {/* Other Hackathons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Hackathon Participations
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hackathons.map((hackathon, index) => (
              <div
                key={hackathon.name}
                className="group p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Code className="w-4 h-4 text-primary" />
                  <h4 className="text-sm font-medium text-foreground">{hackathon.name}</h4>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{hackathon.project}</p>
                {hackathon.achievement && (
                  <span className="inline-block px-2 py-0.5 text-xs bg-primary/10 text-primary rounded">
                    {hackathon.achievement}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Symposiums */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Symposium Participation
          </h3>
          {symposiums.map((symposium) => (
            <div key={symposium.name} className="bg-card border border-border rounded-xl p-6">
              <h4 className="text-lg font-semibold text-foreground mb-4">{symposium.name}</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {symposium.events.map((event) => (
                  <div key={event.title} className="p-4 bg-secondary/50 rounded-lg">
                    <h5 className="text-sm font-medium text-foreground mb-1">{event.title}</h5>
                    <p className="text-xs text-muted-foreground">{event.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
