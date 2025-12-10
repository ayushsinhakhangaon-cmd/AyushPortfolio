import type { Skill, Project, Experience, Education } from "@shared/schema";

export const profileData = {
  name: "Ayush Kumar",
  title: "Full-Stack Developer",
  tagline: "Building digital experiences that push boundaries",
  bio: `I'm a passionate full-stack developer with a love for creating immersive digital experiences. 
With expertise in modern web technologies, I specialize in building performant, accessible, 
and visually stunning applications that leave a lasting impression.

When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
or diving deep into the latest trends in web development and creative coding.`,
  email: "hello@ayushkumar.dev",
  location: "San Francisco, CA",
  social: {
    github: "https://github.com/ayushkumar",
    linkedin: "https://linkedin.com/in/ayushkumar",
    twitter: "https://twitter.com/ayushkumar",
  },
};

export const skills: Skill[] = [
  { id: "1", name: "React", category: "Frontend", proficiency: 95, icon: "react" },
  { id: "2", name: "TypeScript", category: "Frontend", proficiency: 90, icon: "typescript" },
  { id: "3", name: "Next.js", category: "Frontend", proficiency: 88, icon: "nextjs" },
  { id: "4", name: "Three.js", category: "Frontend", proficiency: 75, icon: "threejs" },
  { id: "5", name: "Tailwind CSS", category: "Frontend", proficiency: 92, icon: "tailwind" },
  { id: "6", name: "Node.js", category: "Backend", proficiency: 85, icon: "nodejs" },
  { id: "7", name: "PostgreSQL", category: "Backend", proficiency: 80, icon: "postgresql" },
  { id: "8", name: "GraphQL", category: "Backend", proficiency: 78, icon: "graphql" },
  { id: "9", name: "Docker", category: "DevOps", proficiency: 72, icon: "docker" },
  { id: "10", name: "AWS", category: "DevOps", proficiency: 70, icon: "aws" },
  { id: "11", name: "Git", category: "Tools", proficiency: 90, icon: "git" },
  { id: "12", name: "Figma", category: "Design", proficiency: 75, icon: "figma" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Neon Commerce",
    description: "A full-stack e-commerce platform with real-time inventory management and AI-powered recommendations.",
    longDescription: "Built with Next.js 14, this e-commerce platform features a modern, responsive design with dark mode support. It includes real-time inventory tracking, AI-powered product recommendations, and a seamless checkout experience with Stripe integration.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "OpenAI"],
    category: "Full-Stack",
    featured: true,
    liveUrl: "https://neon-commerce.demo",
    githubUrl: "https://github.com/demo/neon-commerce",
  },
  {
    id: "2",
    title: "Pulse Analytics",
    description: "Real-time analytics dashboard with interactive data visualizations and predictive insights.",
    longDescription: "A comprehensive analytics platform that provides real-time insights into business metrics. Features include custom dashboard creation, interactive charts, and machine learning-powered trend predictions.",
    technologies: ["React", "D3.js", "Node.js", "MongoDB", "TensorFlow"],
    category: "Data",
    featured: true,
    liveUrl: "https://pulse-analytics.demo",
    githubUrl: "https://github.com/demo/pulse-analytics",
  },
  {
    id: "3",
    title: "Synth Studio",
    description: "Web-based audio synthesizer with visual feedback and MIDI controller support.",
    longDescription: "An interactive web synthesizer that brings music production to the browser. Features include multiple oscillator types, effects chains, visual waveform displays, and full MIDI controller integration.",
    technologies: ["Three.js", "Web Audio API", "React", "WebMIDI"],
    category: "Creative",
    featured: true,
    liveUrl: "https://synth-studio.demo",
    githubUrl: "https://github.com/demo/synth-studio",
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "TechForward Inc.",
    role: "Senior Full-Stack Developer",
    description: "Leading development of enterprise SaaS products, mentoring junior developers, and architecting scalable solutions. Improved system performance by 40% through optimization and modernization efforts.",
    startDate: "2022-01",
    current: true,
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    id: "2",
    company: "Creative Digital Agency",
    role: "Full-Stack Developer",
    description: "Developed interactive web experiences for Fortune 500 clients. Specialized in WebGL and Three.js implementations for immersive brand experiences.",
    startDate: "2020-03",
    endDate: "2021-12",
    current: false,
    technologies: ["React", "Three.js", "GSAP", "Node.js", "MongoDB"],
  },
  {
    id: "3",
    company: "StartupLabs",
    role: "Frontend Developer",
    description: "Built responsive web applications from the ground up. Collaborated closely with designers to implement pixel-perfect UIs with smooth animations.",
    startDate: "2018-06",
    endDate: "2020-02",
    current: false,
    technologies: ["React", "TypeScript", "Redux", "Sass"],
  },
];

export const education: Education[] = [
  {
    id: "1",
    institution: "Stanford University",
    degree: "Master of Science",
    field: "Computer Science",
    startYear: 2016,
    endYear: 2018,
    current: false,
    description: "Specialized in Human-Computer Interaction and Interactive Systems",
  },
  {
    id: "2",
    institution: "University of California, Berkeley",
    degree: "Bachelor of Science",
    field: "Computer Science",
    startYear: 2012,
    endYear: 2016,
    current: false,
    description: "Graduated with honors, minor in Digital Arts",
  },
];

export const skillCategories = ["All", "Frontend", "Backend", "DevOps", "Tools", "Design"];
export const projectCategories = ["All", "Full-Stack", "Data", "Creative"];
