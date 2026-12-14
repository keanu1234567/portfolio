import { card, CardTitle } from "@/components/ui";
import ToolsStrip from "@/components/ToolsStrip";
import SkillsChart from "@/components/SkillsChart";
import AgileCycle from "@/components/AgileCycle";
import Reveal from "@/components/Reveal";
import { skills, education } from "@/lib/data";
import { FiUser, FiInfo, FiBarChart2, FiRefreshCw, FiBriefcase } from "react-icons/fi";

export const metadata = {
  title: "About",
  description:
    "About Keanu James Grecia, a Junior Full-Stack Web Developer and Information Technology graduate of Davao Oriental State University.",
  alternates: { canonical: "/about" },
};

const paragraphs = [
  "I'm Keanu James Grecia, a Junior Full-Stack Web Developer passionate about building functional, user-friendly, and innovative digital solutions. I enjoy transforming ideas into reality through technology, combining creativity and technical skills to develop applications and systems that provide meaningful solutions to real-world problems.",
  "I hold a Bachelor of Science in Information Technology degree from Davao Oriental State University. Throughout my academic journey, I developed a strong foundation in web development, database management, system development, programming, and UI/UX design. I have worked on various academic and personal projects that allowed me to apply my knowledge, strengthen my problem-solving abilities, and gain practical experience in developing digital solutions.",
  "One of my featured projects is HamiTour, an interactive 360° virtual tour of Mt. Hamiguitan Range Wildlife Sanctuary, developed using React, Three.js, and Firebase. This project allowed me to explore interactive web technologies, 3D environments, and database integration while creating an engaging digital experience that promotes the beauty and importance of environmental conservation.",
  "Beyond web development, I also have an interest in UI/UX design, system development, and database-driven applications. I enjoy working on both the front end and back end of applications, from designing intuitive user interfaces to developing functional features and managing data. I believe that a great application is not only about how it looks but also about how efficiently it works and how effectively it addresses users' needs.",
  "I'm currently seeking opportunities as a Junior Web Developer, Junior Full-Stack Developer, or Software Developer, where I can contribute my skills, collaborate with other developers, and gain valuable experience working on real-world projects. I'm particularly interested in building responsive websites, interactive web applications, and practical systems that improve workflows and user experiences.",
  "I consider myself a continuous learner who is always willing to explore new technologies, improve existing skills, and take on challenges that help me grow professionally. My goal is to become a well-rounded developer who can turn ideas into reliable, scalable, and meaningful digital solutions.",
];

const roles = ["Junior Web Developer", "Junior Full-Stack Developer", "Software Developer"];

// EDIT THESE: put your two real work experiences here (newest first).
const experience = [
  {
    role: "IT Support/Intern",
    company: "SPLACE BPO",
    period: "March 2026 - May 2026",
    location: "Davao City, Philippines",
    points: [
      "IT Technical Support – Assisted with technical concerns, troubleshooting, and basic IT-related tasks.",
      "Technical Problem-Solving – Developed the ability to identify technical issues and apply appropriate solutions.",
      "Computer Hardware and Software – Gained practical experience working with computer systems, software, and troubleshooting.",
      "Network Services – Gained hands-on experience in network administration, including firewall configuration, VLAN setup, and creation and management of user accounts for call center agents."
    ],
  },
  {
    role: "IT Support/System Developer",
    company: "MUNICIPAL CIVIL REGISTRY",
    period: "June 2026 - September 2026",
    location: "Tarragona, Philippines",
    points: [
      "Technical Support - Troubleshooting computer related problems in the office.",
      "Data Entry - Performed accurate data entry and encoding of birth, death, and marriage certificate records to ensure organized and accessible digital documentation.",
      "System Development - Developed a centralized document management system for storing and organizing birth, death, and marriage records, enabling efficient retrieval, viewing, and printing of documents upon client request."
    ],
  },
];

export default function AboutPage() {
  const edu = education[0];

  const facts = [
    { label: "Role", value: "Junior Full-Stack Web Developer" },
    { label: "Education", value: `${edu.course}, ${edu.school}` },
    { label: "Methodology", value: "Agile development" },
  ];

  return (
    <section>
      <Reveal>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">About Me</h1>
        <p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">
          Who I am, what I build, and how I work.
        </p>
      </Reveal>

      <Reveal delay={100} className="mt-8">
        <ToolsStrip />
      </Reveal>

      {/* ABOUT TEXT + QUICK FACTS */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className={`${card} h-full p-6 sm:p-8`}>
            <CardTitle icon={<FiUser />}>Who I Am</CardTitle>
            <div className="mt-4 space-y-4 text-stone-600 dark:text-stone-400">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className={`${card} h-full p-6`}>
            <CardTitle icon={<FiInfo />}>Quick Facts</CardTitle>
            <dl className="mt-4 space-y-3 text-sm">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl border border-stone-200 bg-white/60 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-orange-500 dark:border-white/10 dark:bg-white/5"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-widest text-stone-500">{f.label}</dt>
                  <dd className="mt-0.5 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-widest text-stone-500">
              Looking for?
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {roles.map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium transition hover:border-orange-500 hover:text-orange-500 dark:border-white/10 dark:bg-white/5"
                >
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* WORK EXPERIENCE */}
      <Reveal className="mt-6">
        <div className={`${card} p-6 sm:p-8`}>
          <CardTitle icon={<FiBriefcase />}>Work Experience</CardTitle>

          <ol className="relative mt-6 border-l-2 border-orange-500/30 pl-6 sm:pl-8">
            {experience.map((job, i) => (
              <li key={job.role + job.company} className={i < experience.length - 1 ? "pb-8" : ""}>
                {/* timeline dot */}
                <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-4 border-[#F4F4ED] bg-orange-500 dark:border-stone-950" />

                <div className="rounded-2xl border border-stone-200 bg-white/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-orange-500 dark:border-white/10 dark:bg-white/5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">{job.role}</h3>
                      <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                        {job.company}
                      </p>
                    </div>
                    <span className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-semibold dark:border-white/10 dark:bg-white/5">
                      {job.period}
                    </span>
                  </div>

                  {job.location && (
                    <p className="mt-1 text-xs text-stone-500">{job.location}</p>
                  )}

                  <ul className="mt-3 space-y-1.5 text-sm text-stone-600 dark:text-stone-400">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* SKILLS */}
      <Reveal className="mt-6">
        <div className={`${card} p-6 sm:p-8`}>
          <CardTitle icon={<FiBarChart2 />}>Skills</CardTitle>
          <SkillsChart skills={skills} />
        </div>
      </Reveal>

      {/* METHODOLOGY */}
      <Reveal className="mt-6">
        <div className={`${card} p-6 sm:p-8`}>
          <CardTitle icon={<FiRefreshCw />}>Methodology</CardTitle>
          <p className="mt-3 max-w-3xl text-stone-600 dark:text-stone-400">
            I use <span className="font-semibold text-stone-900 dark:text-stone-100">Agile development</span>:
            building in short iterations, getting feedback early and improving
            continuously. Click a step to see how I work through each stage.
          </p>
          <AgileCycle />
        </div>
      </Reveal>
    </section>
  );
}