"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Radio, Network, Users, Target } from "lucide-react";

const experiences = [
  {
    company: "ULOG3 CubeSat Startup",
    role: "Team Lead - Satellite Tracking System",
    period: "Current",
    icon: Rocket,
    responsibilities: [
      {
        title: "Ground Station Operations",
        icon: Radio,
        items: [
          "Telemetry data collection and real-time analysis",
          "Data sharing and coordination across teams",
          "Real-time data processing systems",
        ],
      },
      {
        title: "Network Infrastructure",
        icon: Network,
        items: [
          "LAN setup and networking solutions",
          "Communication protocols implementation",
        ],
      },
      {
        title: "Team Leadership",
        icon: Users,
        items: [
          "Leading satellite tracking system development",
          "Task planning and team coordination",
          "Satellite launch operations via air balloon",
        ],
      },
    ],
    achievement: "30% improvement in CubeSat telemetry data collection",
  },
];

const leadershipActivities = [
  {
    icon: Target,
    title: "Hackathon Team Lead",
    description: "Led multiple hackathon teams, motivating members during tight deadlines and organizing workflows for effective collaboration.",
  },
  {
    icon: Users,
    title: "Junior Internship Mentor",
    description: "Conducted internships and mentoring sessions for junior students, guiding them through practical projects.",
  },
  {
    icon: Users,
    title: "Workshop Facilitator",
    description: "Organized and conducted technical workshops for school students, introducing them to programming and technology.",
  },
  {
    icon: Rocket,
    title: "Symposium Organizer - Hackerz",
    description: "Event coordination, certificate handling, and technical guidance for the college symposium.",
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6 bg-card/50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider">EXPERIENCE</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Professional Journey
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Hands-on experience in space technology, team leadership, and community building.
          </p>
        </motion.div>

        {/* Main Experience */}
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card border border-border rounded-xl p-6 md:p-8 mb-12"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                  <exp.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{exp.company}</h3>
                  <p className="text-primary/80">{exp.role}</p>
                </div>
              </div>
              <span className="inline-flex w-fit px-4 py-2 text-sm font-medium bg-primary/10 text-primary rounded-full">
                {exp.period}
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {exp.responsibilities.map((resp, i) => (
                <div key={resp.title} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <resp.icon className="w-5 h-5 text-primary" />
                    <h4 className="font-medium text-foreground">{resp.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {resp.items.map((item, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border">
              <span className="text-sm text-primary font-medium">Key Achievement: {exp.achievement}</span>
            </div>
          </motion.div>
        ))}

        {/* Leadership Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold text-foreground mb-6">Leadership & Community</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {leadershipActivities.map((activity, index) => (
              <div
                key={activity.title}
                className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <activity.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-base font-medium text-foreground mb-1">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
