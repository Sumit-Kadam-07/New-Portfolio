import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard, { Project } from './ProjectCard';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';


// Sample projects data
const projectsData: Project[] = [
  {
    id: 1,
    title: "Elective Allotment System",
    description: "Created a software solution that reduced the time required for elective course selection by 40%, streamlining the process foreducational institutions.Automated allocation, cutting errors by 95%.Improved interface boosted user satisfaction by 30%○ Focused on enhancing user experience and operational efficiency through an intuitive interface and automated processes.Delivered the project within a 2-month timeline, ensuring functionality and reliability in the allocation system.",
    image: "\lovable-uploads/ele.png",
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Node.js", "Express.js", "Next-Auth", "Context-API", "Mongo"],
    demoUrl: "https://elective-allotment-system.vercel.app/",
    githubUrl: "https://github.com/Sumit-Kadam-07/Elective-allotment-system"
  },
  {
    id: 2,
    title: "Mini Applicant Tracking System (ATS)",
    description: "A modern, full-stack applicant tracking system built with React, TypeScript, and Supabase. Features a drag-and-drop Kanban board for managing candidates and a comprehensive analytics dashboard.",
    image: "/lovable-uploads/ats.png",
    tags: ["React", "Vite", "TypeScript", "Supabase", "Tailwind CSS", "Recharts", "React Hook Form", "Zod", "Lucide React"],
    demoUrl: "https://mini-ats.vercel.app/",
    githubUrl: "https://github.com/Sumit-Kadam-07/Mini-ATS"
  },
  {
    id: 3,
    title: "Portfolio with Admin Dashboard",
    description: "A modern, full-stack portfolio website featuring an integrated admin dashboard for seamless content and project management. The platform supports secure authentication with Next-Auth, state management via React Context API. The admin dashboard allows easy updates to portfolio content, project listings, and blog posts, all within a responsive and visually engaging UI",
    image: "/lovable-uploads/port.png",
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Node.js", "Express.js", "Next-Auth", "Context-API", "Mongo"],
    demoUrl: "https://sumit-kadam-portfolio.vercel.app/",
    githubUrl: "https://github.com/Sumit-Kadam-07/New-Portfolio"
  },
   {
    id: 4,
    title: "Certificate Data Extraction",
    description: "An automated solution for extracting and structuring key information from certificates, such as academic degrees, professional certifications, and compliance documents. This project leverages Optical Character Recognition (OCR) and data parsing techniques to streamline the process of data extraction and validation.",
    image: "/lovable-uploads/data.png",
    tags: ["React", "Tailwind CSS", "TypeScript", "Node.js", "Express.js", "OPEN-API"],
    demoUrl: "https://github.com/Sumit-Kadam-07/Data_Extraction",
    githubUrl: "https://github.com/Sumit-Kadam-07/Data_Extraction"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-container relative">
      <h2 className="section-title mb-8">Projects</h2>
      
      {/* Project Description */}
      <motion.div 
        className="text-center mb-12 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-gray-300 leading-relaxed">
          Explore my collection of innovative projects that showcase my expertise in AI, web development, and software engineering. 
          Each project represents a unique solution to real-world challenges, combining cutting-edge technologies with practical applications.
        </p>
      </motion.div>
      
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

    
    </section>
  );
};

export default Projects;
