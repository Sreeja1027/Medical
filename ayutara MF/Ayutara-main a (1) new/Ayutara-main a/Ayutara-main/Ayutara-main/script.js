
    document.addEventListener("DOMContentLoaded", function () {
  const toggler = document.querySelector(".navbar-toggler");
  const icon = toggler.querySelector("i");
  const menu = document.getElementById("navbarNavDropdown");
  const navbar = document.querySelector(".navbar");

  // Toggle icon ☰ ↔ ✕
  menu.addEventListener("shown.bs.collapse", () => {
    icon.classList.remove("bi-list");
    icon.classList.add("bi-x");
  });

  menu.addEventListener("hidden.bs.collapse", () => {
    icon.classList.remove("bi-x");
    icon.classList.add("bi-list");
  });

  // Close menu when clicking a normal nav link (NOT dropdown toggle)
  document.querySelectorAll(
    ".navbar-nav .nav-link:not(.dropdown-toggle)"
  ).forEach(link => {
    link.addEventListener("click", () => {
      const bsCollapse = bootstrap.Collapse.getInstance(menu);
      if (bsCollapse) bsCollapse.hide();
    });
  });

  // Close only when clicking OUTSIDE navbar
  document.addEventListener("click", (e) => {
    if (
      menu.classList.contains("show") &&
      !navbar.contains(e.target)
    ) {
      const bsCollapse = bootstrap.Collapse.getInstance(menu);
      if (bsCollapse) bsCollapse.hide();
    }
  });

  // Set active links based on current page
  setActiveNavLink();
});

// Function to set active nav links
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split('/').pop() || 'index.html';
  
  // Remove all active classes first
  document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
    link.classList.remove('active');
  });
  
  // Find and mark the current page link as active
  document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.split('/').pop() === currentPage) {
      link.classList.add('active');
      
      // If it's a dropdown item, also mark the parent toggle as active
      const dropdownMenu = link.closest('.dropdown-menu');
      if (dropdownMenu) {
        const dropdownToggle = dropdownMenu.previousElementSibling;
        if (dropdownToggle && dropdownToggle.classList.contains('dropdown-toggle')) {
          dropdownToggle.classList.add('active');
        }
      }
    }
  });
}

/* 3️⃣ Navbar background on scroll */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* 4️⃣ Scroll animations for elements */
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with scroll-animate class
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-scroll-animate]").forEach((el) => {
    observer.observe(el);
  });
});

/* 5️⃣ Parallax scroll effect */
const parallaxElements = document.querySelectorAll("[data-parallax]");
window.addEventListener("scroll", () => {
  parallaxElements.forEach((el) => {
    const speed = el.getAttribute("data-parallax") || 0.5;
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
});

/* 6️⃣ Fade-in on scroll for all sections */
const fadeInOnScroll = () => {
  document.querySelectorAll("section, .card, .feature-card, [data-fade-in]").forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    
    if (elementTop < window.innerHeight && elementBottom > 0) {
      if (!element.classList.contains("fade-in-active")) {
        element.classList.add("fade-in-active");
      }
    }
  });
};

window.addEventListener("scroll", fadeInOnScroll);
document.addEventListener("DOMContentLoaded", fadeInOnScroll);


/* 7️⃣ Smooth scroll for internal anchor links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').substring(1);
    if (!targetId) return; // Ignore if href is just "#"

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      e.preventDefault();
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Offset for fixed navbar
        behavior: 'smooth'
      });
    }
  });
});
