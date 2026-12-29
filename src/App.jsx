import React, { useState } from "react";
import ParticleBackground from "./ParticleBackground";
import { motion } from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  PanelsTopLeft,
  Code2,
  CodeXml,
  ShieldCheck,
  Database,
  Layers3,
  Server,
  Wrench,
  Blocks,
  Braces,
  Menu,
  CloudCog,
  X,
  Download,
  BriefcaseBusiness,
  GraduationCap,
  ExternalLink,
  Sparkles,
  Users,
  ChefHat,
} from "lucide-react";

const profile = {
  name: "Seema Rani",
  role: "Full Stack Developer",
  location: "Araria, Bihar · Open to relocation",
  email: "seemaararia@gmail.com", // Replace with your professional email
  linkedin: "https://linkedin.com/in/seema-rani-a2a02417b",
  github: "https://github.com/simsamsie",
};

const skills = [
  {
    title: "Programming Languages",
    icon: CodeXml,
    items: ["Java", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    icon: Server,
    items: [
      "Core Java",
      "Java 8+ / 17 / 21",
      "Spring Framework",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Spring Security",
      "Hibernate",
      "JPA",
      "REST API Development",
      "Microservices",
      "JWT",
      "Session-based Authentication",
      "BCrypt Password Hashing",
    ],
  },
  {
    title: "Frontend Development",
    icon: PanelsTopLeft,
    items: [
      "Angular",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "REST API Integration",
    ],
  },
  {
    title: "Database",
    icon: Database,
    items: [
      "MySQL",
      "PostgreSQL",
      "SQL",
      "Spring Data JPA Queries",
      "Database Integration",
      "Query Optimization",
    ],
  },
  {
    title: "Libraries & Developer Tools",
    icon: Blocks,
    items: [
      "Maven",
      "Git",
      "Postman",
      "Apache POI",
      "Apache Tika",
      "Apache PDFBox",
    ],
  },
  {
    title: "Platforms & Deployement",
    icon: CloudCog,
    items: [
      "Apache Tomcat",
      "AWS Console Deployment",
      "AWS SES",
      "Oracle Cloud Infrastructure (OCI)",
      "PuTTY",
      "Agile / Scrum",
      "Debugging & Troubleshooting",
      "Application Modernization",
    ],
  },
];

const experiences = [
  {
    company: "Ivory Solution's · IvoryHunt",
    role: "Java Backend Developer",
    period: "Apr 2026 — Present",
    location: "Freelance - Remote",
    points: [
      "Develop and maintain RESTful APIs using Java, Spring Boot, Spring MVC, and Spring Data JPA for recruitment and job-management workflows.",
      "Build backend modules for job profiles, candidate management, recruiter operations, and application status tracking.",
      "Implement role-based access control and organization-level workflows for Admin, Customer, Vendor, Recruiter, and Job Seeker roles.",
      "Design customer, vendor, and recruiter mapping workflows with configurable approval limits and access restrictions.",
      "Develop dynamic candidate-search APIs with filters for skills, experience, location, salary, work mode, and availability, using JPA Specifications, pagination, and sorting.",
      "Integrate Apache POI to support bulk Excel imports with data validation and preview functionality.",
      "Strengthen document security by validating PDF, DOC, and DOCX uploads using Apache Tika and PDFBox.",
      "Implement session-based authentication, BCrypt password hashing, and inactivity-based session handling.",
      "Contribute to backend modernization from Java 17 and Spring Boot 2.7 to Java 21 and Spring Boot 4.1.",
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Java Full Stack Developer",
    period: "Jun 2023 — Jul 2024",
    location: "Pune, India",
    points: [
      "Developed and maintained enterprise application features using Java, Spring Boot, and Spring MVC.",
      "Designed and integrated REST APIs to connect backend services with existing Angular frontend screens.",
      "Implemented database operations using Hibernate, Spring Data JPA, and SQL, including entity mapping and query development.",
      "Enhanced existing Angular screens by modifying UI elements and integrating backend functionality.",
      "Investigated and resolved application defects through debugging, testing, and cross-layer troubleshooting.",
      "Participated in code reviews, application maintenance, and Agile ceremonies, collaborating with cross-functional teams to deliver sprint tasks.",
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Java Full Stack Developer Trainee · Internship",
    period: "Feb 2023 — May 2023",
    location: "Pune, India",
    points: [
      "Built foundational development skills through practical assignments involving Java, Spring Boot, Angular, and SQL.",
      "Practiced REST API development, client-server communication, and database integration.",
      "Worked with HTML, CSS, JavaScript, and Angular to understand frontend application workflows.",
      "Applied object-oriented programming, debugging, and software development fundamentals in training assignments.",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "IvoryHunt",
    icon: Users,
    type: "Recruitment platform · Backend development",
    link: "https://ivoryhunt.com",
    description:
      "Contributed to the backend development of a recruitment platform that streamlines candidate management, job-profile workflows, recruiter operations, and organization-level access. Implemented REST APIs, dynamic candidate search, role-based access, secure document handling, and bulk Excel processing.",
    stack: [
      "Java 21",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "Apache POI",
      "Spring Security",
    ],
    featured: true,
  },
  {
    number: "02",
    name: "Claim Management System",
    icon: ShieldCheck,
    link: "https://github.com/simsamsie/claim-management-system",
    type: "Enterprise application · Full stack",
    description:
      "Worked on an insurance claim-management application designed to support claim-related business workflows. Contributed to backend services and integrated application functionality with an Angular frontend.",
    stack: ["Java", "Spring Boot", "Angular", "MySQL", "Microservices"],
  },
  {
    number: "03",
    name: "Recipe Web Application",
    icon: ChefHat,
    link: "https://github.com/simsamsie/recipe-web-application",
    type: "Frontend application",
    description:
      "Developed an Angular-based web application that enables users to explore and share recipes through a responsive and user-friendly interface.",
    stack: ["Angular", "TypeScript", "HTML", "CSS"],
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 22,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"> {eyebrow}</span>
      <h2> {title}</h2> {note && <p> {note}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <ParticleBackground />
      <div className="site-shell">
        {" "}
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />{" "}
        <header className="topbar">
          {" "}
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">S</span>
            <span className="brand-name">
              S.<span className="brand-dot">R</span>
            </span>
          </a>{" "}
          <button
            className="mobile-menu"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {" "}
            {menuOpen ? <X /> : <Menu />}
          </button>{" "}
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {" "}
            {nav.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {" "}
                {label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let's talk <ArrowUpRight size={15} />
            </a>
          </nav>{" "}
        </header>{" "}
        <main>
          {" "}
          <section className="hero section-wrap" id="home">
            {" "}
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              {" "}
              <div className="availability">
                <span className="pulse" /> Open to new opportunities
              </div>
              <p className="hero-kicker">Hello, I'm</p>
              <h1>
                Seema Rani<span className="accent">.</span>
              </h1>
              <p className="hero-role">Full Stack Developer</p>
              <h2>
                I build{" "}
                <span className="gradient-text">full-stack applications</span>{" "}
                with a strong focus on backend engineering.
              </h2>
              <p className="hero-description">
                Full Stack Developer with hands-on experience building web
                applications using Java, Spring Boot, Angular, and relational
                databases. I specialize in backend engineering, REST API
                development, business logic, database integration, and secure
                application workflows. I also bring experience in frontend
                integration and delivering end-to-end application solutions.
              </p>
              <div className="hero-specialization">
                <span>Java & Spring Boot</span>
                <span className="specialization-divider">|</span>
                <span>Backend Engineering</span>
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <ArrowRight size={17} />
                </a>

                <a className="button button-ghost" href="#contact">
                  Get in touch <ArrowUpRight size={17} />
                </a>
              </div>
              {/* <a
                className="button button-ghost"
                href="/Seema_Rani_Resume.pdf"
                download="Seema_Rani_Resume.pdf"
              >
                <Download size={17} />
                Download Resume
              </a> */}
              <div className="hero-meta">
                <span>
                  <MapPin size={15} /> {profile.location}
                </span>
                <span className="meta-divider" />
                <span>Java · Spring Boot · Angular · MySQL</span>
              </div>{" "}
            </motion.div>{" "}
            <motion.div
              className="hero-visual"
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.15,
              }}
            >
              {" "}
              <div className="portrait-frame">
                {" "}
                <div className="portrait-placeholder">
                  {" "}
                  <img
                    className="profile-photo"
                    src="seema.png"
                    alt="Seema Rani"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />{" "}
                  <span className="portrait-monogram">SR</span>{" "}
                  <span className="portrait-label">YOUR PHOTO GOES HERE</span>{" "}
                  <span className="portrait-hint">
                    Add your image later as <code>public/profile.jpg</code>
                  </span>{" "}
                </div>{" "}
                <div className="portrait-caption">
                  <span>FULL STACK DEVELOPER</span>
                  <span>01 — 26</span>
                </div>{" "}
              </div>{" "}
              <div className="hero-note note-top">
                <span className="note-dot" /> Building dependable systems
              </div>{" "}
              <div className="hero-note note-bottom">
                <strong>02+</strong>
                <span>
                  years of
                  <br />
                  development
                </span>
              </div>{" "}
            </motion.div>{" "}
            <a className="scroll-cue" href="#about">
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={15} />
            </a>{" "}
          </section>{" "}
          <section className="section-wrap about-section" id="about">
            {" "}
            <SectionHeading
              eyebrow="01 / ABOUT"
              title="A little about me."
            />{" "}
            <div className="about-grid">
              {" "}
              <motion.div
                className="about-intro"
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                }}
                variants={fadeUp}
              >
                {" "}
                <p className="large-copy">
                  I enjoy building software where
                  <span className="accent">
                    {" "}
                    strong engineering meets practical problem-solving.
                  </span>
                </p>{" "}
                <p>
                  I'm a Full Stack Developer with experience working across
                  enterprise applications and product development. My expertise
                  is strongest in backend engineering, where I work with Java,
                  Spring Boot, Hibernate, JPA, REST APIs, and relational
                  databases to build reliable and maintainable application
                  services.
                </p>
                <p>
                  I also have experience working with Angular, React,
                  JavaScript, HTML, and CSS, including modifying existing
                  frontend screens and integrating them with backend services. I
                  enjoy understanding the complete application flow and turning
                  business requirements into practical software solutions.
                </p>
                <p>
                  I'm currently looking for opportunities where I can contribute
                  as a Full Stack Developer or Backend Developer, bring my
                  backend expertise to challenging projects, and continue
                  growing as a software engineer.
                </p>{" "}
                {/* About paragraphs */}
                <div className="about-resume-action">
                  <a
                    className="button button-primary"
                    href="/Seema_Rani_Resume.pdf"
                    download="Seema_Rani_Resume.pdf"
                  >
                    <Download size={17} />
                    Download Resume
                  </a>
                </div>
                <div className="social-row">
                  {" "}
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                  </a>{" "}
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={17} /> GitHub <ArrowUpRight size={14} />
                  </a>{" "}
                </div>{" "}
              </motion.div>{" "}
              <div className="about-facts">
                {" "}
                <div className="fact-card">
                  <span className="fact-icon">
                    <BriefcaseBusiness size={19} />
                  </span>
                  <div>
                    <strong>2+ years</strong>
                    <span>Combined development experience</span>
                  </div>
                </div>{" "}
                <div className="fact-card">
                  <span className="fact-icon">
                    <Code2 size={19} />
                  </span>
                  <div>
                    <strong>Backend focused</strong>
                    <span>Java & Spring ecosystem</span>
                  </div>
                </div>{" "}
                <div className="fact-card">
                  <span className="fact-icon">
                    <GraduationCap size={19} />
                  </span>
                  <div>
                    <strong>Always learning</strong>
                    <span>Currently exploring OCI Foundations</span>
                  </div>
                </div>{" "}
                <div className="fact-card">
                  <span className="fact-icon">
                    <Sparkles size={19} />
                  </span>
                  <div>
                    <strong>Open to opportunities</strong>
                    <span>Backend & Java full-stack roles</span>
                  </div>
                </div>{" "}
                {/* <div className="about-resume-action">
                  <a
                    className="button button-primary"
                    href="/Seema_Rani_Resume.pdf"
                    download="Seema_Rani_Resume.pdf"
                  >
                    <Download size={17} />
                    Download Resume
                  </a>
                </div> */}
              </div>{" "}
            </div>{" "}
          </section>{" "}
          <section className="section-wrap skills-section" id="skills">
            {" "}
            <SectionHeading
              eyebrow="02 / TOOLKIT"
              title="Technologies I work with."
              note="A practical toolkit for building and supporting full-stack applications, with a strong backend foundation."
            />{" "}
            <div className="skills-grid">
              {" "}
              {skills.map((group, i) => (
                <motion.div
                  className="skill-card"
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                  }}
                  variants={fadeUp}
                  transition={{
                    delay: i * 0.08,
                  }}
                >
                  {" "}
                  <div className="skill-card-top">
                    <span className="skill-icon">
                      <group.icon size={20} />
                    </span>
                    <span className="skill-index">0 {i + 1}</span>
                  </div>{" "}
                  <h3> {group.title}</h3>
                  <div className="skill-tags">
                    {" "}
                    {group.items.map((item) => (
                      <span key={item}> {item}</span>
                    ))}
                  </div>{" "}
                </motion.div>
              ))}
            </div>{" "}
          </section>{" "}
          <section className="section-wrap experience-section" id="experience">
            {" "}
            <SectionHeading
              eyebrow="03 / EXPERIENCE"
              title="Where I've made an impact."
              note="Experience across enterprise development and hands-on backend product work."
            />{" "}
            <div className="timeline">
              {" "}
              {experiences.map((job, i) => (
                <motion.article
                  className="timeline-item"
                  key={job.company + job.period}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                  }}
                  variants={fadeUp}
                >
                  {" "}
                  <div className="timeline-marker">
                    <span />
                  </div>{" "}
                  <div className="experience-card">
                    {" "}
                    <div className="experience-top">
                      <div>
                        <h3> {job.role}</h3>
                        <h4> {job.company}</h4>
                      </div>
                      <div className="experience-date">
                        {" "}
                        {job.period}
                        <span> {job.location}</span>
                      </div>
                    </div>{" "}
                    <ul>
                      {" "}
                      {job.points.map((point) => (
                        <li key={point}> {point}</li>
                      ))}
                    </ul>{" "}
                  </div>{" "}
                </motion.article>
              ))}
            </div>{" "}
          </section>{" "}
          <section className="section-wrap projects-section" id="projects">
            {" "}
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title="Projects & product work."
              note="A selection of applications and systems I've contributed to."
            />{" "}
            <div className="projects-grid">
              {" "}
              {projects.map((project, i) => (
                <motion.article
                  className={`project-card ${project.featured ? "featured" : ""}

          `}
                  key={project.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                  }}
                  variants={fadeUp}
                >
                  {" "}
                  <div className="project-top">
                    <span className="project-number">
                      {" "}
                      {project.number}/ PROJECT
                    </span>
                    {/* <span className="project-arrow">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ArrowUpRight size={19} />
                      </a>
                    </span>
                     */}
                    {project.link && (
                      <span className="project-arrow">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name}`}
                        >
                          <ArrowUpRight size={19} />
                        </a>
                      </span>
                    )}
                  </div>{" "}
                  <div className="project-art">
                    <div className="art-grid" />

                    <div className="art-symbol">
                      <project.icon size={48} strokeWidth={1.5} />
                    </div>

                    <span className="art-label">
                      {i === 0
                        ? "RECRUITMENT / API"
                        : i === 1
                          ? "CLAIMS / WORKFLOW"
                          : "RECIPES / WEB"}
                    </span>
                  </div>
                  <p className="project-type"> {project.type}</p>
                  <h3> {project.name}</h3>
                  <p className="project-description">
                    {" "}
                    {project.description}
                  </p>{" "}
                  <div className="project-stack">
                    {" "}
                    {project.stack.map((item) => (
                      <span key={item}> {item}</span>
                    ))}
                  </div>{" "}
                </motion.article>
              ))}
            </div>{" "}
          </section>{" "}
          <section className="section-wrap academic-section" id="education">
            <SectionHeading
              eyebrow="05 / EDUCATION"
              title="My academic foundation."
              note="The academic journey that helped build my foundation in technology and software engineering."
            />

            <div className="academic-grid">
              <motion.article
                className="academic-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="academic-icon">
                  <GraduationCap size={25} />
                </div>

                <div className="academic-content">
                  <span className="academic-period">JUL 2018 — JUN 2022</span>

                  <h3>Bachelor of Technology</h3>
                  <h4>Information Technology</h4>

                  <p className="academic-institute">
                    Netaji Subhash Engineering College
                  </p>

                  <p className="academic-location">
                    Kolkata, West Bengal, India
                  </p>

                  <div className="academic-score">
                    <span>Academic Performance</span>
                    <strong>8.47 / 10.0 GPA</strong>
                  </div>
                </div>

                <span className="academic-number">01</span>
              </motion.article>
            </div>
          </section>
          {/* <section className="section-wrap education-section">
            {" "}
            <div className="education-card">
              {" "}
              <div>
                <span className="eyebrow">06 / LEARNING</span>
                <h2>Growing beyond the code.</h2>
                <p>
                  Expanding my knowledge of cloud infrastructure and deployment
                  practices while continuing to strengthen my software
                  engineering skills.
                </p>
              </div>{" "}
              <div className="learning-item">
                <span className="learning-icon">
                  <GraduationCap size={21} />
                </span>
                <div>
                  <strong>OCI Foundations Associate</strong>
                  <span>
                    Learning in progress · Oracle Cloud Infrastructure
                  </span>
                </div>
                <span className="learning-status">IN PROGRESS</span>
              </div>{" "}
            </div>{" "}
          </section>{" "} */}
          <section className="section-wrap learning-section">
            <div className="learning-content">
              <div className="learning-heading">
                <span className="eyebrow">06 / LEARNING</span>
                <h2>Growing beyond the code.</h2>
                <p>
                  Expanding my knowledge of cloud infrastructure and deployment
                  practices while continuing to strengthen my software
                  engineering skills.
                </p>
              </div>

              <div className="learning-item">
                <span className="learning-icon">
                  <GraduationCap size={22} />
                </span>

                <div className="learning-details">
                  <strong>OCI Foundations Associate</strong>
                  <span>Oracle Cloud Infrastructure · Currently learning</span>
                </div>

                <span className="learning-status">IN PROGRESS</span>
              </div>
            </div>
          </section>
          <section className="section-wrap contact-section" id="contact">
            {" "}
            <div className="contact-card">
              {" "}
              <span className="eyebrow">07 / CONTACT</span>{" "}
              <h2>
                Have a role or project
                <br />
                in mind<span className="accent">?</span>
              </h2>{" "}
              <p>
                I'm open to discussing Java backend and full-stack
                opportunities. Let's connect and build something meaningful.
              </p>{" "}
              <a
                className="button button-primary"
                href={`mailto:${profile.email}`}
              >
                Let's connect <Mail size={17} />
              </a>{" "}
              <div className="contact-links">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={17} /> Email <ArrowUpRight size={14} />
                </a>
              </div>{" "}
            </div>{" "}
          </section>{" "}
        </main>{" "}
        <footer className="footer">
          <a className="brand" href="#home">
            <span className="brand-mark">S</span>
            <span>
              seema<span className="brand-dot">.</span>
            </span>
          </a>
          <span>
            Designed & built with care · © {new Date().getFullYear()}
            Seema Rani
          </span>
          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </footer>{" "}
      </div>
    </>
  );
}

export default App;
