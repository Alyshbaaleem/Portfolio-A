import React, { useState, useRef, useEffect } from "react";
import "./Portfolio.css";
import emailjs from '@emailjs/browser';

// Import images
import project1 from "./assets/project1.png";
import project2 from "./assets/project2.png";
import project3 from "./assets/project3.png";
import project4 from "./assets/project4.png";
import weatherImg from "./assets/weather_project.png";

function App() {
  const [filter, setFilter] = useState("All");
  const [activeHash, setActiveHash] = useState("#home");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const form = useRef();

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
    }
  }, [isDarkMode]);

  // Scroll Progress Bar logic
  useEffect(() => {
    const handleScrollProgress = () => {
      const progressBar = document.getElementById("progress-bar");
      if (progressBar) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          const progress = (window.scrollY / totalHeight) * 100;
          progressBar.style.width = `${progress}%`;
        }
      }
    };
    window.addEventListener("scroll", handleScrollProgress);
    return () => window.removeEventListener("scroll", handleScrollProgress);
  }, []);

  // Intersection Observer for scroll-driven reveals
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    
    const observerOptions = {
      root: null,
      threshold: 0.12,
      rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, observerOptions);

    reveals.forEach(reveal => revealObserver.observe(reveal));
    return () => revealObserver.disconnect();
  }, []);

  // Scramble / Typewriter effect for roles
  const [typedRole, setTypedRole] = useState("");
  useEffect(() => {
    const roles = ["Senior Flutter Developer", "Mobile Systems Architect", "Cross-Platform Expert"];
    let currentRoleIdx = 0;
    let currentCharIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentFullText = roles[currentRoleIdx];
      if (isDeleting) {
        setTypedRole(currentFullText.substring(0, currentCharIdx - 1));
        currentCharIdx--;
        typingSpeed = 50;
      } else {
        setTypedRole(currentFullText.substring(0, currentCharIdx + 1));
        currentCharIdx++;
        typingSpeed = 120;
      }

      if (!isDeleting && currentCharIdx === currentFullText.length) {
        typingSpeed = 2000; // Hold full word
        isDeleting = true;
      } else if (isDeleting && currentCharIdx === 0) {
        isDeleting = false;
        currentRoleIdx = (currentRoleIdx + 1) % roles.length;
        typingSpeed = 500; // Pause before typing next
      }

      setTimeout(type, typingSpeed);
    };

    const timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm('service_juo8088', 'template_oalqpmm', form.current, {
        publicKey: 'f15txlyeZ1gfsBiSJ',
      })
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          alert("Failed to send message. Please try again.");
          console.log('FAILED...', error.text);
        },
      );
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "experience", "portfolio", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveHash(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Weather Flutter App",
      desc: "Enterprise-grade weather forecasting application with real-time data ingestion, GetX state management, and localized push notification pipelines.",
      category: "Mobile Development",
      image: weatherImg,
      github: "https://github.com/Alyshbaaleem/weather-flutter-app",
      live: "https://github.com/Alyshbaaleem/weather-flutter-app"
    },
    {
      id: 2,
      title: "Grocery Delivery Platform",
      desc: "Full-featured real-time grocery platform with live inventory sync, intelligent order tracking, and multi-vendor architecture built in Flutter & Dart.",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/Alyshbaaleem/grocery-flutter-app",
      live: "https://github.com/Alyshbaaleem/grocery-flutter-app"
    },
    {
      id: 3,
      title: "Flutter Mini Game Engine",
      desc: "High-performance mobile game built on Flutter's canvas API, featuring 60fps physics, smooth block-blast mechanics, and scalable game-loop architecture.",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/Alyshbaaleem/flutter-mini-game",
      live: "https://github.com/Alyshbaaleem/flutter-mini-game"
    },
    {
      id: 4,
      title: "University LMS Platform",
      desc: "Comprehensive university management system with modular LMS, student-faculty portals, grade analytics, and real-time attendance built as a Flutter FYP.",
      category: "Mobile Development",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/Alyshbaaleem/flutter-fyp-app",
      live: "https://github.com/Alyshbaaleem/flutter-fyp-app"
    },
  ];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="portfolio-app">
      {/* Scroll Progress Bar */}
      <div id="progress-bar"></div>

      {/* ── Desktop Navigation ─────────────────── */}
      <nav className="desktop-nav">
        <div className="container nav-container">
          <div className="logo">ALISHBA ALEEM<span>.</span></div>
          <div className="nav-links">
            <a href="#home"       className={activeHash === "#home"       ? "active" : ""}>Home</a>
            <a href="#about"      className={activeHash === "#about"      ? "active" : ""}>About</a>
            <a href="#skills"     className={activeHash === "#skills"     ? "active" : ""}>Skills</a>
            <a href="#experience" className={activeHash === "#experience" ? "active" : ""}>Experience</a>
            <a href="#portfolio"  className={activeHash === "#portfolio"  ? "active" : ""}>Work</a>
            <a href="#contact"    className={activeHash === "#contact"    ? "active" : ""}>Contact</a>
          </div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
              {isDarkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
            </button>
            <a href="/Portfolio/Alishba_Aleem_Updated_CV_A4.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-nav">
              Download CV
            </a>
          </div>
        </div>
      </nav>

      {/* ── Mobile Navigation ──────────────────── */}
      <nav className="mobile-nav">
        <a href="#home"       className={`nav-item ${activeHash === "#home"       ? "active" : ""}`}><i className="fas fa-home"></i><span>Home</span></a>
        <a href="#about"      className={`nav-item ${activeHash === "#about"      ? "active" : ""}`}><i className="fas fa-user"></i><span>About</span></a>
        <a href="#skills"     className={`nav-item ${activeHash === "#skills"     ? "active" : ""}`}><i className="fas fa-cubes"></i><span>Skills</span></a>
        <a href="#experience" className={`nav-item ${activeHash === "#experience" ? "active" : ""}`}><i className="fas fa-briefcase"></i><span>Path</span></a>
        <a href="#portfolio"  className={`nav-item ${activeHash === "#portfolio"  ? "active" : ""}`}><i className="fas fa-layer-group"></i><span>Work</span></a>
        <a href="#contact"    className={`nav-item ${activeHash === "#contact"    ? "active" : ""}`}><i className="fas fa-envelope"></i><span>Contact</span></a>
      </nav>

      {/* ── Hero ───────────────────────────────── */}
      <header className="hero" id="home">
        <div className="hero-background">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>
        <div className="hero-particles">
          <span></span><span></span><span></span>
          <span></span><span></span><span></span>
          <span></span><span></span>
        </div>

        <div className="container">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="hero-left reveal-left">
              <div className="hero-status">
                <span className="pulse"></span>
                Available for Senior Roles &amp; Contracts
              </div>

              <p className="hero-eyebrow">// Senior Flutter Developer · United States</p>

              <h1>
                Engineering <span className="gold-text">World-Class</span><br />
                Mobile Systems
              </h1>

              <div className="hero-role-line">
                <span>{typedRole}</span>
              </div>

              <p className="hero-sub">
                Building highly-optimized, enterprise-ready mobile products for global markets.
              </p>

              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">4+</span>
                  <span className="stat-label">Production Apps</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Flutter</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Clean Code</span>
                </div>
              </div>

              <div className="hero-buttons">
                <a href="#portfolio" className="btn btn-primary">
                  View Case Studies <i className="fas fa-arrow-right"></i>
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right Content: Premium Interactive Code Terminal */}
            <div className="hero-right reveal-right">
              <div className="code-terminal">
                <div className="terminal-header">
                  <span className="t-dot r"></span>
                  <span className="t-dot y"></span>
                  <span className="t-dot g"></span>
                  <span className="terminal-title">developer.dart</span>
                </div>
                <div className="terminal-body">
                  <pre>
                    <code>
<span className="t-cmt">/// Alishba Aleem — Mobile Architect</span><br/>
<span className="t-kw">class</span> <span className="t-fn">Developer</span> &#123;<br/>
  <span className="t-kw">final</span> String name = <span className="t-str">"Alishba Aleem"</span>;<br/>
  <span className="t-kw">final</span> String title = <span className="t-str">"Senior Flutter Engineer"</span>;<br/>
  <span className="t-kw">final</span> List&lt;String&gt; coreStack = [<br/>
    <span className="t-str">"Flutter"</span>, <span className="t-str">"Dart"</span>, <span className="t-str">"iOS"</span>, <span className="t-str">"Android"</span>,<br/>
    <span className="t-str">"BLoC"</span>, <span className="t-str">"GetX"</span>, <span className="t-str">"Firebase"</span>, <span className="t-str">"CI/CD"</span><br/>
  ];<br/>
  <span className="t-kw">final</span> bool openForContracts = <span className="t-kw">true</span>;<br/>
  <span className="t-kw">final</span> double satisfactionRate = <span className="t-num">1.0</span>;<br/>
<br/>
  <span className="t-kw">void</span> <span className="t-fn">buildApplication</span>() &#123;<br/>
    <span className="t-fn">print</span>(<span className="t-str">"Shipping pixel-perfect layouts at 60fps..."</span>);<br/>
  &#125;<br/>
&#125;
                    </code>
                  </pre>
                </div>
              </div>

              {/* Floating tech orbs */}
              <div className="float-orb orb-1" style={{ transform: "rotate(-10deg)" }}>
                <i className="fab fa-flutter" style={{ color: "#02569B" }}></i>
              </div>
              <div className="float-orb orb-2" style={{ transform: "rotate(15deg)" }}>
                <i className="fab fa-android" style={{ color: "#3DDC84" }}></i>
              </div>
              <div className="float-orb orb-3" style={{ transform: "rotate(-5deg)" }}>
                <i className="fab fa-apple" style={{ color: "#FFFFFF" }}></i>
              </div>
              <div className="float-orb orb-4" style={{ transform: "rotate(20deg)" }}>
                <i className="fab fa-react" style={{ color: "#61DAFB" }}></i>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <span></span>
        </div>
      </header>

      {/* ── About ──────────────────────────────── */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-grid">

            {/* Left column */}
            <div className="about-left reveal-left">
              <span className="section-label">// Professional Overview</span>
              <h2 className="section-title left">Where <span className="gold-text">Precision</span> Meets <span className="gold-text">Performance</span>.</h2>
              <div className="section-divider left"></div>

              <h3>Senior Flutter &amp; <span>Mobile Systems Engineer</span></h3>

              <div className="about-text-wrapper">
                <p>
                  I am <strong>Alishba Aleem</strong>, a Senior Flutter Developer specializing in building
                  enterprise-grade, cross-platform mobile applications for iOS and Android. With deep expertise
                  in <strong>Dart, Flutter, and high-performance system design</strong>, I deliver
                  scale-ready products that exceed client expectations.
                </p>
                <p>
                  My engineering philosophy is rooted in <strong>clean code architectures, testability, and
                  responsive UX patterns</strong>. From handling reactive state with BLoC or GetX to designing customized rendering pipelines and configuring robust CI/CD, I own the entire engineering pipeline.
                </p>
              </div>

              <div className="skills-tags">
                <span>Flutter &amp; Dart</span>
                <span>BLoC Pattern</span>
                <span>GetX Architecture</span>
                <span>Firebase Ecosystem</span>
                <span>RESTful APIs Ingestion</span>
                <span>Clean Architecture</span>
                <span>iOS &amp; Android Native Integration</span>
              </div>

              <div className="about-highlights">
                <div className="highlight-item">
                  <i className="fas fa-cubes"></i>
                  <span>Modular Clean Architecture &amp; SOLID Principles</span>
                </div>
                <div className="highlight-item">
                  <i className="fas fa-rocket"></i>
                  <span>App Store &amp; Google Play Store Publishing</span>
                </div>
                <div className="highlight-item">
                  <i className="fas fa-shield-alt"></i>
                  <span>Enterprise Security Protocols &amp; Secure Storage</span>
                </div>
              </div>
            </div>

            {/* Right column — metric cards */}
            <div className="about-right reveal-right">
              <div className="metric-card">
                <span className="metric-value">4+</span>
                <span className="metric-label">Apps Shipped</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">3+</span>
                <span className="metric-label">Years Experience</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">60fps</span>
                <span className="metric-label">Fluent UI Performance</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">100%</span>
                <span className="metric-label">Cross-Platform Delivery</span>
              </div>
              <div className="metric-card featured">
                <span className="metric-value" style={{ fontSize: '1.75rem' }}>Enterprise Standard</span>
                <span className="metric-label">Structured and robust components optimized for scalability &amp; zero regression</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Skills Section ─────────────────────── */}
      <section className="skills-section" id="skills">
        <div className="container">
          <span className="section-label center">// Engineering Arsenal</span>
          <h2 className="section-title">Technical Expertise</h2>
          <div className="section-divider"></div>

          <div className="skills-grid">
            {/* Category 1 */}
            <div className="skill-category reveal">
              <div className="skill-cat-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3 className="skill-cat-title">Mobile Engineering</h3>
              <div className="skill-pills">
                <span className="skill-pill">Flutter SDK</span>
                <span className="skill-pill">Dart Language</span>
                <span className="skill-pill">iOS Platform</span>
                <span className="skill-pill">Android Platform</span>
                <span className="skill-pill">BLoC Pattern</span>
                <span className="skill-pill">GetX State</span>
                <span className="skill-pill">Custom Canvas</span>
              </div>
            </div>

            {/* Category 2 */}
            <div className="skill-category reveal">
              <div className="skill-cat-icon">
                <i className="fas fa-server"></i>
              </div>
              <h3 className="skill-cat-title">Backend &amp; Infrastructure</h3>
              <div className="skill-pills">
                <span className="skill-pill">Firebase Auth</span>
                <span className="skill-pill">Cloud Firestore</span>
                <span className="skill-pill">RESTful APIs</span>
                <span className="skill-pill">JSON Ingestion</span>
                <span className="skill-pill">GitHub Actions</span>
                <span className="skill-pill">Fastlane CI</span>
                <span className="skill-pill">Docker Core</span>
              </div>
            </div>

            {/* Category 3 */}
            <div className="skill-category reveal">
              <div className="skill-cat-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3 className="skill-cat-title">Architecture &amp; Best Practices</h3>
              <div className="skill-pills">
                <span className="skill-pill">Clean Architecture</span>
                <span className="skill-pill">SOLID Principles</span>
                <span className="skill-pill">Design Patterns</span>
                <span className="skill-pill">TDD / Unit Tests</span>
                <span className="skill-pill">Git / Version Control</span>
                <span className="skill-pill">CI/CD Automation</span>
                <span className="skill-pill">UI Systems</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────── */}
      <section className="experience" id="experience">
        <div className="container">
          <span className="section-label center">// Track Record</span>
          <h2 className="section-title">Professional Journey</h2>
          <div className="section-divider"></div>

          <div className="experience-timeline">

            {/* Timeline Item 1 */}
            <div className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="exp-header">
                  <div>
                    <h3>Lead Brand Ambassador</h3>
                    <h4>Aptech Metro Star Gate · Karachi, PK</h4>
                  </div>
                  <span className="exp-date">Jan 2026 – Present</span>
                </div>
                <ul className="exp-bullets">
                  <li>Designed and executed digital marketing roadmaps that substantially increased student conversion rates.</li>
                  <li>Conducted weekly educational tech seminars on mobile application architectures and the future of Flutter.</li>
                  <li>Bridged the gap between professional technical skills and target audiences at regional events.</li>
                </ul>
                <div className="exp-tags">
                  <span>Leadership</span>
                  <span>Marketing Strategy</span>
                  <span>Tech Seminars</span>
                </div>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="exp-header">
                  <div>
                    <h3>Senior Flutter Developer</h3>
                    <h4>Independent Contractor · Remote (US Clients)</h4>
                  </div>
                  <span className="exp-date">2023 – Present</span>
                </div>
                <ul className="exp-bullets">
                  <li>Architected and deployed 4+ full-scale Flutter mobile applications on Apple App Store &amp; Google Play Store.</li>
                  <li>Developed dynamic user interfaces utilizing custom painter and high-fps animation components.</li>
                  <li>Optimized performance pipelines by profiling memory leaks, rendering delays, and data serialization bottlenecks.</li>
                  <li>Integrated complex backend structures including OAuth, real-time sync databases, and multi-tenant logic.</li>
                </ul>
                <div className="exp-tags">
                  <span>Flutter</span>
                  <span>Dart</span>
                  <span>State Management</span>
                  <span>CI/CD</span>
                  <span>API Integration</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Portfolio ──────────────────────────── */}
      <section className="portfolio-section" id="portfolio">
        <div className="container">
          <span className="section-label center">// Shipped Codebases</span>
          <h2 className="section-title">Case Studies</h2>
          <div className="section-divider"></div>

          <div className="filters">
            {["All", "Mobile Development"].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? "active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card reveal">
                <div className="project-img-wrapper">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <span className="view-project">↗ View Details</span>
                  </div>
                </div>
                <div className="project-info">
                  <span className="project-cat">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-project github">
                      <i className="fab fa-github"></i> GitHub
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-project live">
                      <i className="fas fa-external-link-alt"></i> Live App
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────── */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-grid">

            <div className="contact-details reveal-left">
              <span className="section-label">// Inquiries</span>
              <h2 className="section-title left">Start an Enterprise<br />Collaboration<span style={{ color: 'var(--gold)' }}>.</span></h2>
              <div className="section-divider left"></div>
              <p>
                Ready to take your mobile product to the next level? Get in touch to discuss senior opportunities, contract consulting, or custom architecture implementation.
              </p>

              <div className="info-list">
                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <label>Email</label>
                    <a href="mailto:alyshbaaleem@gmail.com">alyshbaaleem@gmail.com</a>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <label>Location</label>
                    <span>Karachi, Pakistan · Open to Remote (US timezones)</span>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">
                    <i className="fas fa-business-time"></i>
                  </div>
                  <div>
                    <label>Availability</label>
                    <span>Full-time contract roles &amp; consulting</span>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <a href="https://linkedin.com/in/alishba-aleem-flutter-developer-details-skills" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="https://github.com/Alyshbaaleem" title="GitHub" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i>
                </a>
              </div>
            </div>

            <form className="contact-form reveal-right" ref={form} onSubmit={sendEmail}>
              <div className="form-group">
                <input type="text" name="user_name" placeholder="Full Name" required />
              </div>
              <div className="form-group">
                <input type="email" name="user_email" placeholder="Work Email" required />
              </div>
              <div className="form-group">
                <input type="text" name="company" placeholder="Company / Agency Name (optional)" />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Please outline your project scope or engineering needs..." rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message <i className="fas fa-paper-plane"></i>
              </button>
            </form>

          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────── */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">ALISHBA ALEEM<span>.</span></div>
            <p>© 2026 · Senior Flutter Developer · Architectural Excellence.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
