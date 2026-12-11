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
  electron,
  cache,
  upgrade,
  roleLaptop,
  roleWarehouse,
  roleHotel,
  roleContainer,
  roleCatering,
} from "../assets/icons";

export const skills = [
  { imageUrl: python, name: "Python", type: "Language" },
  { imageUrl: javascript, name: "JavaScript", type: "Language" },
  { imageUrl: typescript, name: "TypeScript", type: "Language" },
  { imageUrl: django, name: "Django", type: "Backend" },
  { imageUrl: drf, name: "Django REST Framework", type: "Backend" },
  { imageUrl: ninja, name: "django-ninja", type: "Backend" },
  { imageUrl: fastapi, name: "FastAPI", type: "Backend" },
  { imageUrl: django, name: "Django Channels", type: "Backend" },
  { imageUrl: celery, name: "Celery", type: "Backend" },
  { imageUrl: cache, name: "API caching", type: "Backend" },
  { imageUrl: upgrade, name: "Python 2-to-3 modernization", type: "Backend" },
  { imageUrl: websocket, name: "WebSockets", type: "Communication" },
  { imageUrl: webrtc, name: "WebRTC", type: "Communication" },
  { imageUrl: webhook, name: "Webhooks", type: "Communication" },
  { imageUrl: react, name: "React", type: "Frontend" },
  { imageUrl: redux, name: "Redux Toolkit", type: "Frontend" },
  { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
  { imageUrl: react, name: "React Native", type: "Mobile" },
  { imageUrl: expo, name: "Expo (Android)", type: "Mobile" },
  { imageUrl: electron, name: "Electron", type: "Desktop" },
  { imageUrl: postgresql, name: "PostgreSQL", type: "Database" },
  { imageUrl: mysql, name: "MySQL", type: "Database" },
  { imageUrl: mongodb, name: "MongoDB / AWS DocumentDB", type: "Database" },
  { imageUrl: redis, name: "Redis", type: "Database" },
  { imageUrl: elasticsearch, name: "Elasticsearch", type: "Search" },
  { imageUrl: hl7, name: "HL7", type: "Healthcare" },
  { imageUrl: dicom, name: "DICOM", type: "Healthcare" },
  { imageUrl: pacs, name: "PACS (Weasis, Horos)", type: "Healthcare" },
  { imageUrl: lis, name: "LIS", type: "Healthcare" },
  { imageUrl: device, name: "Hardware interfacing", type: "Integration" },
  { imageUrl: docker, name: "Docker", type: "Tools" },
  { imageUrl: githubactions, name: "CI/CD (GitHub Actions)", type: "Tools" },
  { imageUrl: git, name: "Git", type: "Tools" },
  { imageUrl: github, name: "GitHub", type: "Tools" },
  { imageUrl: aws, name: "AWS", type: "Cloud" },
  { imageUrl: azure, name: "Azure", type: "Cloud" },
  { imageUrl: render, name: "Render", type: "Cloud" },
  { imageUrl: vercel, name: "Vercel", type: "Cloud" },
  { imageUrl: nginx, name: "Nginx", type: "Server" },
  { imageUrl: gunicorn, name: "Gunicorn", type: "Server" },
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
  {
    title: "Career transition",
    company_name: "Self-directed upskilling in software development",
    icon: roleLaptop,
    iconBg: "#ffffff",
    date: "Jan 2023 – Apr 2025",
    points: [
      "Python and Django training at Brototype; built Tutor Connect, GreatKart and other full stack projects.",
    ],
  },
  {
    title: "Inventory Controller",
    company_name: "GWC",
    icon: roleWarehouse,
    iconBg: "#ffffff",
    date: "Oct 2021 – Jan 2023 · Al Rayyan, Qatar",
    points: [
      "Ran stock counts, receiving and dispatch, reconciliation and vendor and customer coordination across several sites for the FIFA World Cup 2022, using SAP and Infor.",
      "Supervised a team of 4 and kept 100% inventory accuracy throughout the project.",
    ],
  },
  {
    title: "Front Office Manager",
    company_name: "The Fern Hotels & Resorts",
    icon: roleHotel,
    iconBg: "#ffffff",
    date: "Aug 2020 – Sep 2021 · Caranzalem, Goa",
    points: [
      "Ran front office operations at a 5-star, 25-room hotel (Fern Residency) in WinHMS: check-in and check-out, reservations, guest complaints, and billing and cash handling.",
    ],
  },
  {
    title: "Intern",
    company_name: "Cochin International Container Freight Station",
    icon: roleContainer,
    iconBg: "#ffffff",
    date: "Feb – Mar 2018 · India",
    points: ["Internship as part of a diploma program."],
  },
  {
    title: "Flight Catering Supervisor",
    company_name: "Lulu Flight Kitchen",
    icon: roleCatering,
    iconBg: "#ffffff",
    date: "2015 – 2016 · Ernakulam, Kerala",
    points: [],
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
