export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: "Certification" | "Workshop" | "Hackathon" | "Academic";
  imagePath: string;
  width: number;
  height: number;
  description: string;
  verificationUrl?: string;
  skills: string[];
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "nptel-iot",
    title: "NPTEL – Internet of Things (Elite + Silver)",
    issuer: "NPTEL (IIT Kharagpur / SWAYAM)",
    category: "Academic",
    imagePath: "/images/certificates/nptel-iot.jpg",
    width: 706,
    height: 547,
    description:
      "Completed the 12-week Introduction to Internet of Things course (Jan–Apr 2026) with a consolidated score of 75% (Elite + Silver).",
    skills: ["Internet of Things", "Embedded Systems", "Sensors"],
  },
  {
    id: "codechef-python",
    title: "CodeChef – Python Certificate",
    issuer: "CodeChef",
    category: "Certification",
    imagePath: "/images/certificates/codechef-python.jpg",
    width: 1024,
    height: 697,
    description:
      "Certificate of Completion for completing all practice problems in Practice Python by CodeChef (16th October 2025).",
    skills: ["Python", "Problem Solving"],
  },
  {
    id: "purplelane-dsa",
    title: "PurpleLane – Problem Solving Using Data Structures and Algorithms",
    issuer: "PurpleLane",
    category: "Certification",
    imagePath: "/images/certificates/purplelane-dsa.jpg",
    width: 1024,
    height: 811,
    description:
      "Completed the 2-week workshop on Problem Solving using Data Structures & Algorithms (Issued 23-01-2026).",
    skills: ["Data Structures", "Algorithms"],
  },
  {
    id: "ai-for-techies-python",
    title: "AI for Techies – Python Using AI Workshop",
    issuer: "AI for Techies",
    category: "Workshop",
    imagePath: "/images/certificates/ai-for-techies-python.jpg",
    width: 1024,
    height: 691,
    description:
      "Completed the Python Using AI Workshop (July 19th, 2026) covering AI-assisted Python development, debugging, and visualizations.",
    skills: ["Python", "AI-Assisted Coding"],
  },
  {
    id: "forge-inspira-hackathon",
    title: "FORGE INSPIRA 2025 – Hackathon Participation",
    issuer: "FORGE ALUMNUS (NIT Andhra Pradesh & SASI)",
    category: "Hackathon",
    imagePath: "/images/certificates/forge-inspira-hackathon.jpg",
    width: 706,
    height: 559,
    description:
      "Certificate of Participation in the Hack-a-thon event at FORGE INSPIRA'25 (2025/08/25).",
    skills: ["Hackathon", "Team Prototyping"],
  },
  {
    id: "forge-inspira-genai",
    title: "Generative AI Workshop with Python – FORGE INSPIRA 2025",
    issuer: "FORGE ALUMNUS (NIT Andhra Pradesh & SASI)",
    category: "Workshop",
    imagePath: "/images/certificates/forge-inspira-genai.jpg",
    width: 706,
    height: 550,
    description:
      "Certificate of Participation in the Gen AI Workshop with Python at FORGE INSPIRA'25 (2025/08/25).",
    skills: ["Generative AI", "Python"],
  },
  {
    id: "guvi-personal-branding",
    title: "GUVI – Personal Branding and Development for Entrepreneurs",
    issuer: "GUVI | HCL (Google for Education Partner)",
    category: "Certification",
    imagePath: "/images/certificates/guvi-personal-branding.jpg",
    width: 1024,
    height: 682,
    verificationUrl: "https://www.guvi.in/share-certificate/41jW586483UBh4a72f",
    description:
      "Certificate of Completion for Personal Branding and Development for Entrepreneurs (July 17, 2026).",
    skills: ["Personal Branding", "Entrepreneurship"],
  },
];
