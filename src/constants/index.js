export const PERSONAL_INFO = {
  name: "Youssef Louhichi",
  title: "Business Intelligence Graduate | Full-Stack Developer | AI Enthusiast",
  location: "Sfax, Tunisia",
  email: "louhichiyoussef762@gmail.com",
  phone: "+216 51 231 141",
  linkedin: "https://linkedin.com/in/youssef-louhichi",
  github: "https://github.com/Louhichi-Youssef"
};

export const SKILLS = {
  frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "React Native", "Tailwind CSS"],
  backend: ["Node.js", "Express.js", "FastAPI", "PHP"],
  databases: ["MongoDB", "MySQL", "SQL"],
  bi: ["Power BI", "DAX", "Data Modeling"],
  ai: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy", "Gemini AI"],
  tools: ["Git", "GitHub", "Docker", "VS Code", "Eclipse", "NetBeans", "StarUML"],
  content: ["CapCut", "Video Editing", "AI Shorts Generation"]
};

export const EXPERIENCE = [
  {
    id: 1,
    title: "Final Year Internship (PFE)",
    company: "FLESK",
    period: "February 2026 - May 2026",
    description: [
      "Developed AgroVision, an AI-powered smart agriculture platform.",
      "Built a CNN model for plant disease detection.",
      "Developed REST APIs using FastAPI.",
      "Integrated Gemini AI.",
      "Developed Web and Mobile applications.",
      "Used MongoDB and Docker."
    ]
  }
];

export const PROJECTS = [
  {
    id: 1,
    title: "AgroVision",
    technologies: ["React.js", "React Native", "FastAPI", "TensorFlow/Keras", "MongoDB", "Gemini AI", "Docker"],
    description: "AI-powered smart agriculture platform enabling automatic plant disease detection and intelligent recommendations.",
    features: [
      "Plant disease detection",
      "AI assistant",
      "Weather integration",
      "Marketplace",
      "Mobile application",
      "User authentication"
    ],
    image: "/agrovision.png",
  },
  {
    id: 2,
    title: "Food App",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    description: "Full-stack food ordering application with authentication and order management.",
    features: ["User authentication", "Order management", "Responsive design"],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "Electric Vehicles Dashboard",
    technologies: ["Power BI"],
    description: "Interactive dashboard with KPIs and business analytics for electric vehicles.",
    features: ["Interactive KPIs", "Business analytics", "Data visualization"],
    image: "/ev-dashboard.png",
  },
  {
    id: 4,
    title: "ETL Power BI Dashboard",
    technologies: ["Power BI", "ETL", "Data Analytics"],
    description: "Comprehensive Employee Overview Dashboard utilizing ETL processes and advanced Power BI visualizations to analyze workforce metrics.",
    features: ["ETL Processing", "Data Visualization", "Workforce Analytics"],
    image: "/etl-powerbi-1.png",
  },
  {
    id: 5,
    title: "YouTube Content Creation",
    technologies: ["CapCut", "YouTube Analytics", "Video Editing", "Content Strategy"],
    description: "End-to-end video production, editing with CapCut, and channel management for YouTube content, driving audience growth.",
    features: ["Video Editing", "Analytics Tracking", "Audience Engagement"],
    image: "/youtube-capcut-2.png",
  },
  {
    id: 6,
    title: "Java Banking System",
    technologies: ["Java", "Swing", "NetBeans", "MySQL"],
    description: "Desktop banking application developed with Java and NetBeans, featuring secure login, financial transactions, and account management.",
    features: ["User Authentication", "Account Management", "Financial Transactions"],
    image: "/java-banking.png",
  },
  {
    id: 7,
    title: "Professional Trading & Chart Analysis",
    technologies: ["TradingView", "Technical Analysis", "Financial Markets", "Risk Management"],
    description: "Expertise in technical analysis, reading complex charts, and executing professional trading strategies across financial markets.",
    features: ["Technical Analysis", "Chart Reading", "Strategy Execution"],
    image: "/trading.png",
  },
  {
    id: 8,
    title: "3D Spline Frontend Experience",
    technologies: ["Spline", "3D Design", "Frontend", "React"],
    description: "High-end 3D frontend experience created with Spline, featuring interactive 3D elements to enhance user engagement.",
    features: ["Interactive 3D", "High-end Experience", "UI/UX Design"],
    image: "/spline-3d.png",
  }
];

export const CERTIFICATIONS = [
  {
    id: 1,
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    year: "2025"
  },
  {
    id: 2,
    title: "Youth Speak — Maghreb4SDGs Hackathon",
    issuer: "AIESEC Tunisia",
    year: "2024"
  },
  {
    id: 3,
    title: "Entrepreneurship Certificate",
    issuer: "FSEGM Mahdia",
    year: "2025"
  }
];

export const LANGUAGES = [
  { name: "Arabic", level: "Native", percentage: 100 },
  { name: "French", level: "Professional", percentage: 80 },
  { name: "English", level: "Intermediate", percentage: 70 }
];
