// Konten halaman utama. Sumber utamanya API (GET /api/content, diubah lewat PUT dengan Basic Auth);
// isi di bawah hanya cadangan saat API tidak bisa dihubungi ketika build, dengan bentuk yang sama persis.

export interface Highlight {
  value: string;
  label: string;
}

export interface Experience {
  role: string;
  org: string;
  place: string;
  start: string;
  end: string;
  current?: boolean;
  points: string[];
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  detail: string;
  year: string;
  url: string;
}

export interface Content {
  hero: { title: string; subtitle: string; cta: string };
  highlights: Highlight[];
  about: {
    eyebrow: string;
    heading: string;
    summary: string;
    name: string;
    role: string;
    location: string;
    skills: Array<{ group: string; items: string[] }>;
    education: { degree: string; school: string; period: string; note: string };
  };
  experience: { heading: string; intro: string; items: Experience[] };
  publications: { heading: string; intro: string; items: Publication[] };
  recognition: { heading: string; items: Array<{ title: string; by: string; year: string }> };
  contact: {
    heading: string;
    highlight: string;
    text: string;
    email: string;
    linkedin: string;
    github: string;
    cv: string;
    status: string;
  };
  images: SiteImages;
}

export interface SiteImages {
  photo: string;
  sky: string;
  experience: string;
  publications: string;
  contact: string;
  projectsPage: string;
  blogPage: string;
}

export type Contact = Content["contact"];

export const DEFAULT_CONTENT: Content = {
  "hero": {
    "title": "I build web apps\n& automate workflows",
    "subtitle": "Full stack developer from Indonesia, turning business processes into software people actually use.",
    "cta": "See my CV"
  },
  "highlights": [
    {
      "value": "10+",
      "label": "proof-of-concept apps"
    },
    {
      "value": "5,000+",
      "label": "users served"
    },
    {
      "value": "1st place",
      "label": "KMIPN VII 2025"
    },
    {
      "value": "3",
      "label": "journal papers"
    }
  ],
  "about": {
    "eyebrow": "About",
    "heading": "Engineer first, designer by habit.",
    "summary": "I build web applications and business process automation, from the workflow model down to the server it runs on. Currently a Software Engineering Intern at PT Javan Cipta Solusi, shipping BPMN workflows, ERP integrations, and proof-of-concept apps for enterprise clients.",
    "name": "Anla Harpanda",
    "role": "Full Stack Web Developer & UI/UX Designer",
    "location": "West Sumatra, Indonesia",
    "skills": [
      {
        "group": "Web",
        "items": [
          "Next.js",
          "React",
          "Vue.js",
          "Express.js",
          "Laravel",
          "TypeScript"
        ]
      },
      {
        "group": "Data & cloud",
        "items": [
          "PostgreSQL",
          "MySQL",
          "Docker",
          "Kubernetes",
          "AWS EC2",
          "CI/CD"
        ]
      },
      {
        "group": "Automation",
        "items": [
          "BPMN 2.0",
          "Camunda",
          "AlurKerja",
          "Odoo ERP"
        ]
      },
      {
        "group": "Design",
        "items": [
          "UI/UX",
          "Figma",
          "CorelDRAW",
          "Krita"
        ]
      }
    ],
    "education": {
      "school": "Politeknik Negeri Padang",
      "degree": "Applied Bachelor's in Software Engineering Technology",
      "period": "2023 - 2027",
      "note": "GPA 3.76"
    }
  },
  "experience": {
    "heading": "Where I have worked.",
    "intro": "From freelance illustration to government platforms and enterprise workflow automation.",
    "items": [
      {
        "role": "Software Engineering Intern",
        "org": "PT Javan Cipta Solusi",
        "place": "Yogyakarta",
        "start": "Jul 2026",
        "end": "Present",
        "current": true,
        "points": [
          "Design and automate business processes on AlurKerja, a BPMN 2.0 platform built on Camunda: process models, Groovy script tasks, master data, forms, and dashboards.",
          "Delivered 10+ proof-of-concept apps for enterprise and public-sector clients, from e-procurement and cooperatives to school administration.",
          "Integrated Odoo ERP into workflows and built Next.js, Fastify, and micro-frontend add-ons deployed with Docker and CI/CD."
        ]
      },
      {
        "role": "Full Stack Developer (Contract)",
        "org": "Qashierwise",
        "place": "Salatiga",
        "start": "Mar 2026",
        "end": "Jun 2026",
        "points": [
          "Built a custom CMS and CRM platform that automates business workflows.",
          "Tuned frontend performance and Web Vitals for top Lighthouse scores."
        ],
        "current": false
      },
      {
        "role": "Project Manager",
        "org": "Pemerintah Provinsi Sumatera Barat",
        "place": "Padang",
        "start": "Mar 2025",
        "end": "Jul 2025",
        "points": [
          "Led a team of four building PEPSIKUBURGER for DP3AP2KB West Sumatra, a platform serving 5,000+ women in economic empowerment programs."
        ],
        "current": false
      },
      {
        "role": "Founder & Freelance Illustrator",
        "org": "Anla.id",
        "place": "Padang",
        "start": "Mar 2022",
        "end": "Dec 2024",
        "points": [
          "Delivered vector and caricature illustrations for 300+ clients, from concept to final artwork."
        ],
        "current": false
      }
    ]
  },
  "publications": {
    "heading": "Publications.",
    "intro": "Peer-reviewed papers on cloud architecture, machine learning, and LLMs in business systems.",
    "items": [
      {
        "title": "Classification of Avocado Varieties and Maturity Levels Using Quantized MobileNetV2 in a Mobile Application",
        "authors": [
          "Rahmat Hidayat",
          "Hidra Amnur",
          "Fajar Shidiq",
          "Anla Harpanda"
        ],
        "venue": "JITSI: Jurnal Ilmiah Teknologi Sistem Informasi",
        "detail": "Vol. 7 No. 3",
        "year": "2026",
        "url": "https://doi.org/10.62527/jitsi.7.3.619"
      },
      {
        "title": "Performance and Cost Evaluation of ML vs. LLMs for CRM Message Tagging",
        "authors": [
          "Anla Harpanda",
          "Muhammad Iqbal",
          "Furqon August Seventeenth"
        ],
        "venue": "Tekinfo Transactions on Software Engineering",
        "detail": "Vol. 1 No. 1, pp. 1-12",
        "year": "2026",
        "url": "https://journal.techno-center.id/index.php/INFOSE/article/view/1"
      },
      {
        "title": "Analisis Komprehensif Arsitektur Serverless Container dan Edge V8 Isolate pada Penerapan Industri",
        "authors": [
          "Anla Harpanda",
          "Muhammad Nawaf Akbar",
          "Rahmat Hidayat"
        ],
        "venue": "JITSI: Jurnal Ilmiah Teknologi Sistem Informasi",
        "detail": "Vol. 7 No. 2",
        "year": "2026",
        "url": "https://doi.org/10.62527/jitsi.7.2.569"
      }
    ]
  },
  "recognition": {
    "heading": "Awards & certifications.",
    "items": [
      {
        "title": "1st Place, National ICT Business Planning (KMIPN VII)",
        "by": "Bakorma",
        "year": "2025"
      },
      {
        "title": "1st Place, Graphic Design Competition (PKTOS)",
        "by": "Politeknik Negeri Padang",
        "year": "2025"
      },
      {
        "title": "HCIA-AI V4.0",
        "by": "Huawei",
        "year": "2025"
      },
      {
        "title": "AWS Academy Graduate, Cloud Developing",
        "by": "AWS",
        "year": "2024"
      }
    ]
  },
  "contact": {
    "heading": "Let's build something",
    "highlight": "useful",
    "text": "Open to full-time roles, freelance projects, and research collaborations.",
    "email": "anla@harpanda.com",
    "linkedin": "https://www.linkedin.com/in/anlaharpanda",
    "github": "https://github.com/itsanla",
    "cv": "/CVPersonal.pdf",
    "status": "Open to opportunities"
  },
  "images": {
    "photo": "/pfp.webp",
    "sky": "https://assets.anla.harpanda.com/site/langit.54b34629.webp",
    "experience": "https://assets.anla.harpanda.com/site/pengalaman.0813fde8.webp",
    "publications": "https://assets.anla.harpanda.com/site/publikasi.8bcd2e20.webp",
    "contact": "https://assets.anla.harpanda.com/site/kontak.f19e3e09.webp",
    "projectsPage": "https://assets.anla.harpanda.com/site/karya.1b111569.webp",
    "blogPage": "https://assets.anla.harpanda.com/site/publikasi.8bcd2e20.webp"
  }
};
