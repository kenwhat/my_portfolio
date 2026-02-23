/* ==================== Smart Navbar Hide/Show on Scroll ==================== */
const header = document.querySelector('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > lastScrollTop) {
    // Scrolling down
    header.classList.add('hidden');
    header.classList.remove('scrolled');
  } else {
    // Scrolling up
    header.classList.remove('hidden');
  }
  
  // Add shadow when scrolled
  if (scrollTop > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

/* ==================== Mobile Menu Toggle ==================== */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

/* ==================== Typing Effect ==================== */
const typedText = document.getElementById('typed-text');
const texts = ['Web Developer', 'UI/UX Designer', 'Full Stack Developer', 'Tech Innovator'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = texts[textIndex];
  
  if (isDeleting) {
    typedText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    speed = 2000; // Pause before deleting
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

/* ==================== Active Navigation Link ==================== */
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

});

/* ==================== Initialize EmailJS ==================== */
// EmailJS library loads from HTML before this script
// Wait for it to be available

let emailjsReady = false;

function initEmailJS() {
  if (typeof emailjs !== 'undefined' && !emailjsReady) {
    try {
      emailjs.init('-3AYvvD4MXnS2M7Vg');
      emailjsReady = true;
      console.log('✓ EmailJS initialized successfully!');
    } catch (err) {
      console.error('Error initializing EmailJS:', err);
      setTimeout(initEmailJS, 500);
    }
  } else if (!emailjsReady) {
    // Keep trying if not ready yet
    setTimeout(initEmailJS, 300);
  }
}

// Start initialization after a short delay
setTimeout(initEmailJS, 100);

/* ==================== Contact Form Submission with Email ==================== */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validation
  if (!name || !email || !subject || !message) {
    showFormMessage('Please fill in all fields', 'error');
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFormMessage('Please enter a valid email address', 'error');
    return;
  }

  // Show loading stategy
  submitBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoader.style.display = 'inline';

  try {
    // Check if emailjs is ready
    if (!emailjsReady || !window.emailjs) {
      showFormMessage('⏳ Email service initializing... please wait a moment and try again.', 'error');
      submitBtn.disabled = false;
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
      return;
    }

    // Send email using EmailJS
    const response = await emailjs.send(
      'service_cccix6f', // Your Service ID
      'template_ptjuh4h', // Your Template ID
      {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        to_email: 'wakewakewokeup@gmail.com' // Your receiving email
      }
    );

    if (response.status === 200) {
      showFormMessage('✓ Message sent successfully! I\'ll get back to you soon.', 'success');
      contactForm.reset();
    } else {
      showFormMessage('Something went wrong. Please try again.', 'error');
    }
  } catch (error) {
    console.error('Email error:', error);
    showFormMessage('Failed to send message. Please try again.', 'error');
  } finally {
    // Reset button state
    submitBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
  }
});

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  setTimeout(() => {
    formMessage.style.display = 'none';
  }, 5000);
}

/* ==================== Smooth Scroll Behavior ==================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

/* ==================== Scroll Animation for Elements ==================== */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe service cards and other elements
document.querySelectorAll('.service-card, .skill-item, .timeline-item, .info-item').forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(20px)';
  element.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  observer.observe(element);
});

/* ==================== Skill Progress Animation ==================== */
const skillProgressBars = document.querySelectorAll('.skill-progress');
let skillsAnimated = false;

window.addEventListener('scroll', () => {
  const skillSection = document.querySelector('.skills');
  if (!skillSection || skillsAnimated) return;

  const sectionTop = skillSection.offsetTop;
  const sectionHeight = skillSection.clientHeight;
  const windowHeight = window.innerHeight;

  if (window.pageYOffset + windowHeight > sectionTop) {
    skillsAnimated = true;
    skillProgressBars.forEach(bar => {
      const width = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => {
        bar.style.width = width;
      }, 100);
    });
  }
});

/* ==================== Add CSS for Loader ==================== */
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  .fa-spin {
    animation: spin 1s linear infinite;
  }
`;
document.head.appendChild(style);

/* ==================== Console Message ==================== */
console.log('%cWelcome to Ken\'s Portfolio!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cLet\'s build something amazing together! 🚀', 'color: #764ba2; font-size: 14px;');
