import React from "react";
import Hero from "../components/Home/Hero";
import About from "../components/Home/About";
import Skills from "../components/Home/Skills";
import Projects from "../components/Home/Projects";
import Services from "../components/Home/Services";
import Contact from "../components/Home/Contact";
import { projectItem } from "../utils/constants";
import DeveloperTools from "../components/Home/DeveloperTools";

const projects: projectItem[] = [
  {
    title: "E-commerce Platform",
    description:
      "A comprehensive e-commerce solution with real-time inventory management, secure payment gateway integration, and an intuitive user dashboard. Built to handle high traffic and provide a seamless shopping experience.",
    tech: ["MERN", "TypeScript", "Redux", "Stripe"],
    link: "https://example-shop.com",
    image: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
    ],
    status: "completed",
    projectType: "personal",
  },
  {
    title: "Project Management Tool",
    description:
      "A collaborative workspace for teams to track tasks, manage timelines, and communicate effectively. Features include drag-and-drop boards, real-time updates, and detailed analytics for performance tracking.",
    tech: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    link: "https://example-pm-tool.com",
    image: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    ],
    status: "in-progress",
    projectType: "personal",
  },
  {
    title: "SaaS Dashboard",
    description:
      "A sophisticated analytics dashboard for SaaS businesses, providing deep insights into user behavior, revenue metrics, and system performance with interactive visualizations.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "D3.js"],
    link: "https://example-saas.com",
    image: [
      "https://images.unsplash.com/photo-1551288049-bbda48652ad8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8eecccc90ed?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543674892-7d64d4ad8115?auto=format&fit=crop&w=800&q=80",
    ],
    status: "completed",
    projectType: "client",
  },
  {
    title: "Fitness & Wellness App",
    description:
      "A mobile-responsive web app for personalized fitness plans, habit tracking, and community engagement. Integrates with various health APIs to provide holistic wellness data.",
    tech: ["React", "Express", "MongoDB", "GraphQL"],
    link: "https://example-fitness.com",
    image: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    ],
    status: "completed",
    projectType: "client",
  },
];

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <Projects projects={projects} />
      <DeveloperTools />
      <Skills />
      <About />
      <Services />
      <Contact />
    </div>
  );
};

export default Home;
