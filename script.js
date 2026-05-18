/* ==========================================================================
   ATUL KUMAR PORTFOLIO ENGINE — OPTIMIZED CYBER DIRECTIVE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. INERTIAL MOUSE CURSOR SYSTEM (LERP)
  // ==========================================================================
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  
  if (cursor && ring) {
    let targetX = 0, targetY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    
    // Physics coefficients
    const LERP_DOT = 0.35;
    const LERP_RING = 0.12;
    
    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });
    
    // Smooth interpolator tick
    function tickCursor() {
      dotX += (targetX - dotX) * LERP_DOT;
      dotY += (targetY - dotY) * LERP_DOT;
      
      ringX += (targetX - ringX) * LERP_RING;
      ringY += (targetY - ringY) * LERP_RING;
      
      cursor.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
    
    // Active Interaction States
    const interactives = document.querySelectorAll('a, button, .btn-project-details, .filter-btn, input, textarea');
    interactives.forEach(element => {
      element.addEventListener('mouseenter', () => ring.classList.add('active'));
      element.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });
    
    // Screen boundary state toggles
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      ring.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  // ==========================================================================
  // 2. HARDWARE-ACCELERATED MATRIX RAIN CANVAS
  // ==========================================================================
  const canvas = document.getElementById('matrix-bg');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let cols = 0;
    let drops = [];
    
    const fontSize = 12;
    const fps = 15; // Throttled to 15 FPS for a much slower, calmer descent
    const frameInterval = 1000 / fps;
    let lastFrameTime = 0;
    
    function sizeCanvas() {
      // Account for High-DPI screen scaling
      const dpiScale = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpiScale;
      canvas.height = window.innerHeight * dpiScale;
      
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      
      ctx.scale(dpiScale, dpiScale);
      
      cols = Math.floor(window.innerWidth / fontSize);
      drops = Array(cols).fill(1).map(() => Math.floor(Math.random() * -30));
    }
    
    function drawMatrix(timestamp) {
      requestAnimationFrame(drawMatrix);
      
      const elapsed = timestamp - lastFrameTime;
      if (elapsed < frameInterval) return;
      lastFrameTime = timestamp - (elapsed % frameInterval);
      
      ctx.fillStyle = 'rgba(1, 6, 10, 0.08)';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      
      ctx.font = '10px "IBM Plex Mono", monospace';
      
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#@%&*?+=/|';
      
      for (let i = 0; i < drops.length; i++) {
        // Only draw on every 3rd column to sparsify the background and reduce clutter
        if (i % 3 !== 0) continue;

        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        // Random white streak triggers for visual contrast
        if (Math.random() > 0.985) {
          ctx.fillStyle = 'rgba(240, 248, 255, 0.95)';
        } else if (drops[i] % 4 === 0) {
          ctx.fillStyle = 'rgba(125, 211, 232, 0.8)'; // Brand Cyan
        } else {
          ctx.fillStyle = 'rgba(77, 184, 212, 0.25)'; // Muted Cyan
        }
        
        if (y > 0) {
          ctx.fillText(text, x, y);
        }
        
        if (y > window.innerHeight && Math.random() > 0.97) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }
    
    sizeCanvas();
    requestAnimationFrame(drawMatrix);
    window.addEventListener('resize', sizeCanvas);
  }

  // ==========================================================================
  // 3. RESPONSIVE MOBILE NAVIGATION MENU
  // ==========================================================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });
    
    // Close menu when clicking items
    document.querySelectorAll('.nav-link-item').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==========================================================================
  // 4. TYPEWRITER EFFECT ENGINE
  // ==========================================================================
  const roles = [
    'AI/ML Systems Enthusiast',
    'Frontend Interface Engineer',
    'Python Developer & Architect',
    'Real-Time Systems Builder',
    'Class Rank #1 · CGPA 9.20'
  ];
  
  const typewriterNode = document.getElementById('typewriter');
  if (typewriterNode) {
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingspeed = 80;
    
    function runTypewriter() {
      const activeWord = roles[wordIndex];
      
      if (!isDeleting) {
        typewriterNode.textContent = activeWord.slice(0, charIndex + 1);
        charIndex++;
        typingspeed = 60;
        
        if (charIndex === activeWord.length) {
          isDeleting = true;
          typingspeed = 2500; // Hold full sentence
        }
      } else {
        typewriterNode.textContent = activeWord.slice(0, charIndex - 1);
        charIndex--;
        typingspeed = 30;
        
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % roles.length;
          typingspeed = 400; // Delay before starting new word
        }
      }
      setTimeout(runTypewriter, typingspeed);
    }
    
    // Fire Typewriter
    setTimeout(runTypewriter, 1000);
  }

  // ==========================================================================
  // 5. INTERSECTION OBSERVER Reveal AND Academic GP Charts
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Trigger semester bars if containing grid is visible
          if (entry.target.querySelector('.sem-bars') || entry.target.classList.contains('sem-bars')) {
            animateAcademicBars();
          }
        }
      });
    }, {
      threshold: 0.08
    });
    
    revealElements.forEach(el => observer.observe(el));
  }
  
  function animateAcademicBars() {
    const fills = document.querySelectorAll('.sem-fill');
    fills.forEach(bar => {
      if (bar.style.width === '0%') {
        const widthVal = bar.getAttribute('data-width');
        bar.style.width = widthVal + '%';
      }
    });
  }

  // ==========================================================================
  // 6. SKILLS CATEGORY FILTER
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  
  if (filterButtons.length > 0 && skillCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle Active
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterVal = btn.getAttribute('data-filter');
        
        skillCards.forEach(card => {
          const cat = card.getAttribute('data-category');
          
          if (filterVal === 'all' || cat === filterVal) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // ==========================================================================
  // 7. DYNAMIC PROJECT DETAIL MODALS DATA & PIPELINE
  // ==========================================================================
  const projectDb = {
    xdroid: {
      title: "X-Droid Screen Streaming Engine",
      category: "REAL-TIME INFRASTRUCTURE // C# & WEBRTC",
      details: [
        "Architected a cross-platform peer-to-peer screen capture sharing structure between systems (Windows host stream to Android mobile receiver Client).",
        "Configured custom high-efficiency capture pipeline leveraging Windows Desktop Duplication APIs for low CPU draw.",
        "Created real-time event mapping wrappers that translate standard client touch coordinates back to actual OS mouse operations via .NET input injections.",
        "Integrated modern WebRTC libraries with automated fallback signaling pipelines on Node/WebSocket failures."
      ],
      stack: "C# .NET Core, WebRTC, WebSocket Protocol, Windows Desktop Duplication APIs",
      scalability: "Future milestones target scaling into full secure screen relays with customized encryption pipelines and multithreaded network frames buffer sorting."
    },
    covid: {
      title: "COVID-19 Ingestion Pipeline",
      category: "DATA ANALYSIS & SCIENCE // PYTHON",
      details: [
        "Assembled custom automated extraction modules that fetch public international metrics databases dynamically.",
        "Engineered Pandas preprocessing pipelines to filter outlier anomalies, fill empty structures, and align diverse national reports with unified scales.",
        "Mapped statistical dependencies contrasting total disease spread metrics against overall state HDI matrices and GDP per capita indicators.",
        "Generated multi-dimensional comparative plots (Seaborn/Matplotlib) for academic analysis packages."
      ],
      stack: "Python, Pandas, NumPy, Matplotlib, Seaborn Statistical Libraries",
      scalability: "Targeting migration towards dynamic streaming dashboards integrated with predictive models forecasting case mutations."
    },
    hotel: {
      title: "City Hotel Hub Booking Platform",
      category: "UX ENGINE // ES6 JAVASCRIPT",
      details: [
        "Crafted a responsive multi-page customer reservation layout system, structured for mobile performance metrics.",
        "Leveraged CSS Grid arrays and Flex interfaces to render variable hotel properties maps gracefully down to 320px breakpoints.",
        "Programmed local storage cache mechanisms keeping reservations intact across session resets.",
        "Optimized asset delivery (images lazyloading) increasing standard layout rendering speeds by over 40%."
      ],
      stack: "HTML5 Semantic Standards, Vanilla CSS3, Javascript ES6 Core API, Storage Engine",
      scalability: "Targeting integration with Node backend systems and live transactional APIs for credit verifications."
    },
    sih: {
      title: "Smart India Hackathon Assistant",
      category: "COMPETITIVE PROTOTYPE // NLP & JS",
      details: [
        "Engineered a specialized conversational routing chatbot prototype serving direct administrative directives during SIH sprints.",
        "Employed custom keyword pattern-matching parser algorithms optimized to operate entirely inside modern lightweight browser memory contexts.",
        "Designed structured JSON mapping blocks listing core hackathon categories, timeline rules, and FAQ catalogs.",
        "Built responsive interface layouts that keep chat context frames scrollable and perfectly organized."
      ],
      stack: "Interactive JS Core, Custom Context Parser, JSON Schema, CSS Flex Layouts",
      scalability: "Future work is designated to integrate full LLM endpoints with security-wrapped local model instances (Ollama API integrations)."
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalBody = document.querySelector('.modal-content-body');
  const modalClose = document.getElementById('modalClose');
  
  if (projectModal && modalBody && modalClose) {
    document.querySelectorAll('.btn-project-details').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const projectId = trigger.getAttribute('data-project');
        const data = projectDb[projectId];
        
        if (data) {
          // Construct HTML dynamically
          let bulletHtml = data.details.map(bullet => `<li>${bullet}</li>`).join('');
          
          modalBody.innerHTML = `
            <h3 class="modal-title-main">${data.title}</h3>
            <span class="modal-subtitle-tech">${data.category}</span>
            
            <div class="modal-body-section">
              <h4 class="modal-section-title">Core Contributions</h4>
              <ul class="modal-bullets">${bulletHtml}</ul>
            </div>
            
            <div class="modal-body-section">
              <h4 class="modal-section-title">Technology Stack</h4>
              <p class="modal-body-text">${data.stack}</p>
            </div>
            
            <div class="modal-body-section">
              <h4 class="modal-section-title">Scalability Roadmap</h4>
              <p class="modal-body-text">${data.scalability}</p>
            </div>
          `;
          
          projectModal.classList.add('open');
          projectModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden'; // Lock background scroll
        }
      });
    });
    
    // Close handlers
    function closeModal() {
      projectModal.classList.remove('open');
      projectModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // Unlock background scroll
    }
    
    modalClose.addEventListener('click', closeModal);
    
    // Backdrop click close
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal();
    });
    
    // Keyboard Esc close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('open')) closeModal();
    });
  }

  // ==========================================================================
  // 8. CONTACT FORM DISPATCH PIPELINE & VALIDATION
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  const formSuccessState = document.getElementById('formSuccessState');
  const btnResetForm = document.getElementById('btnResetForm');
  
  if (contactForm && formSuccessState && btnResetForm) {
    
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clean previous error marks
      const inputs = contactForm.querySelectorAll('.form-input');
      const errorMsgs = contactForm.querySelectorAll('.form-error-msg');
      inputs.forEach(i => i.classList.remove('error'));
      errorMsgs.forEach(m => m.textContent = '');
      
      let isValid = true;
      
      // Target Form Elements
      const nameNode = document.getElementById('name');
      const emailNode = document.getElementById('email');
      const subjectNode = document.getElementById('subject');
      const messageNode = document.getElementById('message');
      
      // 1. Name Check
      if (!nameNode.value.trim()) {
        showError(nameNode, 'nameError', 'Identifier required.');
        isValid = false;
      }
      
      // 2. Email Check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailNode.value.trim()) {
        showError(emailNode, 'emailError', 'Signal destination origin required.');
        isValid = false;
      } else if (!emailPattern.test(emailNode.value.trim())) {
        showError(emailNode, 'emailError', 'Destination format invalid. Must be valid email.');
        isValid = false;
      }
      
      // 3. Subject Check
      if (!subjectNode.value.trim()) {
        showError(subjectNode, 'subjectError', 'Transmission subject key required.');
        isValid = false;
      }
      
      // 4. Message Check
      if (!messageNode.value.trim()) {
        showError(messageNode, 'messageError', 'Message buffer content empty.');
        isValid = false;
      }
      
      if (isValid) {
        // Play sending visual feedback
        const submitBtn = contactForm.querySelector('.form-submit-btn');
        submitBtn.classList.add('sending');
        
        const actionUrl = contactForm.getAttribute('action') || '';
        
        // If placeholder YOUR_FORM_ID is unchanged, run the simulated dispatch for showcase
        if (actionUrl.includes('YOUR_FORM_ID') || !actionUrl) {
          setTimeout(() => {
            submitBtn.classList.remove('sending');
            
            // Switch display states
            contactForm.style.opacity = '0';
            setTimeout(() => {
              contactForm.style.display = 'none';
              formSuccessState.classList.add('active');
            }, 300);
          }, 1800);
        } else {
          // Asynchronous AJAX dispatch directly to your Formspree inbox
          const formData = new FormData(contactForm);
          
          fetch(actionUrl, {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          })
          .then(response => {
            submitBtn.classList.remove('sending');
            if (response.ok) {
              contactForm.style.opacity = '0';
              setTimeout(() => {
                contactForm.style.display = 'none';
                formSuccessState.classList.add('active');
              }, 300);
            } else {
              alert("Signal transmission failed. Please contact atulsain0454@gmail.com directly.");
            }
          })
          .catch(error => {
            submitBtn.classList.remove('sending');
            alert("Transmission channel offline. Please check your internet connectivity.");
          });
        }
      }
    });
    
    // Reset pipeline state
    btnResetForm.addEventListener('click', () => {
      contactForm.reset();
      formSuccessState.classList.remove('active');
      contactForm.style.display = 'block';
      setTimeout(() => {
        contactForm.style.opacity = '1';
      }, 50);
    });
    
    function showError(inputNode, errorMsgId, message) {
      inputNode.classList.add('error');
      const errorMsgNode = document.getElementById(errorMsgId);
      if (errorMsgNode) {
        errorMsgNode.textContent = message;
      }
    }
  }

  // ==========================================================================
  // 9. AUTOMATIC TIME UPDATER
  // ==========================================================================
  const currentYearNode = document.getElementById('currentYear');
  if (currentYearNode) {
    currentYearNode.textContent = new Date().getFullYear();
  }

  // ==========================================================================
  // 10. HIGH-PERFORMANCE NAVIGATION SCROLL SPY
  // ==========================================================================
  const spySections = document.querySelectorAll('section[id], header');
  const spyNavLinks = document.querySelectorAll('.nav-links a.nav-link-item');
  
  if (spySections.length > 0 && spyNavLinks.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          // For header or hero, we can highlight the first link or remove active from all
          spyNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -50% 0px' // Adjust focal range for intersection trigger
    });
    
    spySections.forEach(section => spyObserver.observe(section));
  }
  
});
