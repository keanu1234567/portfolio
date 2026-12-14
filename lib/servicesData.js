import {
  FiMonitor,
  FiLayers,
  FiServer,
  FiDatabase,
  FiLayout,
  FiBox,
  FiGitBranch,
  FiSearch,
  FiPenTool,
  FiCode,
  FiCheckCircle,
  FiUploadCloud,
} from "react-icons/fi";

export const services = [
  {
    title: "Web Development",
    Icon: FiMonitor,
    tagline: "Building responsive websites that bring your ideas to life.",
    description:
      "I develop modern, responsive, and user-friendly websites designed to provide seamless experiences across desktops, tablets, and mobile devices. Whether it's a personal portfolio, business website, or interactive web application, I focus on creating clean interfaces with functional features.",
    offers: [
      "Responsive website development",
      "Frontend development and interactive interfaces",
      "React.js-based web applications",
      "Website layout and component development",
      "Website maintenance and improvements",
      "Frontend and backend integration",
    ],
    metaLabel: "Technologies",
    meta: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React.js", "Next.js", "PHP", "Laravel"],
  },
  {
    title: "Full-Stack Web Development",
    Icon: FiLayers,
    tagline: "Developing complete web solutions from frontend to backend.",
    description:
      "I work on both the client-side and server-side of web applications, connecting intuitive user interfaces with functional backend processes and database operations. My goal is to build applications where every component works together to provide a smooth and efficient user experience.",
    offers: [
      "Frontend and backend development",
      "Database integration",
      "User authentication and data handling",
      "CRUD functionality",
      "API integration and application connectivity",
      "Dynamic and database-driven web applications",
    ],
    metaLabel: "Technologies",
    meta: ["React.js", "Next.js", "Tailwind CSS", "JavaScript", "PHP", "Laravel", "Firebase", "Cloud Firestore"],
  },
  {
    title: "System Development",
    Icon: FiServer,
    tagline: "Creating practical systems that simplify processes and improve efficiency.",
    description:
      "I develop customized information systems designed to address specific organizational or business needs. I focus on building solutions that organize information, automate repetitive tasks, and make everyday operations more manageable.",
    offers: [
      "Custom management systems",
      "Information and record management systems",
      "Borrowing and reservation systems",
      "Digital forms and data processing",
      "Administrative dashboards",
      "System functionality and workflow development",
    ],
    metaLabel: "Core capabilities",
    meta: [
      "System analysis",
      "Requirements gathering",
      "Database design",
      "CRUD operations",
      "Software testing",
    ],
  },
  {
    title: "Database Management & Integration",
    Icon: FiDatabase,
    tagline: "Organizing information into structured and accessible databases.",
    description:
      "I provide database-related development services focused on storing, managing, retrieving, and maintaining application data. I work with database technologies to ensure that information is properly organized and integrated into web applications and information systems.",
    offers: [
      "Database design and structuring",
      "Database integration with web applications",
      "Data storage and retrieval",
      "CRUD operations",
      "Database-driven functionality",
      "Basic database maintenance and troubleshooting",
    ],
    metaLabel: "Technologies",
    meta: ["Firebase", "Cloud Firestore"],
    note: "And other database technologies depending on project requirements.",
  },
  {
    title: "UI/UX & Website Interface Design",
    Icon: FiLayout,
    tagline: "Designing interfaces that balance visual appeal and usability.",
    description:
      "I create clean, organized, and visually engaging website interfaces with attention to layout, consistency, and user experience. I aim to make digital products easy to navigate while maintaining a design that reflects the purpose and identity of the project.",
    offers: [
      "Website interface design",
      "Dashboard and admin panel layouts",
      "Website visual improvements",
      "Color, typography, and layout selection",
      "Responsive interface planning",
      "Design implementation into functional web pages",
    ],
    metaLabel: "Focus",
    meta: ["Clean layouts", "Visual consistency", "Accessibility", "User-friendly navigation"],
  },
  {
    title: "Interactive Web & 3D Experiences",
    Icon: FiBox,
    tagline: "Bringing websites beyond static content through interactive technology.",
    description:
      "I have experience exploring interactive web technologies, including 3D environments and 360-degree virtual experiences. Through projects such as HamiTour, I developed an understanding of how interactive elements can make websites more engaging and immersive.",
    offers: [
      "Interactive website elements",
      "3D web environments",
      "360-degree virtual tour experiences",
      "Interactive markers and navigation",
      "3D model integration",
      "Multimedia and panoramic content integration",
    ],
    metaLabel: "Technologies",
    meta: ["Three.js", "React Three Fiber", "PANOLENS.js", "React.js"],
  },
  {
    title: "Website Deployment & Version Control",
    Icon: FiGitBranch,
    tagline: "Taking projects from development to deployment.",
    description:
      "I can assist with preparing websites for deployment, managing source code, and maintaining development workflows. I use version control tools to organize project changes and support a more structured development process.",
    offers: [
      "Website deployment",
      "Git repository management",
      "Source code version control",
      "GitHub repository setup and management",
      "Basic deployment troubleshooting",
      "Website updates and improvements",
    ],
    metaLabel: "Tools",
    meta: ["Git", "GitHub", "Vercel"],
  },
];

export const approach = [
  {
    title: "Understanding Requirements",
    Icon: FiSearch,
    text: "Identifying project objectives, user needs, and the features required.",
  },
  {
    title: "Planning & Design",
    Icon: FiPenTool,
    text: "Organizing the structure, functionality, database requirements, and interface layout.",
  },
  {
    title: "Development",
    Icon: FiCode,
    text: "Turning the planned design into a working website or application using suitable technologies.",
  },
  {
    title: "Testing & Refinement",
    Icon: FiCheckCircle,
    text: "Checking functionality, identifying issues, and improving the overall user experience.",
  },
  {
    title: "Deployment & Delivery",
    Icon: FiUploadCloud,
    text: "Preparing the completed project for deployment and making it accessible to its intended users.",
  },
];