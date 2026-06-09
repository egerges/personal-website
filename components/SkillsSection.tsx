"use client";

import React from "react";
import { motion } from "framer-motion";

import Button from "@components/Button";
import { SkillsCard } from "@components/SkillsCard";

export const SkillsSection: React.FC = () => {
  const skills = [
    {
      title: "Frontend Development",
      images: [
        { src: "/icons/html5.png", alt: "HTML5" },
        { src: "/icons/css3.png", alt: "CSS3" },
        { src: "/icons/js.png", alt: "JavaScript" },
        { src: "/icons/ts.png", alt: "TypeScript" },
        { src: "/icons/react.png", alt: "React" },
        { src: "/icons/vue.png", alt: "Vue.js" },
        { src: "/icons/next.png", alt: "Next.js" },
      ],
    },
    {
      title: "Backend Development",
      images: [
        { src: "/icons/node.png", alt: "Node.js" },
        { src: "/icons/go.png", alt: "GoLang" },
        { src: "/icons/java.png", alt: "Java" },
        { src: "/icons/ts.png", alt: "TypeScript (Backend)" },
        { src: "/icons/js.png", alt: "JavaScript (Backend)" },
      ],
    },
    {
      title: "Database Management",
      images: [
        { src: "/icons/mysql.png", alt: "MySQL" },
        { src: "/icons/postgres.png", alt: "PostgreSQL" },
        { src: "/icons/mongo.png", alt: "MongoDB" },
      ],
    },
    {
      title: "Content Management",
      images: [
        { src: "/icons/sanity.webp", alt: "Sanity" },
        { src: "/icons/contentful.jpeg", alt: "Contentful" },
      ],
    },
    {
      title: "Cloud & DevOps",
      images: [
        { src: "/icons/aws.png", alt: "AWS" },
        { src: "/icons/docker.png", alt: "Docker" },
        { src: "/icons/cloud.png", alt: "Cloud Services" },
      ],
    },
    {
      title: "Collaboration & Tools",
      images: [
        { src: "/icons/git.png", alt: "Git" },
        { src: "/icons/github.png", alt: "GitHub" },
        { src: "/icons/jira.png", alt: "Jira" },
        { src: "/icons/confluence.png", alt: "Confluence" },
      ],
    },
    {
      title: "Mobile Development",
      images: [
        { src: "/icons/flutter.png", alt: "Flutter" },
        { src: "/icons/android.png", alt: "Android Studio" },
      ],
    },
    {
      title: "Computer Vision",
      images: [
        { src: "/icons/rekognition.png", alt: "AWS Rekognition" },
        { src: "/icons/opencv.png", alt: "OpenCV" }
      ],
    },
    {
      title: "Testing & Optimization",
      images: [
        { src: "/icons/testing.png", alt: "Testing Frameworks" },
        { src: "/icons/responsive.webp", alt: "Responsive Design" },
      ],
    },
    {
      title: "Digital Transformation",
      images: [
        { src: "/icons/copilot.webp", alt: "Microsoft Copilot" },
        { src: "/icons/copilot-studio.webp", alt: "Microsoft Copilot Studio" },
        { src: "/icons/fabric.png", alt: "Microsoft Fabric" },
        { src: "/icons/power-apps.webp", alt: "Microsoft Power Apps" },
        { src: "/icons/power-automate.png", alt: "Microsoft Power Automate" },
      ],
    },
  ];

  return (
    <section className="relative w-full py-14 sm:py-16 lg:py-20 max-w-[100vw]" aria-labelledby="skills-section-title">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="eyebrow mb-4">Skills &amp; Stack</p>
          <h2 id="skills-section-title" className="section-title">
            The Tools of My <span className="text-gradient">Trade</span>.
          </h2>
          <p className="section-subtitle mt-5 max-w-3xl">
            Behind every successful consultation is a comprehensive toolkit. Here&apos;s a look at the technologies
            and methodologies I leverage to deliver strategic, impactful solutions for my clients.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <SkillsCard title={skill.title} images={skill.images} />
            </motion.div>
          ))}
        </div>

        {/* Buttons */}
        <motion.div
          className="flex flex-col items-center gap-6 mt-12 sm:mt-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            Curious about how these skills translate into results?
            <br />
            Let’s collaborate and build something incredible.
          </p>

          <Button text="Let's Collaborate" variant="secondary" link="/contact" />
        </motion.div>
      </div>
    </section>
  );
};
