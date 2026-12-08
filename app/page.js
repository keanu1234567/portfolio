const siteUrl = "https://Keanu James Grecia.app";

const skills = ["Skill 1", "Skill 2", "Skill 3", "Skill 4"];

const projects = [
  { title: "Project One", text: "What it does, your role and the tools used." },
  { title: "Project Two", text: "What it does, your role and the tools used." },
  { title: "Project Three", text: "What it does, your role and the tools used." },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Your Name",
    jobTitle: "Your Job Title",
    url: siteUrl,
    email: "mailto:you@example.com",
    sameAs: [
      "https://github.com/your-username",
      "https://www.linkedin.com/in/your-username",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        <a className="logo" href="#home">Your Name</a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <p>Hello, I&apos;m</p>
          <h1>Your Name</h1>
          <h2>Your Job Title</h2>
          <p>One sentence about what you do and the role you want.</p>
          <a className="button" href="#projects">View my work</a>
        </section>

        <section id="about">
          <h2>About Me</h2>
          <p>Your background, strengths and career goal.</p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <ul className="tags">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>Experience and Education</h2>
          <h3>Position, Company</h3>
          <p>Year to Year. Duties and achievements.</p>
          <h3>Course, School</h3>
          <p>Year graduated.</p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Email: <a href="mailto:you@example.com">you@example.com</a></p>
          <p>GitHub: <a href="https://github.com/your-username">github.com/your-username</a></p>
        </section>
      </main>

      <footer>&copy; {new Date().getFullYear()} Your Name</footer>
    </>
  );
}