import { logo } from "../assets/images";
import {
  aws,
  contact,
  django,
  docker,
  ecommerce,
  git,
  github,
  javascript,
  linkedin,
  mongodb,
  python,
  react,
  redis,
  redux,
  tailwindcss,
  tutorconnect,
  typescript,
  azure,
  webrtc,
} from "../assets/icons";

export const skills = [
  { imageUrl: python, name: "Python", type: "Language" },
  { imageUrl: javascript, name: "JavaScript", type: "Language" },
  { imageUrl: typescript, name: "TypeScript", type: "Language" },
  { imageUrl: react, name: "React", type: "Frontend" },
  { imageUrl: redux, name: "Redux", type: "Frontend" },
  { imageUrl: django, name: "Django", type: "Backend" },
  { imageUrl: git, name: "Git", type: "Tools" },
  { imageUrl: github, name: "GitHub", type: "Tools" },
  { imageUrl: mongodb, name: "MongoDB", type: "Database" },
  { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
  { imageUrl: docker, name: "Docker", type: "Tools" },
  { imageUrl: redis, name: "Redis", type: "Database" },
  { imageUrl: aws, name: "AWS", type: "Cloud" },
  { imageUrl: azure, name: "Azure", type: "Cloud" },
  { imageUrl: webrtc, name: "WebRTC", type: "Communication" },
];

export const experiences = [
  {
    title: "Full Stack Engineer",
    company_name: "CrelioHealth",
    icon: logo,
    iconBg: "#ffffff",
    date: "April 2025 – Present · Pune, India",
    points: [
      "Built backend support and frontend workflows for Microsoft Word and Smart Reporting integrations, including dynamic fields, doctor approvals, QR codes, and letterheads.",
      "Optimized Integration Dashboard endpoints and pagination, reducing response time by more than 97%; added webhook status tracking, retries, JSON editing, and lab/log ID filters.",
      "Contributed to Python 2-to-3 modernization and API logging, resolving schema, validation, and clinical report range calculation issues.",
      "Developed HL7 device interfacing, GenXys audit payload storage, microbiology test mappings, and branch-level DICOM viewer integrations with Weasis and Horos.",
    ],
  },
];

export const socialLinks = [
  { name: "Contact", iconUrl: contact, link: "/contact" },
  { name: "GitHub", iconUrl: github, link: "https://github.com/Aditya-Naresh" },
  { name: "LinkedIn", iconUrl: linkedin, link: "https://www.linkedin.com/in/aditya-naresh" },
];

export const projects = [
  {
    iconUrl: tutorconnect,
    theme: "btn-back-orange",
    name: "Tutor Connect",
    description:
      "A real-time communication platform built with React, Django Channels, WebRTC, WebSockets, Redis, Docker, PostgreSQL, and Azure, with JWT authentication and Celery task processing.",
    link: "https://tutor-connect-aditya.vercel.app/",
  },
  {
    iconUrl: ecommerce,
    theme: "btn-back-blue",
    name: "GreatKart",
    description:
      "A Django and PostgreSQL e-commerce platform with PayPal payments, dynamic inventory tracking, sales reporting, and product management, deployed with AWS and Nginx.",
    link: "https://ecommerce-django-kmart.onrender.com/",
  },
];

export const openSourceContribution = {
  name: "Unify AI",
  points: [
    "Contributed code conversion functions to an LLM routing platform, improving interoperability across a distributed developer community of 1,400+.",
    "Optimized model deployment logic around cost and speed. The resume cites a project valuation above $24M as of May 2024.",
  ],
};
