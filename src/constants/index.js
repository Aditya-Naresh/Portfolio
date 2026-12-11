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
  fastapi,
  celery,
  postgresql,
  mysql,
  nginx,
  gunicorn,
  expo,
  vercel,
  render,
  githubactions,
  elasticsearch,
  drf,
  ninja,
  websocket,
  webhook,
  hl7,
  dicom,
  pacs,
  lis,
  device,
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
    title: "Software Developer",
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
    tagline: "Tuition-centre platform with real-time chat, video and an Android app",
    description:
      "A multi-role platform for admins, sales, coordinators, tutors and students: session scheduling, live video, real-time chat and notifications, tests, shared notes, exam-paper uploads and fee tracking.",
    highlights: [
      "Django 6 + django-ninja API with JWT authentication and role-based access for five roles.",
      "Real-time features on Django Channels, with peer-to-peer WebRTC video sessions.",
      "CI across the API, web and mobile repos (68 backend tests, CodeQL, gitleaks); every push builds an Android APK published to GitHub Releases.",
    ],
    stack: ["Django 6", "django-ninja", "Channels", "WebRTC", "PostgreSQL", "Redis", "React", "TypeScript", "Expo", "GitHub Actions"],
    links: [
      { label: "Live demo", href: "https://tutor-connect-aditya.vercel.app/", primary: true },
      { label: "Web code", href: "https://github.com/Aditya-Naresh/TutorConnect-frontend" },
      { label: "API code", href: "https://github.com/Aditya-Naresh/TutorConnect-backend" },
      { label: "Android code", href: "https://github.com/Aditya-Naresh/TutorConnect-mobileapp" },
      { label: "Android APK", href: "https://github.com/Aditya-Naresh/TutorConnect-mobileapp/releases/latest/download/TutorConnect.apk" },
    ],
  },
  {
    iconUrl: ecommerce,
    theme: "btn-back-blue",
    name: "GreatKart",
    tagline: "Django e-commerce storefront with a custom admin back-office",
    description:
      "A Django 6 storefront with colour and size variations, offers, coupons, PayPal or cash-on-delivery checkout, PDF invoices, wishlist, reviews and referral links, plus a custom shop back-office.",
    highlights: [
      "Product search with ranked PostgreSQL full-text and trigram matching, with optional Elasticsearch that falls back to the database.",
      "Redis caching and sessions, psycopg 3 connection pooling and a threaded Gunicorn setup.",
      "GitHub Actions CI with 33 tests, ruff, bandit, pip-audit and gitleaks; deployed on Render.",
    ],
    stack: ["Django 6", "PostgreSQL", "Redis", "Elasticsearch", "PayPal", "Cloudinary", "Gunicorn", "GitHub Actions", "Render"],
    links: [
      { label: "Live demo", href: "https://ecommerce-django-kmart.onrender.com/", primary: true },
      { label: "Code", href: "https://github.com/Aditya-Naresh/ecommerce-django" },
    ],
  },
];

export const miniProjects = [
  {
    name: "Image Management App",
    description: "Upload, edit and rearrange images with drag-and-drop, bulk uploads and password reset.",
    links: [
      { label: "Backend", href: "https://github.com/Aditya-Naresh/ImageStock-backend" },
      { label: "Frontend", href: "https://github.com/Aditya-Naresh/ImageStock-frontend" },
    ],
  },
  {
    name: "Blog Management App",
    description: "Create, manage and share posts with categories, tags, images, videos and embedded links.",
    links: [
      { label: "Backend", href: "https://github.com/Aditya-Naresh/User-Blog-Management-server" },
      { label: "Frontend", href: "https://github.com/Aditya-Naresh/User-Blog-Management-client" },
    ],
  },
];

export const openSourceContribution = {
  name: "Unify AI",
  points: [
    "Contributed code conversion functions to an LLM routing platform, improving interoperability across a distributed developer community of 1,400+.",
    "Worked on model deployment logic around cost and speed. The project was valued at over $24M as of May 2024.",
  ],
};

export const highlights = [
  { value: "1.8 yrs", label: "Professional experience in production software" },
  { value: ">97%", label: "Faster Integration Dashboard API after pagination and index tuning" },
  { value: "101", label: "Automated tests across Tutor Connect (68) and GreatKart (33)" },
  { value: "Web + Android", label: "Shipped end to end, with CI and an auto-built APK" },
];

export const skillGroups = [
  {
    title: "Languages",
    items: [
      { name: "Python", icon: python },
      { name: "JavaScript", icon: javascript },
      { name: "TypeScript", icon: typescript },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Django", icon: django },
      { name: "Django REST Framework", icon: drf },
      { name: "django-ninja", icon: ninja },
      { name: "FastAPI", icon: fastapi },
      { name: "Django Channels", icon: django },
      { name: "Celery", icon: celery },
      { name: "WebSockets", icon: websocket },
      { name: "WebRTC", icon: webrtc },
      { name: "Webhooks", icon: webhook },
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      { name: "React", icon: react },
      { name: "Redux Toolkit", icon: redux },
      { name: "Tailwind CSS", icon: tailwindcss },
      { name: "React Native", icon: react },
      { name: "Expo (Android)", icon: expo },
    ],
  },
  {
    title: "Data",
    items: [
      { name: "PostgreSQL", icon: postgresql },
      { name: "MongoDB / AWS DocumentDB", icon: mongodb },
      { name: "MySQL", icon: mysql },
      { name: "Redis", icon: redis },
      { name: "Elasticsearch", icon: elasticsearch },
    ],
  },
  {
    title: "Healthcare integrations",
    items: [
      { name: "HL7", icon: hl7 },
      { name: "DICOM", icon: dicom },
      { name: "PACS (Weasis, Horos)", icon: pacs },
      { name: "LIS", icon: lis },
      { name: "Device interfacing", icon: device },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "Docker", icon: docker },
      { name: "GitHub Actions CI/CD", icon: githubactions },
      { name: "Git", icon: git },
      { name: "AWS", icon: aws },
      { name: "Azure", icon: azure },
      { name: "Render", icon: render },
      { name: "Vercel", icon: vercel },
      { name: "Nginx", icon: nginx },
      { name: "Gunicorn", icon: gunicorn },
    ],
  },
];

export const earlierExperience = [
  {
    title: "Career transition",
    detail: "Self-directed upskilling in software development, including Python and Django training at Brototype.",
    date: "Jan 2023 – Apr 2025",
  },
  {
    title: "Inventory Controller · GWC",
    detail: "Ran stock counts, receiving and dispatch, reconciliation and vendor coordination across several sites for the FIFA World Cup 2022 using SAP and Infor, leading a team of 4 with 100% inventory accuracy.",
    date: "Oct 2021 – Jan 2023 · Al Rayyan, Qatar",
  },
  {
    title: "Front Office Manager · The Fern Hotels & Resorts",
    detail: "Ran front office operations at a 5-star, 25-room hotel (Fern Residency) in WinHMS: check-in and check-out, reservations, guest complaints, and billing and cash handling.",
    date: "Aug 2020 – Sep 2021 · Caranzalem, Goa",
  },
  {
    title: "Intern · Cochin International Container Freight Station",
    detail: "Internship as part of a diploma program.",
    date: "Feb – Mar 2018 · India",
  },
  {
    title: "Flight Catering Supervisor · Lulu Flight Kitchen",
    detail: "",
    date: "2015 – 2016 · Ernakulam, Kerala",
  },
];

export const education = [
  { title: "Web Development using Python and Django", place: "Brototype (Remote)", date: "2023 – 2025" },
  { title: "B.A. English", place: "Indira Gandhi National Open University", date: "2015 – 2018" },
];

export const contactInfo = {
  email: "adityanaresh007@gmail.com",
  github: "https://github.com/Aditya-Naresh",
  linkedin: "https://www.linkedin.com/in/aditya-naresh",
  leetcode: "https://leetcode.com/u/Aditya-Naresh/",
};
