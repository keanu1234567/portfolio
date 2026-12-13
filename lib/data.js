export const tools = [
  "Next.js",
  "React",
  "Laravel",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Three.js",
  "React Three Fiber",
  "React Three Drei",
  "PANOLENS.js",
  "Firebase",
  "Firestore",
  "Supabase",
  "GitHub",
  "Vercel",
  "VS Code",
  "Claude",
  "C++",
  "Java",
  "MySQL",
];

export const skills = [
  {
    name: "Web Development",
    level: 95,
    detail: "Building responsive, fast websites and web apps from design to deployment.",
    tools: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Laravel", "Three.js", "Vercel"],
  },
  {
    name: "System Development",
    level: 90,
    detail: "Designing and building complete systems, from requirements to a working application.",
    tools: ["Java", "C++", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    name: "Database Management",
    level: 85,
    detail: "Designing databases, writing queries and keeping data organized and secure.",
    tools: ["MySQL", "Firestore/Firebase", "Supabase"],
  },
  {
    name: "UI/UX Design",
    level: 85,
    detail: "Designing clean, user-friendly interfaces that are easy to understand and use.",
    tools: ["HTML5", "CSS3", "Tailwind CSS", "Canva", "Adobe Photoshop", "Figma"],
  },
];

// Must stay ABOVE "projects", because projects uses it
export const hamitourShots = [
  { src: "/hamitour/hamitour1.png", alt: "HamiTour home page", caption: "Home page" },
  { src: "/hamitour/hamitour2.png", alt: "HamiTour 3D map", caption: "3D Map" },
  { src: "/hamitour/hamitour3.png", alt: "HamiTour 360 panorama view", caption: "360 panorama view" },
  { src: "/hamitour/hamitour4.png", alt: "HamiTour 3D models of unique species", caption: "3D models of unique species" },
];

export const projects = [
  {
    title: "HamiTour",
    featured: true,
    status: "Live",
    category: "Web App · 360° Virtual Tour",
    role: "Developer",
    year: "2026",
    text: "HamiTour is an interactive virtual tour system designed to bring the wonders of Mt. Hamiguitan to anyone, anywhere. Through immersive 360° panoramas and educational content, HamiTour allows students, tourists, and researchers to explore the protected mountain virtually while learning about its biodiversity and conservation efforts.",
    tags: ["React.js", "JavaScript", "Firebase/Firestore", "Three.js", "PANOLENS.js", "Vercel"],
    video: "/hamitour.mp4",
    live: "https://hamitour.vercel.app/",
    shots: hamitourShots,
  },
  {
    title: "Project Two",
    status: "Coming soon",
    category: "Category",
    role: "Your role",
    year: "Year",
    text: "A short description of your next project: the problem it solves, who it's for and what you built.",
    tags: ["Next.js", "Tailwind CSS", "MySQL"],
    live: "",
    shots: [],
  },
  {
    title: "Project Three",
    status: "Coming soon",
    category: "Category",
    role: "Your role",
    year: "Year",
    text: "A short description of your next project: the problem it solves, who it's for and what you built.",
    tags: ["Laravel", "Java", "Firebase"],
    live: "",
    shots: [],
  },
];

export const services = [
  "Portfolio and business websites",
  "Web apps and dashboards",
  "Landing pages",
  "Website fixes and upgrades",
  "SEO and speed improvements",
];

export const education = [
  { course: "Bachelor of Science in Information Technology", school: "Davao Oriental State University", year: "2026" },
];