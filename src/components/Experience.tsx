// src/components/Experience.tsx
import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  details: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    role: "AI Intern",
    company: "Tech Mahindra Ltd.",
    period: "Mar 2025 – Jul 2025",
    details: [
      "Developed frontend (React.js, Redux) for a Deep Fake Detection Platform, enabling real-time result visualization.",
      "Integrated FastAPI backend with UI for smooth user experience.",
      "Collaborated on advanced AI projects including 3D Scene Generation and AI Agents, gaining hands-on exposure to enterprise workflows.",
    ],
  },
  {
    id: 2,
    role: "Full Stack Intern",
    company: "CodTech IT Solutions Pvt. Ltd.",
    period: "Jan 2025 – Feb 2025",
    details: [
      "Built and deployed full-stack web applications using React, Node.js, and Express.",
      "Designed and integrated REST APIs with MongoDB & MySQL for efficient data handling.",
      "Improved app performance & scalability, deploying on AWS/Heroku for real-world usage.",
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-container relative">
      <h2 className="section-title mb-8">Experience</h2>

      {/* Intro */}
      <motion.div
        className="text-center mb-12 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-gray-300 leading-relaxed">
          My professional journey includes internships where I contributed to
          AI-driven solutions and full-stack development projects. These
          experiences helped me gain hands-on exposure to enterprise workflows,
          scalable web apps, and innovative problem-solving.
        </p>
      </motion.div>

      {/* Experience Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="rounded-2xl shadow-md border border-gray-800 bg-gray-900 hover:shadow-lg transition-all h-full">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white">
                  {exp.role}{" "}
                  <span className="text-blue-400">| {exp.company}</span>
                </h3>
                <p className="text-sm text-gray-400 mb-4">{exp.period}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                  {exp.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
