/*
 * main.js
 *
 * This file wires up the interactive behaviour for the AI‑themed portfolio.
 * It handles dark/light mode persistence, dynamic project rendering,
 * intersection observer animations, typing effect, smooth navigation
 * and other UX enhancements. All logic is written in vanilla JavaScript.
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio loaded!');

  // Elements
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const navLinks = document.querySelectorAll('.nav-link');
  const hiddenSections = document.querySelectorAll('.hidden');
  const projectsContainer = document.getElementById('projects-container');
  const downloadResumeBtn = document.getElementById('download-resume');
  const yearSpan = document.getElementById('year');
  const typingSpan = document.getElementById('typing');

  /* ----------------------------- Theme Handling ------------------------------ */
  // Icons encoded as inline SVG for crisp rendering
  const icons = {
    sun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path></svg>`
  };

  // Initialize theme based on localStorage
  function initTheme() {
    const stored = localStorage.getItem('theme');
    const theme = stored || 'dark';
    htmlEl.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.innerHTML = icons.moon; // show moon to indicate switch to dark
    } else {
      themeIcon.innerHTML = icons.sun; // show sun to indicate switch to light
    }
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  }

  themeToggleBtn.addEventListener('click', toggleTheme);
  initTheme();

  /* --------------------------- Smooth Navigation ---------------------------- */
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* -------------------------- Intersection Observer ------------------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );
  hiddenSections.forEach((section) => observer.observe(section));

  /* --------------------------- Dynamic Projects ----------------------------- */
  const projects = [
    {
      title: 'AI Chatbot Interface',
      description:
        'A conversational UI powered by natural language processing, featuring dynamic responses and adaptive UI components.',
      link: '#'
    },
    {
      title: 'Neural Style Transfer Art',
      description:
        'An experiment blending art and AI: select any two images and watch the algorithm create a new image in the style of your choosing.',
      link: '#'
    },
    {
      title: 'Virtual Reality Dashboard',
      description:
        'A 3D dashboard built with WebGL that visualizes complex datasets in a virtual reality environment accessible via the web.',
      link: '#'
    }
  ];

  function renderProjects(list) {
    list.forEach((project) => {
      const card = document.createElement('div');
      card.className = 'project-card hidden';

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;

      const desc = document.createElement('p');
      desc.className = 'project-description';
      desc.textContent = project.description;

      const btn = document.createElement('a');
      btn.className = 'btn project-button';
      btn.href = project.link;
      btn.textContent = 'View Project';
      btn.setAttribute('target', '_blank');
      btn.rel = 'noopener';

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(btn);

      projectsContainer.appendChild(card);
      // observe for reveal animation
      observer.observe(card);

      // set up glow effect for this button
      attachGlowEffect(btn);
    });
  }

  /* ------------------------------- Glow effect ------------------------------ */
  function attachGlowEffect(element) {
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      element.style.setProperty('--mouse-x', `${x}%`);
      element.style.setProperty('--mouse-y', `${y}%`);
    });
    element.addEventListener('mouseleave', () => {
      element.style.setProperty('--mouse-x', `50%`);
      element.style.setProperty('--mouse-y', `50%`);
    });
  }

  // Attach glow effect to existing buttons (contact & resume)
  document.querySelectorAll('.btn').forEach((btn) => attachGlowEffect(btn));

  /* --------------------------- Download Resume ----------------------------- */
  downloadResumeBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = 'assets/resume.pdf';
    link.setAttribute('download', 'resume.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  /* --------------------------- Dynamic Year Update ------------------------- */
  function updateYear() {
    const year = new Date().getFullYear();
    yearSpan.textContent = year;
  }
  updateYear();

  /* --------------------------- Typing Effect ------------------------------- */
  const typingTexts = [
    'SAP BTP Technical Consultant',
    'Creative Coder',
    'AI Enthusiast'
  ];
  let typingIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const currentText = typingTexts[typingIndex];
    if (!deleting) {
      typingSpan.textContent = currentText.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentText.length) {
        deleting = true;
        setTimeout(type, 2000); // pause before deleting
        return;
      }
    } else {
      typingSpan.textContent = currentText.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        typingIndex = (typingIndex + 1) % typingTexts.length;
      }
    }
    const delay = deleting ? 40 : 100;
    setTimeout(type, delay);
  }
  // start typing effect
  type();

  /* ---------------------------- Render projects ---------------------------- */
  renderProjects(projects);
});