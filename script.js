// ================= PORTFOLIO DATA =================
const PORTFOLIO_DATA = {
  name: "Bhavanasi Sai Mourya",
  role: "Full Stack Web Developer",
  location: "Bengaluru, Karnataka, India",
  email: "bhavanasimourya@gmail.com",
  phone: "+91 83281 22634",
  currentFocus: "Building Java-based web applications",
  funFact: "Solved 200+ programming problems",

  hero: {
    badge: "Available for opportunities",
    greeting: "Hi, I'm",
    subtitle: {
      stack: "Full Stack",
      java: "Web",
      dev: "Developer"
    },
    description: 'B.E. Electronics and Communication Engineering student with strong knowledge of Java and web development. Currently strengthening my full-stack skills through project-based training at <strong>Tap Academy</strong>.',
    codeEditor: [
      { type: 'keyword', text: 'const' },
      { type: 'variable', text: ' developer = {' },
      { type: 'property', text: '  name:' },
      { type: 'string', text: ' "Bhavanasi Sai Mourya",' },
      { type: 'property', text: '  role:' },
      { type: 'string', text: ' "Full Stack Web Developer",' },
      { type: 'property', text: '  location:' },
      { type: 'string', text: ' "Bengaluru, India",' },
      { type: 'property', text: '  skills: {' },
      { type: 'property', text: '    programming:' },
      { type: 'string', text: ' ["Java"],' },
      { type: 'property', text: '    frontend:' },
      { type: 'string', text: ' ["HTML5", "CSS3", "JavaScript"],' },
      { type: 'property', text: '    backend:' },
      { type: 'string', text: ' ["JDBC", "RESTful APIs"],' },
      { type: 'property', text: '    database:' },
      { type: 'string', text: ' ["MySQL", "SQL"]' },
      { type: 'property', text: '  },' },
      { type: 'property', text: '  training:' },
      { type: 'string', text: ' "Tap Academy",' },

      { type: 'punctuation', text: '};' },
    ]
  },

  navLinks: [
    { name: "Home", href: "#hero" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
  ],

  projects: [
    {
      title: "Smart Home Energy Management System",
      description: "An IoT smart home system that uses motion, temperature, and water-level sensors to automate appliances, reduce energy wastage, transmit real-time data, and provide safety alerts.",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=80",
      tags: ["Arduino UNO", "IoT", "Embedded C", "PIR", "DHT11", "Ultrasonic"],
      github: "https://github.com/Mourya243",
      live: null,
      gradient: "linear-gradient(135deg, #22c55e, #06b6d4)"
    },
    {
      title: "Portfolio & Java Web Development Projects",
      description: "Responsive web pages built with HTML5, CSS3, and JavaScript, plus Java backend modules that use JDBC and MySQL for CRUD operations, database design, and efficient data management.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=80",
      tags: ["Java", "JDBC", "MySQL", "HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Mourya243",
      live: null,
      gradient: "linear-gradient(135deg, #7c3aed, #3b82f6)"
    },
  ],

  experience: [
    
    {
      title: "B.E. Electronics and Communication Engineering",
      subtitle: "Student",
      company: "Muthayammal Engineering College, Salem",
      date: "2022 - 2026",
      logo: "https://img.icons8.com/fluency/96/graduation-cap.png",
      image: "https://img.freepik.com/premium-photo/university-graduates-celebrating-graduation-day-ai-generated_893571-559.jpg",
      responsibilities: [
        "Studying Electronics and Communication Engineering with an aggregate of 73.0%",
        "Built a Smart Home Energy Management System using Arduino and IoT sensors",
        "Developed practical skills in sensor integration, circuit debugging, and embedded systems",
        "Applied programming and web development skills through academic and personal projects"
      ],
      technologies: ["Electronics", "Communication Systems", "Arduino", "IoT", "Embedded C", "Sensors", "Circuit Debugging"]
    },
    {
      title: "Full Stack Web Development Trainee",
      subtitle: "Trainee",
      company: "Tap Academy, Bengaluru",
      date: "April 2026 - Present",
      logo: "https://img.icons8.com/fluency/96/code.png",
      image: "./java.png",
      responsibilities: [
        "Undergoing intensive training in Java-based full-stack development",
        "Learning Core Java, object-oriented programming, web technologies, and backend development",
        "Building practical projects using Java, JDBC, MySQL, HTML, CSS, and JavaScript",
        "Strengthening problem-solving through project-based learning and coding practice"
      ],
      technologies: ["Java", "OOP", "JDBC", "MySQL", "HTML5", "CSS3", "JavaScript", "RESTful APIs", "Git"]
    },

  ],
  skills: {
    programming: {
      title: "Programming",
      emoji: "💻",
      items: [
        { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      ]
    },
    database: {
      title: "Database",
      emoji: "🛢️",
      items: [
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "SQL", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Microsoft_SQL_Server_2025_icon.svg/1280px-Microsoft_SQL_Server_2025_icon.svg.png" },
      ]
    },
    frontend: {
      title: "Frontend",
      emoji: "</>",
      items: [
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      ]
    },
    tools: {
      title: "Dev Tools",
      emoji: "🛠️",
      items: [
        { name: "GitHub", icon: "https://images.icon-icons.com/3685/PNG/512/github_logo_icon_229278.png" },
        { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
        { name: "Eclipse", icon: "https://cdn.worldvectorlogo.com/logos/eclipse-11.svg" },
        { name: "Antigravity", icon: "https://antigravity.google/assets/image/brand/antigravity-icon__full-color.png" }
      ]
    },
  },

  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Mourya243",
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>'
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/bhavanasi-sai-mourya/",
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
    },
  ]
};

// ================= RENDER FUNCTIONS =================

function renderNavbar() {
  const nav = document.getElementById('navbar');
  nav.innerHTML = `
    <div class="nav-inner">
      <a href="#hero" class="logo">${PORTFOLIO_DATA.name}</a>
      <nav class="desktop">
        <ul>
          ${PORTFOLIO_DATA.navLinks.map(link => `
            <li class="group">
              <a href="${link.href}"><span>${link.name}</span></a>
              <div class="nav-underline"></div>
            </li>
          `).join('')}
        </ul>
      </nav>
      <div class="contact-btn-wrapper">
        <a href="#contact" class="contact-btn group" style="display:none;">
          <span>Contact Me</span>
        </a>
      </div>
      <div class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  `;

  // Mobile nav
  const mobileNav = document.getElementById('mobileNav');
  mobileNav.innerHTML = `
    <ul>
      ${PORTFOLIO_DATA.navLinks.map(link => `
        <li><a href="${link.href}" class="mobile-nav-link">${link.name}</a></li>
      `).join('')}
    </ul>
  `;
}

function renderHero() {
  const hero = document.getElementById('hero');
  const data = PORTFOLIO_DATA.hero;

  hero.innerHTML = `
    <div class="hero-video-bg">
      <video autoplay muted loop playsinline preload="auto" id="heroVideo">
        <source src="hero_video.mp4" type="video/mp4">
      </video>
      <div class="hero-video-overlay"></div>
    </div>
    <div class="hero-container">
      <div class="hero-content fade-in-up">
        <div class="hero-badge">${data.badge}</div>
        <h1 class="hero-title">
          <span class="greeting">${data.greeting}</span>
          <span class="name-gradient">${PORTFOLIO_DATA.name}</span>
        </h1>
        <h2 class="hero-subtitle">
          <span class="stack-gradient">${data.subtitle.stack}</span>
          <span class="java-text"> ${data.subtitle.java}</span>
          <span class="dev-text"> ${data.subtitle.dev}</span>
        </h2>
        <p class="hero-description">${data.description}</p>
        <div class="hero-buttons">
          <a href="#projects" class="btn-primary">View My Work</a>
          <a href="#contact" class="btn-secondary">Get In Touch</a>
        </div>
      </div>
    </div>
  `;

  // Set video playback speed
  const video = document.getElementById('heroVideo');
  if (video) {
    video.playbackRate = 0.75;
  }
}

function renderProjects() {
  const section = document.getElementById('projects');
  section.innerHTML = `
    <div class="section-container">
      <div class="section-header fade-in-up">
        <h2>Featured Projects</h2>
        <p>Showcasing my work in full-stack development</p>
      </div>
      <div class="projects-grid">
        ${PORTFOLIO_DATA.projects.map((project, i) => `
          <div class="project-card fade-in-up stagger-${i + 1}">
            <div class="project-gradient-bar" style="background: ${project.gradient}"></div>
            <div class="project-image-wrapper">
              <img src="${project.image}" alt="${project.title}" loading="lazy">
              <div class="project-image-overlay"></div>
            </div>
            <div class="project-content">
              <div class="project-tags">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
              </div>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-description">${project.description}</p>
              <div class="project-links">
                ${project.github ? `
                  <a href="${project.github}" target="_blank" rel="noopener" class="project-link github">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    View GitHub
                  </a>
                ` : ''}
                ${project.live ? `
                  <a href="${project.live}" target="_blank" rel="noopener" class="project-link live">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Live Demo
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderExperience() {
  const section = document.getElementById('experience');
  section.innerHTML = `
    <div class="section-container">
      <div class="section-header fade-in-up">
        <h2>Professional Journey</h2>
        <p>My career path and educational background</p>
      </div>
      <div class="experience-timeline">
        <div class="timeline-line"></div>
        ${PORTFOLIO_DATA.experience.map((exp, i) => `
          <div class="timeline-item" data-index="${i}">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <img src="${exp.image}" alt="${exp.company}" class="timeline-card-image" loading="lazy">
              <div class="timeline-card-content">
                <div class="timeline-card-header">
                  <div class="timeline-company-logo">
                    <img src="${exp.logo}" alt="${exp.company}" loading="lazy">
                  </div>
                  <div class="timeline-card-info">
                    <h3>${exp.title}</h3>
                    <p class="company">${exp.company} · ${exp.subtitle}</p>
                    <p class="date">${exp.date}</p>
                  </div>
                </div>
                <ul class="timeline-responsibilities">
                  ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
                </ul>
                <div class="timeline-technologies">
                  ${exp.technologies.map(t => `<span class="timeline-tech-tag">${t}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSkills() {
  const section = document.getElementById('skills');
  const categories = PORTFOLIO_DATA.skills;

  section.innerHTML = `
    <div class="section-container">
      <div class="section-header fade-in-up">
        <h2>Skills & Technologies</h2>
        <p>Technologies & Tools I Work With</p>
      </div>
      <div class="skills-categories">
        ${Object.values(categories).map((cat, i) => `
          <div class="skill-category fade-in-up stagger-${(i % 5) + 1}">
            <h3 class="skill-category-title">
              <span class="emoji">${cat.emoji}</span>
              ${cat.title}
            </h3>
            <div class="skills-grid">
              ${cat.items.map(item => `
                <div class="skill-item">
                  <div class="skill-icon-circle">
                    <img src="${item.icon}" alt="${item.name}" loading="lazy">
                  </div>
                  <span>${item.name}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderContact() {
  const section = document.getElementById('contact');
  section.innerHTML = `
    <div class="section-container">
      <div class="section-header fade-in-up">
        <h2>Get in Touch - Let's Connect</h2>
      </div>
      <div class="contact-grid">
        <div class="contact-form-wrapper fade-in-up">
          <div class="contact-form-card">
            <form class="contact-form" id="contactForm">
              <div class="form-group">
                <label for="name">Your name</label>
                <input type="text" id="name" name="name" placeholder="What's your good name?" required>
              </div>
              <div class="form-group">
                <label for="email">Your Email</label>
                <input type="email" id="email" name="email" placeholder="What's your email address?" required>
              </div>
              <div class="form-group">
                <label for="message">Your Message</label>
                <textarea id="message" name="message" placeholder="How can I help you?" rows="5" required></textarea>
              </div>
              <div class="form-success" id="formSuccess">
                ✅ Message sent successfully! I'll get back to you soon.
              </div>
              <button type="submit" class="submit-btn" id="submitBtn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9"/></svg>
                Send Message
              </button>
            </form>
          </div>
        </div>
        <div class="contact-info-wrapper fade-in-up stagger-2">
          <div class="contact-info-card">
            <h3>Let's work together!</h3>
            <p>I'm always excited to connect with fellow developers, potential clients, and anyone interested in technology. Feel free to reach out for collaborations or just a friendly chat!</p>
            <div class="contact-info-items">
              <div class="contact-info-item">
                <div class="contact-info-icon purple">
                  <svg fill="none" stroke="#c084fc" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="contact-info-text">
                  <h4>Email</h4>
                  <p>${PORTFOLIO_DATA.email}</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon blue">
                  <svg fill="none" stroke="#60a5fa" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div class="contact-info-text">
                  <h4>Location</h4>
                  <p>${PORTFOLIO_DATA.location}</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon green">
                  <svg fill="none" stroke="#4ade80" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12,6 12,12 16,14"/>
                  </svg>
                </div>
                <div class="contact-info-text">
                  <h4>Availability</h4>
                  <p>Open to opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFooter() {
  const footer = document.getElementById('footer');
  const year = new Date().getFullYear();

  footer.innerHTML = `
    <div class="footer-container">
      <p>© ${year} Sai Mourya. All rights reserved.</p>
      <div class="footer-terms">
        <a href="#">Terms & Conditions</a>
        <a href="#">Privacy Policy</a>
      </div>
      <div class="footer-socials">
        ${PORTFOLIO_DATA.socialLinks.map(link => `
          <a href="${link.url}" target="_blank" rel="noopener" class="footer-social-icon" aria-label="${link.name}">
            ${link.icon}
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

// ================= UTILITY =================

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ================= INTERACTIONS =================

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('not-scrolled');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('not-scrolled');
    }
    lastScroll = scrollY;
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  const overlay = document.getElementById('mobileOverlay');

  function toggleMenu() {
    btn.classList.toggle('active');
    nav.classList.toggle('open');
    overlay.classList.toggle('show');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  }

  btn.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) toggleMenu();
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in-up, .timeline-item').forEach(el => {
    observer.observe(el);
  });
}

function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    bar.style.width = `${progress}%`;
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span style="animation: pulse 1s infinite">Sending...</span>';

    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 1500));

    successMsg.classList.add('show');
    form.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9"/></svg>
      Send Message
    `;

    setTimeout(() => {
      successMsg.classList.remove('show');
    }, 4000);
  });
}

function initParticles() {
  const container = document.getElementById('particles');
  const count = window.innerWidth < 768 ? 20 : 40;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${8 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    particle.style.width = `${1 + Math.random() * 2}px`;
    particle.style.height = particle.style.width;
    particle.style.opacity = `${0.1 + Math.random() * 0.2}`;
    container.appendChild(particle);
  }
}

// Code editor hover removed — code editor no longer in hero

// ================= LOADING SCREEN =================

function initLoadingScreen() {
  const loader = document.getElementById('loadingScreen');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger initial animations
      setTimeout(() => {
        document.querySelectorAll('.hero .fade-in-up').forEach(el => el.classList.add('visible'));
      }, 100);
    }, 1500);
  });
}

// ================= SMOOTH SCROLL =================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ================= INIT =================

document.addEventListener('DOMContentLoaded', () => {
  // Render all sections
  renderNavbar();
  renderHero();
  renderProjects();
  renderExperience();
  renderSkills();
  renderContact();
  renderFooter();

  // Initialize interactions
  initLoadingScreen();
  initNavbarScroll();
  initMobileMenu();
  initScrollAnimations();
  initScrollProgress();
  initBackToTop();
  initContactForm();
  initParticles();
  initSmoothScroll();
});
