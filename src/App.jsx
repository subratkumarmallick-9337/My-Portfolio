
import Globe from "./Globe";
import ContactForm from "./ContactForm";
import { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Computer from "./Computer";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGraduationCap,
  FaBriefcase,
  FaCertificate,
  FaArrowUp,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
  FaExternalLinkAlt,
  FaCode,
  FaCheckCircle,
} from "react-icons/fa";

import {
  SiVite,
  SiGithubactions,
  SiGithubpages,
} from "react-icons/si";

const profile = {
  name: "Subrat Kumar Mallick",
  role: "Frontend Developer",
  email: "subratkumarmalik1234@gmail.com",
  phone: "+91 9337265877",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/subratkumarmallick-9337",
  linkedin: "https://www.linkedin.com/in/subrat-kumar-mallick-693aa9422",
};

const skills = [
  { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
  { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
  { name: "React.js", icon: FaReact, color: "#61dafb" },
  { name: "Vite", icon: SiVite, color: "#a78bfa" },
  { name: "Git", icon: FaGitAlt, color: "#f05032" },
  { name: "GitHub", icon: FaGithub, color: "#94a3b8" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "#2088ff" },
  { name: "GitHub Pages", icon: SiGithubpages, color: "#94a3b8" },
  { name: "VS Code", icon: FaCode, color: "#007acc" },
];

const concepts = [
  "React Hooks",
  "Responsive Design",
  "Component-Based Development",
  "LocalStorage",
  "JavaScript ES6+",
  "CI/CD",
];

const projects = [
  {
    name: "PrepPulse",
    subtitle: "Smart Interview Preparation Platform",
    description:
      "A responsive web application designed to help students and job seekers prepare for technical interviews.",
    features: [
      "100 technical questions across HTML, CSS, JavaScript and React",
      "Search, category and difficulty filters",
      "Bookmarks and pagination",
      "Timed mock interview practice",
      "Dashboard and progress analytics",
      "Persistent data using LocalStorage",
      "Automated builds and deployment using GitHub Actions",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "CSS3",
      "Vite",
      "Lucide React",
    ],
    github: "https://github.com/subratkumarmallick-9337/PrepPulse",
    demo: "https://subratkumarmallick-9337.github.io/PrepPulse/",
  },
  {
    name: "Personal Portfolio",
    subtitle: "Responsive Developer Portfolio",
    description:
      "A modern personal portfolio showcasing my skills, projects, education and professional journey.",
    features: [
      "Responsive user interface",
      "Dark and light theme",
      "Smooth animations",
      "Mobile-friendly navigation",
      "Professional project showcase",
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github: "",
    demo: "",
  },
];

const sections = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];

function SectionTitle({ title, subtitle }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <div className="heading-line" />
    </motion.div>
  );
}

function App() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);

  return (
    <div className={`portfolio ${dark ? "dark-theme" : "light-theme"}`}>

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SM<span>.</span>
        </a>

        <div className={`nav-links ${menu ? "open" : ""}`}>
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section.toLowerCase()}`}
              onClick={() => setMenu(false)}
            >
              {section}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="icon-button"
            aria-label="Toggle theme"
            onClick={() => setDark(!dark)}
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          <button
            className="icon-button menu-button"
            aria-label="Toggle menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      
      {/* HOME */}
<section id="home" className="hero-3d">

  <div className="wave-background">
    {Array.from({ length: 25 }, (_, i) => (
      <div
        key={i}
        className="wave-line"
        style={{
          "--i": i,
        }}
      />
    ))}
  </div>

  <motion.div
    className="hero-3d-content"
    initial={{ opacity: 0, y: -30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <div className="hero-indicator">
      <div className="indicator-dot" />
      <div className="indicator-line" />
    </div>

    <div>
      <div className="available-badge">
        <span /> Available for Work
      </div>

      <h1>
        Hi, I'm <span>Subrat</span>
      </h1>

      <div className="hero-typing">
        <TypeAnimation
          sequence={[
            "Frontend Developer", 2000,
            "React.js Developer", 2000,
            "Creative Web Developer", 2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </div>

      <p className="hero-subtitle">
        I develop modern user interfaces and
        <br />
        interactive web applications.
      </p>

      <div className="hero-social">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
        >
          <FaEnvelope />
        </a>
      </div>
    </div>
  </motion.div>

  <div className="computer-container">
    <Computer />
  </div>

  <a
    href="#about"
    className="scroll-indicator"
    aria-label="Scroll to About"
  >
    <motion.div
      animate={{ y: [0, 15, 0] }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
    />
  </a>

</section>

      {/* ABOUT */}
      <section id="about" className="section">
        <SectionTitle
          title="About Me"
          subtitle="A little about my professional journey"
        />

        <div className="about-card">
          <h3>Who Am I?</h3>

          <p>
            I am a Computer Science and Engineering graduate
            from DRIEMS University, Cuttack, with practical
            experience in React.js and frontend development.
          </p>

          <p>
            Through my MERN stack internship and independently
            developed web applications, I have gained hands-on
            experience in building responsive interfaces,
            reusable components and interactive user experiences.
          </p>

          <p>
            I am currently seeking an entry-level frontend
            developer opportunity where I can contribute my
            skills, learn from experienced professionals and
            grow as a software developer.
          </p>

          <div className="about-tags">
            <span>Frontend Development</span>
            <span>Problem Solving</span>
            <span>Continuous Learning</span>
            <span>Open to Work</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>2026</h3>
            <p>Graduation Year</p>
          </div>

          <div className="stat-card">
            <h3>10+</h3>
            <p>Technologies & Tools</p>
          </div>

          <div className="stat-card">
            <h3>100</h3>
            <p>PrepPulse Questions</p>
          </div>

          <div className="stat-card">
            <h3>2</h3>
            <p>Featured Projects</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -7 }}
            >
              <skill.icon style={{ color: skill.color }} />
              <h3>{skill.name}</h3>
            </motion.div>
          ))}
        </div>

        <div className="concept-card">
          <h3>Core Development Concepts</h3>
          <div className="about-tags">
            {concepts.map((concept) => (
              <span key={concept}>{concept}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <SectionTitle
          title="Featured Projects"
          subtitle="Turning ideas into real-world applications"
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <motion.article
              key={project.name}
              className="project-card"
              whileHover={{ y: -5 }}
            >
              <div className="project-banner">
                <FaCode />
                <h3>{project.name}</h3>
              </div>

              <div className="project-content">
                <small>{project.subtitle}</small>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <h4 className="feature-title">Key Features</h4>

                <ul className="feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <FaCheckCircle />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="technology-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  {project.github && (
                    <a href={project.github}
                      target="_blank" rel="noreferrer">
                      <FaGithub /> Source Code
                    </a>
                  )}

                  {project.demo && (
                    <a href={project.demo}
                      target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <SectionTitle
          title="Internship Experience"
          subtitle="My practical industry exposure"
        />

        <div className="timeline-card">
          <div className="timeline-icon">
            <FaBriefcase />
          </div>

          <div>
            <span className="date-tag">
              May 2026 – August 2026
            </span>

            <h3>Web Developer Intern</h3>
            <h4>PR Webstock (OPC) Pvt. Ltd.</h4>

            <ul className="experience-list">
              <li>
                Contributed to assigned web development projects.
              </li>
              <li>
                Gained practical experience in MERN stack
                development with a focus on React.js.
              </li>
              <li>
                Developed responsive web pages using HTML,
                CSS and JavaScript.
              </li>
              <li>
                Translated design wireframes into structured code.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <SectionTitle
          title="Education"
          subtitle="My academic background"
        />

        <div className="timeline">
          <div className="timeline-card">
            <div className="timeline-icon">
              <FaGraduationCap />
            </div>

            <div>
              <span className="date-tag">
                October 2022 – April 2026
              </span>
              <h3>B.Tech in Computer Science and Engineering</h3>
              <h4>DRIEMS University, Cuttack</h4>
              <p>CGPA: 6.9</p>
            </div>
          </div>

          <div className="timeline-card">
            <div className="timeline-icon">
              <FaGraduationCap />
            </div>

            <div>
              <span className="date-tag">
                August 2020 – July 2022
              </span>
              <h3>Intermediate – Science</h3>
              <h4>Buddha Dev HS School, Jajpur</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section">
        <SectionTitle
          title="Certifications"
          subtitle="Professional learning and achievements"
        />

        <div className="timeline-card">
          <div className="timeline-icon">
            <FaCertificate />
          </div>

          <div>
            <span className="date-tag">
              Issued: 6 August 2026
            </span>
            <h3>Certificate of Appreciation</h3>
            <h4>MERN Stack Internship</h4>
            <p>PR Webstock (OPC) Pvt. Ltd.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">

  <div className="stars-background" aria-hidden="true">
    {Array.from({ length: 80 }, (_, i) => (
      <span
        key={i}
        className="star"
        style={{
          left: `${(i * 37.7) % 100}%`,
          top: `${(i * 23.3) % 100}%`,
          animationDelay: `${i % 7}s`,
          animationDuration: `${3 + (i % 5)}s`,
        }}
      />
    ))}
  </div>
        <SectionTitle
          title="Get In Touch"
          subtitle="Let's connect and build something together"
        />

        <div className="contact-card">
          <h3>Let's Work Together!</h3>

          <p>
            I am actively looking for entry-level frontend
            developer roles and exciting opportunities.
            Feel free to connect with me.
          </p>

          <div className="contact-grid">
            <a href={`mailto:${profile.email}`}
              className="contact-item">
              <FaEnvelope />
              <h4>Email</h4>
              <span>{profile.email}</span>
            </a>

            <a href="tel:+919337265877"
              className="contact-item">
              <FaPhone />
              <h4>Phone</h4>
              <span>{profile.phone}</span>
            </a>

            <a href={profile.linkedin}
              target="_blank" rel="noreferrer"
              className="contact-item">
              <FaLinkedin />
              <h4>LinkedIn</h4>
              <span>Connect with me</span>
            </a>

            <a href={profile.github}
              target="_blank" rel="noreferrer"
              className="contact-item">
              <FaGithub />
              <h4>GitHub</h4>
              <span>Explore my repositories</span>
            </a>
          </div>
        </div>
        <div className="contact-layout">
  <ContactForm />
  <Globe />
</div>
      </section>

      {/* FOOTER */}
      <footer>
        <h3>Subrat Kumar Mallick</h3>
        <p>Frontend Developer | React.js Enthusiast</p>

        <div className="footer-links">
          <a href={profile.github}
            target="_blank" rel="noreferrer"
            aria-label="GitHub">
            <FaGithub />
          </a>

          <a href={profile.linkedin}
            target="_blank" rel="noreferrer"
            aria-label="LinkedIn">
            <FaLinkedin />
          </a>

          <a href={`mailto:${profile.email}`}
            aria-label="Email">
            <FaEnvelope />
          </a>
        </div>

        <p>
          © {new Date().getFullYear()} {profile.name}.
          All rights reserved.
        </p>

        <p>Designed & Built with React.js</p>
      </footer>

      <a href="#home" className="back-to-top"
        aria-label="Back to top">
        <FaArrowUp />
      </a>
    </div>
  );
}

export default App;
