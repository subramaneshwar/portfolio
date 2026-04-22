export interface Product {
  name: string;
  summary: string;
  points: string[];
}

export interface ResumeData {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  summary: string;
  role: string;
  company: string;
  tenure: string;
  products: Product[];
  stack: {
    frontend: string[];
    backend: string[];
    languages: string[];
    tools: string[];
  };
  education: {
    degree: string;
    school: string;
    year: number;
  };
  availability: string;
}

export const RESUME_DATA: ResumeData = {
  name: "E. Subramanyam Reddy",
  location: "Mumbai, India",
  phone: "+91-9398533025",
  email: "subramaneshwar.reddy@gmail.com",
  linkedin: "linkedin.com/in/subramaneshwar-reddy",
  github: "subramaneshwar",
  summary: "Frontend-focused Full-Stack Developer with 2+ years shipping production React and Next.js applications serving lakhs of users. Shipped 3 products from design phase through backend architecture to production deployment. Specializes in high-performance, SEO-optimized interfaces with strong full-stack depth. Proficient with Claude Code for AI-assisted development. Thrives in fast-moving startup environments where speed, ownership, and user impact matter.",
  role: "Associate Software Developer",
  company: "fitpage (endurance-first fitness tech startup)",
  tenure: "Nov 2023 – Present",
  products: [
    {
      name: "India Running",
      summary: "End-to-end race event platform — 1 lakh+ registered runners.",
      points: [
        "Served 1L+ runners via a fully dynamic registration flow with API-driven form rendering, single & group checkout, coupon validation and Razorpay integration across web and organizer dashboard.",
        "DIY form builder lets non-technical organizers configure race categories, pricing tiers and custom registration fields for 100+ events — zero developer involvement post-launch.",
        "Remediated all VAPT-flagged XSS and CORS vulnerabilities; shipped SEO-optimized promotional pages with structured metadata.",
        "Built a bulk coupon management system (single & bulk creation, validation, redemption) integrated across organizer dashboard and runner platform.",
      ],
    },
    {
      name: "Spolo",
      summary: "Two-sided SaaS — venue operations dashboard + customer booking platform. 50+ venues onboarded.",
      points: [
        "50+ venues self-manage operations (slot scheduling, bookings, dynamic pricing, MIS reporting, revenue analytics) via a SaaS dashboard built end-to-end.",
        "Achieved ~2s average page load via fully SSR Next.js booking site with code splitting, optimized data fetching, Core Web Vitals tuning.",
        "Interactive slot calendar UI supporting multi-slot selection in a single booking session, with live availability and dynamic pricing.",
        "Integrated Razorpay and coupon lifecycle; async WhatsApp/Email/SMS notification pipelines via Redis + Bull queues.",
      ],
    },
    {
      name: "Fitcoach & Fitpage",
      summary: "Fitness coaching platform + mobile-first video platform.",
      points: [
        "Reduced coach onboarding time via complete Fitcoach dashboard + landing page — coaches onboard athletes and assign workout plans without ops support.",
        "Real-time performance analytics (pace, HR, steps, cadence) from mobile + drag-and-drop monthly workout calendar — adopted as primary planning tool.",
        "Fitpage mobile-first infinite scroll video feed with lazy loading + video SEO (structured data, OG tags, GA events).",
        "Adaptive video streaming MP4 → M3U8; internal CMS for publishing and review workflows.",
      ],
    },
  ],
  stack: {
    frontend: ["React", "Next.js (SSR/SSG)", "Redux", "Zustand", "React Query", "React Hook Form", "Tailwind CSS", "HTML", "CSS"],
    backend: ["Node.js", "Express.js", "NestJS", "PostgreSQL", "TypeORM", "Redis", "Bull Queues", "REST APIs"],
    languages: ["TypeScript", "JavaScript", "SQL"],
    tools: ["Git", "GitHub", "Docker", "AWS", "Postman", "VS Code", "Linux", "Claude Code"],
  },
  education: {
    degree: "B.E. Electronics and Communication Engineering",
    school: "Sri Venkateshwara College of Engineering, Bengaluru",
    year: 2023,
  },
  availability: "Available — open to full-stack / frontend-heavy roles.",
};

export const RESUME_TEXT = JSON.stringify(RESUME_DATA);
