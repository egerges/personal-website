"use client";

import React from "react";
import { motion } from "framer-motion";

import { ExpandableCard } from "@components/ExpandableCard";
import Button from "@components/Button";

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
    image: "/hero.png", // Using available image as placeholder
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
    image: "/hero.png", // Using available image as placeholder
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
    <section className="relative w-full py-14 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="section-title">
            Crafting <span className="text-gradient">Impactful</span> Solutions.
          </h2>
          <p className="section-subtitle mt-5 max-w-3xl">
            Every client engagement tells a story of transformation. Here are the strategic solutions
            I&apos;ve delivered—each one combining technical expertise, business acumen, and innovative
            thinking to drive meaningful results.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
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
        </div>

        <motion.div
          className="flex flex-col items-center gap-6 mt-12 sm:mt-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            Want to see how these solutions came to life?
            <br />
            Dive into the details and discover the stories behind the code.
          </p>
          <Button
            text="Start a Conversation"
            variant="secondary"
            link="/contact"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureSection;
