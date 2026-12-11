
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Download,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  HeartHandshake,
  Menu,
  X,
  ExternalLink,
  Sparkles,
  ChevronDown,
  Globe2,
  Terminal,
  Palette,
  FileSpreadsheet
} from "lucide-react";

import "./styles.css";

// GitHub Pages compatible paths
const BASE_URL = import.meta.env.BASE_URL;
const profileImage = `${BASE_URL}irfana-portrait.png`;
const resumeFile = `${BASE_URL}Irfana_Banu_Resume.pdf`;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" }
  }
};

const skills = [
  {
    title: "Programming",
    items: ["Python", "Java", "C++", "JavaScript"],
    icon: Code2
  },
  {
    title: "Core concepts",
    items: ["Data Structures", "Algorithms (DSA)"],
    icon: Terminal
  },
  {
    title: "Tools",
    items: ["VS Code", "Git", "Canva", "CapCut"],
    icon: Palette
  },
  {
    title: "Productivity & data",
    items: ["MS Word", "PowerPoint", "Excel", "IBM SPSS"],
    icon: FileSpreadsheet
  }
];

const certifications = [
  "UI/UX Design",
  "Powered Cyber Security",
  "Take Your First Step into Open Source with GitHub",
  "Artificial Intelligence"
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title}
        <span className="dot">.</span>
      </h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Contact"
  ];

  const goTo = (name) => {
    setActive(name);
    setMenuOpen(false);

    document
      .getElementById(name.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVBAR */}
      <header className="topbar">

        <a
          className="brand"
          href="#home"
          onClick={() => setActive("Home")}
        >
          <span className="brand-mark">I</span>
          <span>
            irfana<span className="brand-accent">.</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>

          {navItems.map((item) => (
            <button
              key={item}
              className={
                active === item
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => goTo(item)}
            >
              {item}
            </button>
          ))}

          <a className="nav-cta" href={resumeFile} download>
            Resume <Download size={15} />
          </a>

        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      <main>

        {/* HOME SECTION */}
        <section className="hero section-wrap" id="home">

          <div className="hero-copy">

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >

              <div className="availability">
                <span className="pulse" />
                OPEN TO IT INTERNSHIP OPPORTUNITIES
              </div>

              <p className="hero-kicker">HELLO, I'M</p>

              <h1>
                Irfana Banu <span>H.</span>
              </h1>

              <h2 className="hero-role">
                BCA Student <i>·</i> Aspiring IT Professional
              </h2>

              <p className="hero-intro">
                I enjoy turning ideas into useful digital experiences.
                I’m building my skills in programming, problem-solving,
                and technology while looking for opportunities to learn
                and contribute.
              </p>

              <div className="hero-actions">

                <button
                  className="primary-btn"
                  onClick={() => goTo("Contact")}
                >
                  Let's connect <ArrowUpRight size={18} />
                </button>

                <a className="secondary-btn" href={resumeFile} download>
                  Download CV <Download size={17} />
                </a>

              </div>

              <div className="social-row">

                <a
                  href="https://www.linkedin.com/in/irfana-banu-040723345"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="mailto:irfanabanu!66@gmail.com"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>

                <span className="social-caption">
                  Connect with me
                </span>

              </div>

            </motion.div>

          </div>

          {/* PROFILE PHOTO */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >

            <div className="portrait-orbit orbit-a" />
            <div className="portrait-orbit orbit-b" />

            <div className="portrait-card">

              <div className="portrait-glow" />

              <motion.img
                src={profileImage}
                alt="Portrait of Irfana Banu"
                className="portrait"
                onError={(e) => {
                  console.error("Profile image failed to load:", profileImage);
                  e.currentTarget.style.display = "none";
                }}
                animate={{
                  y: [0, -11, 0],
                  rotate: [0, 0.6, 0, -0.6, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <div className="portrait-label">
                <span className="label-dot" />
                Curious mind. Growing every day.
              </div>

            </div>

            <motion.div
              className="float-chip chip-code"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Code2 size={17} />
              <span>Code & create</span>
            </motion.div>

            <motion.div
              className="float-chip chip-star"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Sparkles size={17} />
              <span>Always learning</span>
            </motion.div>

            <div className="hero-stamp">
              2024—27
              <br />
              <small>BCA</small>
            </div>

          </motion.div>

          <button
            className="scroll-cue"
            onClick={() => goTo("About")}
          >
            <span />
            SCROLL TO EXPLORE
            <ChevronDown size={15} />
          </button>

        </section>

        {/* ABOUT SECTION */}
        <section className="section-wrap about-section" id="about">

          <SectionTitle
            eyebrow="A LITTLE ABOUT ME"
            title="Curiosity drives my growth"
            text="A student, a problem-solver, and an enthusiastic learner taking the next step into the world of IT."
          />

          <div className="about-grid">

            <motion.div
              className="about-card glass-card"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              <span className="card-index">01 / INTRO</span>

              <h3>
                Learning today.
                <br />
                <em>Building tomorrow.</em>
              </h3>

              <p>
                I'm currently pursuing a Bachelor of Computer
                Applications at Avichi College of Arts and Science.
                I have a foundation in programming languages and
                data structures, and I'm eager to apply what I learn
                to real-world projects.
              </p>

              <p>
                My experience as a System Operator helped me
                understand accurate data handling, responsibility,
                and day-to-day computer-based workflows.
              </p>

              <div className="about-tags">
                <span>Problem solving</span>
                <span>Teamwork</span>
                <span>Continuous learning</span>
              </div>

            </motion.div>

            <div className="quick-facts">

              <motion.div
                className="fact-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <GraduationCap />
                <span className="fact-label">EDUCATION</span>
                <strong>BCA</strong>
                <small>University of Madras · 2024–2027</small>
              </motion.div>

              <motion.div
                className="fact-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <BriefcaseBusiness />
                <span className="fact-label">EXPERIENCE</span>
                <strong>System Operator</strong>
                <small>TANMED Pharma</small>
              </motion.div>

              <motion.div
                className="fact-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Globe2 />
                <span className="fact-label">LOCATION</span>
                <strong>India</strong>
                <small>Willing to relocate anywhere in India</small>
              </motion.div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}
        <section className="section-wrap skills-section" id="skills">

          <SectionTitle
            eyebrow="MY TOOLKIT"
            title="Skills & technologies"
            text="Tools and concepts I use to learn, build, and get things done."
          />

          <div className="skills-grid">

            {skills.map((group, i) => {
              const Icon = group.icon;

              return (
                <motion.div
                  className="skill-card"
                  key={group.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >

                  <div className="skill-top">
                    <span className="skill-icon">
                      <Icon size={20} />
                    </span>
                    <span className="card-index">
                      0{i + 1}
                    </span>
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-pills">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                </motion.div>
              );
            })}

          </div>

        </section>

        {/* EXPERIENCE SECTION */}
        <section
          className="section-wrap experience-section"
          id="experience"
        >

          <SectionTitle
            eyebrow="WHERE I'VE LEARNED"
            title="Experience & education"
            text="The experiences that are shaping my professional journey."
          />

          <div className="timeline">

            <motion.div
              className="timeline-item"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              <div className="timeline-marker">
                <BriefcaseBusiness size={17} />
              </div>

              <div className="timeline-content">

                <div className="timeline-meta">
                  <span>WORK EXPERIENCE / TRAINING</span>
                  <span className="timeline-date">
                    Professional exposure
                  </span>
                </div>

                <h3>System Operator</h3>
                <h4>TANMED Pharma · Gerugambakkam</h4>

                <p>
                  Handled data entry related to inward and outward
                  records and gained practical exposure to
                  system-based data handling.
                </p>

              </div>

            </motion.div>

            <motion.div
              className="timeline-item"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              <div className="timeline-marker">
                <GraduationCap size={18} />
              </div>

              <div className="timeline-content">

                <div className="timeline-meta">
                  <span>UNDERGRADUATE</span>
                  <span className="timeline-date">2024 — 2027</span>
                </div>

                <h3>Bachelor of Computer Applications (BCA)</h3>
                <h4>Avichi College of Arts and Science, Virugambakkam</h4>

                <p>
                  University of Madras · Currently pursuing
                </p>

              </div>

            </motion.div>

            <motion.div
              className="timeline-item"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              <div className="timeline-marker">
                <Award size={17} />
              </div>

              <div className="timeline-content">

                <div className="timeline-meta">
                  <span>HIGHER SECONDARY</span>
                  <span className="timeline-date">2023 — 2024</span>
                </div>

                <h3>Higher Secondary Education</h3>
                <h4>Government Higher Secondary School, Kovur</h4>

              </div>

            </motion.div>

            <motion.div
              className="timeline-item"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              <div className="timeline-marker">
                <Award size={17} />
              </div>

              <div className="timeline-content">

                <div className="timeline-meta">
                  <span>SECONDARY</span>
                  <span className="timeline-date">2021 — 2022</span>
                </div>

                <h3>Secondary Education</h3>
                <h4>Government Higher Secondary School, Kovur</h4>

              </div>

            </motion.div>

          </div>

        </section>

        {/* PROJECT SECTION */}
        <section className="section-wrap projects-section" id="projects">

          <SectionTitle
            eyebrow="THINGS I'VE BUILT"
            title="Featured project"
            text="A project that helped me put programming concepts into practice."
          />

          <motion.div
            className="project-feature"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >

            <div className="project-art">

              <div className="game-window">

                <div className="game-top">
                  <span />
                  <span />
                  <span />
                  <small>PYTHON / MINI PROJECT</small>
                </div>

                <div className="game-board">
                  <div className="snake snake-one" />
                  <div className="snake snake-two" />
                  <div className="snake snake-three" />
                  <div className="food" />
                  <span className="game-score">
                    SCORE&nbsp; 024
                  </span>
                </div>

                <div className="game-caption">SNAKE.exe</div>

              </div>

              <div className="art-orb" />

            </div>

            <div className="project-info">

              <span className="project-number">
                01 — PYTHON PROJECT
              </span>

              <h3>
                Snake Game <em>— Nokia Mobile Replica</em>
              </h3>

              <p>
                Developed a replica of the classic Nokia Snake Game
                using Python. Worked on implementing the game
                concept and functionality as part of the project.
              </p>

              <div className="project-tech">
                <span>Python</span>
                <span>Game logic</span>
                <span>Problem solving</span>
              </div>

              <div className="project-note">
                <Sparkles size={17} />
                A hands-on way to explore programming fundamentals.
              </div>

            </div>

          </motion.div>

        </section>

        {/* CERTIFICATIONS AND LEADERSHIP */}
        <section className="section-wrap extras-section">

          <div className="extras-grid">

            <div>

              <SectionTitle
                eyebrow="KEEP GROWING"
                title="Certifications & learning"
              />

              <div className="cert-list">

                {certifications.map((cert, i) => (
                  <motion.div
                    className="cert-item"
                    key={cert}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <span className="cert-count">
                      0{i + 1}
                    </span>
                    <span>{cert}</span>
                    <ArrowUpRight size={16} />
                  </motion.div>
                ))}

              </div>

            </div>

            <div className="leadership-card">

              <span className="eyebrow">
                BEYOND THE CLASSROOM
              </span>

              <div className="leadership-icon">
                <HeartHandshake size={25} />
              </div>

              <h3>
                Youth Red Cross <em>(YRC)</em>
              </h3>

              <span className="yrc-badge">
                BEST SERVICE
              </span>

              <p>
                Participated in volunteer activities and developed
                leadership, teamwork, responsibility, confidence,
                and communication skills.
              </p>

              <div className="soft-skills">
                <span>Communication</span>
                <span>Teamwork</span>
                <span>Leadership</span>
                <span>Dependability</span>
                <span>Responsibility</span>
                <span>Calm task handling</span>
              </div>

              <div className="languages">
                <Globe2 size={16} />
                <strong>Languages</strong>
                <span>English · Tamil · Hindi · Urdu</span>
              </div>

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">

          <div className="contact-glow" />

          <div className="section-wrap contact-inner">

            <SectionTitle
              eyebrow="HAVE AN OPPORTUNITY?"
              title="Let's make something meaningful."
              text="I'm looking for an IT internship where I can learn, contribute, and grow. I'd be happy to hear from you."
            />

            <div className="contact-grid">

              <a
                className="contact-card"
                href="mailto:irfanabanu!66@gmail.com"
              >
                <span className="contact-icon">
                  <Mail />
                </span>

                <span>
                  <small>EMAIL ME</small>
                  <strong>irfanabanu!66@gmail.com</strong>
                </span>

                <ArrowUpRight />
              </a>

              <a
                className="contact-card"
                href="tel:+919363934798"
              >
                <span className="contact-icon">
                  <Phone />
                </span>

                <span>
                  <small>CALL ME</small>
                  <strong>+91 93639 34798</strong>
                </span>

                <ArrowUpRight />
              </a>

              <a
                className="contact-card"
                href="https://www.linkedin.com/in/irfana-banu-040723345"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon">
                  <Linkedin />
                </span>

                <span>
                  <small>LINKEDIN</small>
                  <strong>Connect professionally</strong>
                </span>

                <ExternalLink />
              </a>

            </div>

            <div className="contact-bottom">

              <span>
                <MapPin size={15} />
                India · Open to relocation
              </span>

              <a href={resumeFile} download>
                Download my resume <Download size={15} />
              </a>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <a className="brand" href="#home">
          <span className="brand-mark">I</span>
          <span>
            irfana<span className="brand-accent">.</span>
          </span>
        </a>

        <p>Designed with curiosity by Irfana Banu H.</p>

        <span>
          © {new Date().getFullYear()} · All rights reserved
        </span>

      </footer>

    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
