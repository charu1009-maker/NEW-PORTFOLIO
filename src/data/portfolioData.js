// ---------------------------------------------------------------------------
// CENTRAL DATA FILE
// Every page reads from this file. To update your portfolio later
// (new project, new certificate, new skill, etc.) you only need to edit
// the objects/arrays below — you do NOT need to touch any component or
// page file.
// ---------------------------------------------------------------------------

export const profile = {
  name: "K.S. Charumathi",
  initials: "KSC",
  title:
    "Computer Science Student | Full-Stack Developer | AI & IoT Enthusiast",
  tagline: "Learn. Build. Lead",
  location: "Cuddalore, Tamil Nadu",
  email: "charumathi10906@gmail.com",
  phone: "7395870377",
  resumeUrl: "/Charumathi_Resume.pdf",
  intro:
    "I'm a Computer Science & Engineering student who learns by building — web platforms, AI-assisted systems and IoT safety devices — and I run technology workshops for students under GROVEXA.",
};

export const socials = {
  github: "https://github.com/charu1009-maker",
  linkedin: "https://www.linkedin.com/in/charumathi-k-s-874809318",
  email: `mailto:${profile.email}`,
};

// ---------------------------------------------------------------------------
// EDUCATION
// ---------------------------------------------------------------------------
export const education = [
  {
    id: "edu-college",
    degree: "Bachelor of Engineering, Computer Science & Engineering",
    institution: "IFET College of Engineering",
    location: "Villupuram",
    duration: "2024 – 2028",
    note: "Currently pursuing",
  },
  {
    id: "edu-school",
    degree: "Higher Secondary School",
    institution: "St. Mary's Matriculation Higher Secondary School",
    location: "Cuddalore",
    duration: "Completed 2024",
    note: null,
  },
];

// ---------------------------------------------------------------------------
// EXPERIENCE / INTERNSHIPS
// ---------------------------------------------------------------------------
export const experience = [
  {
    id: "exp-mindfulai",
    company: "MindFulAI Technologies Pvt. Ltd.",
    role: "Full-Stack Developer Intern",
    duration: "15 Days",
    location: "Coimbatore",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    responsibilities: [
      "Recreated the official MindFulAI website with a focus on responsive UI and clean design.",
      "Gained hands-on experience in full-stack development workflows and version control with Git/GitHub.",
    ],
    certificateUrl: null,
  },
  {
    id: "exp-codealpha",
    company: "CodeAlpha",
    role: "Frontend Developer Intern",
    duration: "30 Days",
    location: null,
    technologies: ["HTML", "CSS", "JavaScript"],
    responsibilities: [
      "Developed responsive frontend components using HTML, CSS and JavaScript.",
      "Worked on real-world UI tasks and mini-projects assigned during the internship.",
    ],
    certificateUrl: null,
  },
];

// ---------------------------------------------------------------------------
// PROJECTS
// categories used for filtering: Web, AI, IoT, Full Stack
// ---------------------------------------------------------------------------
export const projectCategories = ["All", "Full Stack", "IoT", "AI", "Web"];

export const projects = [
  {
    id: "smart-pds",
    name: "Smart PDS Token Distribution System",
    category: "Full Stack",
    shortDescription:
      "A digital PDS solution that streamlines token distribution and beneficiary verification, reducing waiting time and improving transparency.",
    problem:
      "Public Distribution System queues rely on manual token handling, which is slow and hard to verify.",
    solution:
      "A digital token and QR-based verification flow with OTP fallback gives beneficiaries a faster, auditable way to collect rations.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "QR Code",
      "OTP",
    ],
    features: [
      "Digital token generation",
      "QR-based verification",
      "OTP fallback authentication",
      "Beneficiary management",
      "Tamil SMS notifications",
    ],
    github: null,
    demo: null,
  },
  {
    id: "iot-alcohol-detection",
    name: "IoT-Based Alcohol Detection & Vehicle Control",
    category: "IoT",
    shortDescription:
      "An IoT safety system that detects alcohol levels and prevents vehicle ignition when alcohol is detected, with real-time alerts and location tracking.",
    problem:
      "Drunk driving remains a major cause of road accidents, and there is often no automatic safeguard at the point of ignition.",
    solution:
      "An MQ-3 sensor checks alcohol levels before the engine can start; if alcohol is detected, the relay locks ignition while GPS/GSM modules alert contacts with the vehicle's location.",
    technologies: [
      "ESP32",
      "MQ-3 Sensor",
      "GPS",
      "GSM",
      "Relay",
      "LCD",
      "Buzzer",
    ],
    features: [
      "Alcohol detection",
      "Automatic engine lock",
      "GPS location tracking",
      "GSM-based alerts",
      "Real-time LCD and buzzer indication",
    ],
    github: null,
    demo: null,
  },
  {
    id: "ai-procurement-erp",
    name: "AI-Powered Procurement ERP System",
    category: "AI",
    shortDescription:
      "An intelligent procurement management system designed to automate purchasing workflows and support data-driven procurement decisions.",
    problem:
      "Manual procurement workflows make it hard for teams to track vendors, purchases and spending patterns in one place.",
    solution:
      "A centralized ERP automates purchase workflows and vendor management, with AI-assisted analysis surfacing insights for better decisions.",
    technologies: ["React", "Node.js", "FastAPI", "Python", "MongoDB"],
    features: [
      "Procurement management",
      "Vendor management",
      "Purchase workflow automation",
      "AI-assisted analysis",
      "Centralized data management",
    ],
    github: null,
    demo: null,
  },
  {
    id: "music-player",
    name: "Music Player",
    category: "Web",
    shortDescription:
      "A modern web-based music player providing an interactive interface for playing and managing songs with smooth playback controls.",
    problem:
      "Listeners want a lightweight, distraction-free player they can run straight in the browser.",
    solution:
      "A responsive player built with vanilla JavaScript handles playback, navigation and playlist management with a clean interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Play/pause controls",
      "Song navigation",
      "Progress bar",
      "Volume control",
      "Playlist management",
      "Responsive UI",
    ],
    github: null,
    demo: null,
  },
  {
    id: "lost-and-found",
    name: "Lost & Found Portal",
    category: "Full Stack",
    shortDescription:
      "A web-based platform that helps users report lost and found items and identify potential matches using similarity-based comparison.",
    problem:
      "Lost and found reports on campuses are usually scattered across notice boards and group chats, making matches slow and unreliable.",
    solution:
      "A dedicated portal lets users report lost or found items and view similarity-based matches, with authentication and a dashboard to manage listings.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "EJS",
    ],
    features: [
      "Lost item reporting",
      "Found item reporting",
      "User authentication",
      "Item search and management",
      "Similarity-based matching",
      "Dashboard",
    ],
    github: null,
    demo: null,
  },
];

// ---------------------------------------------------------------------------
// SKILLS
// ---------------------------------------------------------------------------
export const skills = {
  Programming: ["Python", "Java", "C", "JavaScript"],
  Frontend: ["HTML", "CSS", "JavaScript", "React"],
  Backend: ["Node.js", "Express", "FastAPI"],
  Database: ["MongoDB", "MySQL", "SQLite"],
  Tools: ["Git", "GitHub", "VS Code"],
  Deployment: ["Netlify", "Vercel", "Render"],
  "IoT / Hardware": ["ESP32", "Arduino", "Sensors"],
};

// ---------------------------------------------------------------------------
// CERTIFICATIONS
// ---------------------------------------------------------------------------
export const certifications = [
  {
    id: "cert-python",
    name: "Completion of Python",
    organization: "Reliance Foundation",
    fileUrl: null,
  },
  {
    id: "cert-ccna",
    name: "Introduction to CCNA",
    organization: "CISCO",
    fileUrl: null,
  },
  {
    id: "cert-msweb",
    name: "Web Development",
    organization: "Microsoft",
    fileUrl: null,
  },
];

// ---------------------------------------------------------------------------
// ABOUT PAGE CONTENT
// ---------------------------------------------------------------------------
export const about = {
  background:
    "I am a Computer Science and Engineering student passionate about building practical technology solutions. I have hands-on experience developing web applications, AI-based systems, IoT projects, and full-stack applications through academic projects, internships, and self-driven learning.",
  interests:
    "Full-Stack Development, Artificial Intelligence, Machine Learning, Web Development, IoT, Cloud Technologies, Automation, and emerging technologies.",
  goal: "To build a strong career as a Full-Stack Developer and AI-focused technology professional, while gaining industry experience through internships, real-world projects and continuous learning.",
  enjoys:
    "I enjoy building practical applications that solve real-world problems — especially web platforms, AI-powered systems, automation solutions, IoT projects, and technology solutions that improve everyday processes.",
  whyTech:
    "Technology gives me the ability to turn ideas into practical solutions. I enjoy learning how different technologies work together and using them to solve problems creatively and efficiently.",
  longTermGoal:
    "My long-term goal is to become a skilled technology professional who builds impactful products and solutions, contributes to innovative projects, and eventually develops and leads technology initiatives that create meaningful value for people and organizations.",
  strengths: [
    "Quick learning",
    "Adaptability",
    "Team collaboration",
    "Creativity",
    "Practical implementation",
    "Willingness to learn new technologies",
    "Project development",
    "Communication",
    "Continuous improvement",
  ],
};

export const focusAreas = [
  {
    title: "Full-Stack Development",
    description:
      "Building end-to-end web applications with React, Node.js and MongoDB.",
  },
  {
    title: "AI & Emerging Technologies",
    description:
      "Exploring AI-assisted features and automation inside real applications.",
  },
  {
    title: "IoT & Hardware",
    description:
      "Prototyping sensor-driven safety and automation systems with ESP32 and Arduino.",
  },
  {
    title: "Project Development",
    description:
      "Taking projects from a real problem statement to a working solution.",
  },
  {
    title: "Technical Workshops",
    description:
      "Conducting hands-on technology sessions for students through GROVEXA.",
  },
  {
    title: "Career Guidance",
    description:
      "Helping students navigate early tech careers, internships and skill-building.",
  },
];

// ---------------------------------------------------------------------------
// WORKSHOPS (GROVEXA)
// ---------------------------------------------------------------------------
export const workshop = {
  brand: "GROVEXA",
  tagline: "Growth + Experience + Achievement",
  headline: "Technology Workshops & Career Guidance",
  topics: [
    "AI",
    "Generative AI",
    "Python",
    "Web Development",
    "IoT / Arduino",
    "Career Guidance",
  ],
  audience: ["School Students"],
  formats: ["One Day", "Half Day", "Multi-Day", "Custom"],
  includes: [
    "Live demonstrations",
    "Hands-on activities",
    "Mini projects",
    "Career guidance",
    "Interactive learning",
    "Q&A",
  ],
  whyChoose: [
    {
      title: "Hands-On Learning",
      description:
        "Every session pairs a concept with something students build themselves.",
    },
    {
      title: "Practical Exposure",
      description:
        "Real tools and workflows, not just slides — the same ones used in actual projects.",
    },
    {
      title: "Real-World Projects",
      description:
        "Mini projects modeled on genuine problems, not toy examples.",
    },
    {
      title: "Student-Friendly Teaching",
      description:
        "Concepts explained step-by-step, at a pace that keeps beginners with the group.",
    },
    {
      title: "Career Awareness",
      description:
        "Honest guidance on skills, internships and next steps in a tech career.",
    },
    {
      title: "Emerging Technologies",
      description:
        "Coverage of AI, generative AI and IoT alongside core web development.",
    },
  ],
  contactEmail: profile.email,
  contactPhone: profile.phone,
};

// ---------------------------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------------------------
export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Education", path: "/education" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Skills", path: "/skills" },
  { label: "Certifications", path: "/certifications" },
  { label: "Workshops", path: "/workshops" },
  { label: "Resume", path: "/resume" },
  { label: "Contact", path: "/contact" },
];
