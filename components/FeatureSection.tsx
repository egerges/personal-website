"use client";

import React from "react";
import { motion } from "framer-motion";

import { ExpandableCard } from "@components/ExpandableCard";
import { TextGeneratedEffect } from "@components/TextGeneratedEffect";


interface Project {
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  category: string;
  year: string;
  status: "completed" | "in-progress" | "concept";
  links?: {
    demo?: string;
    github?: string;
    details?: string;
  };
}

const projects: Project[] = [
  {
    title: "E-Commerce Application with Store Management and eShop",
    shortDescription: "Full-stack e-commerce platform with comprehensive management tools",
    fullDescription: "Built a complete web and mobile e-commerce platform with robust store management tools, enabling businesses to manage inventory, track orders, process payments, and enhance customer engagement seamlessly. Features include real-time analytics, automated notifications, and multi-vendor support.",
    image: "/ecommerce.png",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS", "React Native"],
    category: "E-Commerce",
    year: "2023",
    status: "completed",
    links: {
      demo: "#",
      github: "#",
      details: "#"
    }
  },
  {
    title: "AI-Based Liveness Detection System",
    shortDescription: "AI-powered security solution for identity verification",
    fullDescription: "Developed an advanced AI-powered liveness detection solution using computer vision and machine learning to enhance security by verifying user authenticity and reducing fraudulent activities in identity verification processes. Implemented real-time face analysis with 99.7% accuracy.",
    image: "",
    technologies: ["Python", "TensorFlow", "OpenCV", "AWS Rekognition", "FastAPI"],
    category: "AI/Security",
    year: "2023",
    status: "completed",
    links: {
      details: "#"
    }
  },
  {
    title: "UChange Community Platform",
    shortDescription: "Student-driven innovation platform for campus challenges",
    fullDescription: "Co-founded UChange, a comprehensive student-driven initiative and platform focused on solving campus challenges through innovation, design thinking, and community collaboration. The platform facilitates project collaboration, mentorship matching, and resource sharing, fostering a culture of empowerment and meaningful impact across universities.",
    image: "/uchange.png",
    technologies: ["Vue.js", "Firebase", "Node.js", "Socket.io", "Figma"],
    category: "Community",
    year: "2022",
    status: "completed",
    links: {
      demo: "#",
      details: "#"
    }
  },
  {
    title: "Real-Time Analytics Dashboard",
    shortDescription: "Interactive dashboard for business intelligence and data visualization",
    fullDescription: "Created a comprehensive real-time analytics dashboard that processes and visualizes complex business data streams. Features interactive charts, customizable widgets, real-time notifications, and automated reporting capabilities to help businesses make data-driven decisions.",
    image: "",
    technologies: ["React", "D3.js", "WebSockets", "PostgreSQL", "Docker"],
    category: "Data Analytics",
    year: "2023",
    status: "in-progress",
    links: {
      github: "#"
    }
  },
];

export const FeatureSection: React.FC = () => {
  return (
    <section id="projects" className="relative w-full py-16 sm:py-20 lg:py-24 scroll-mt-24">
      {/* Subtle Background Pattern */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 mb-6">
            <TextGeneratedEffect words="Crafting Impactful Solutions."/>
          </h2>
          <motion.p
            className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Every client engagement tells a story of transformation. Here are the strategic solutions
            I&apos;ve delivered—each one combining technical expertise, business acumen, and innovative
            thinking to drive meaningful results.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ExpandableCard
                title={project.title}
                shortDescription={project.shortDescription}
                fullDescription={project.fullDescription}
                image={project.image}
                technologies={project.technologies}
                category={project.category}
                year={project.year}
                status={project.status}
                links={project.links}
              />
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};

export default FeatureSection;
