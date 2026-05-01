"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Code, 
  Globe, 
  Database, 
  Wrench, 
  BookOpen, 
  Award,
  GraduationCap,
  Star,
  Medal
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["C", "C++", "Python", "Java (Basics)", "Rust", "JavaScript"],
  },
  {
    title: "Web Technologies",
    icon: Globe,
    skills: ["HTML", "CSS", "Figma"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["SQL", "MySQL"],
  },
  {
    title: "Tools & Frameworks",
    icon: Wrench,
    skills: ["Qiskit", "MATLAB", "Power BI"],
  },
  {
    title: "Core Concepts",
    icon: BookOpen,
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "FinTech"],
  },
];

const certifications = [
  { name: "Ethical Hacking", provider: "NPTEL", achievement: "Elite + Silver" },
  { name: "Machine Learning", provider: "NPTEL", achievement: "Elite" },
  { name: "Quantum Computing", provider: "C-DAC" },
  { name: "Quantum Computing", provider: "IIT Roorkee" },
  { name: "AI Fundamentals", provider: "IBM" },
  { name: "Cybersecurity Essentials", provider: "Cisco" },
  { name: "CCNA", provider: "Cisco" },
  { name: "ML Master Certification", provider: "RapidMiner" },
  { name: "ML Professional", provider: "RapidMiner" },
  { name: "Automation", provider: "UiPath" },
  { name: "Foundation Courses (4)", provider: "Wadhwani Foundation" },
  { name: "MongoDB Certification", provider: "MongoDB" },
  { name: "Rust Programming", provider: "Rust Foundation" },
];

const achievements = [
  { icon: Medal, title: "Rajya Puraskar", description: "Scouts Award for exceptional service" },
  { icon: Star, title: "VLSID Finalist", description: "Top 5 nationally in VLSI Design Contest" },
  { icon: Award, title: "Quantum Hackathon Finalist", description: "Amaravati Quantum Valley" },
  { icon: GraduationCap, title: "Hindi Certification", description: "Completed 7 levels of Hindi proficiency" },
];

const workshops = [
  {
    title: "Space Technology Workshop",
    location: "IIT Madras",
    description: "Advanced concepts in space technology and satellite systems",
  },
  {
    title: "Quantum Lab Visit",
    location: "C-DAC, Pune",
    topics: ["Photonic Quantum Computing", "Quantum Key Distribution"],
    description: "Hands-on exposure to cutting-edge quantum technologies and interaction with experts",
  },
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 bg-card/50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider">SKILLS & CERTIFICATIONS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A comprehensive skill set built through academic excellence, certifications, 
            and hands-on project experience.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-medium text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Professional Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={`${cert.name}-${cert.provider}`}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-300"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.provider}</p>
                </div>
                {cert.achievement && (
                  <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                    {cert.achievement}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" />
            Key Achievements
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.title}
                className="p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <achievement.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-sm font-medium text-foreground mb-1">{achievement.title}</h4>
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Workshops */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            Workshops & Exposure
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {workshops.map((workshop, index) => (
              <div
                key={workshop.title}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-base font-medium text-foreground">{workshop.title}</h4>
                  <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">
                    {workshop.location}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{workshop.description}</p>
                {workshop.topics && (
                  <div className="flex flex-wrap gap-2">
                    {workshop.topics.map((topic) => (
                      <span key={topic} className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
