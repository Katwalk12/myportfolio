const positionEl = document.getElementById('position');
const roles = ['Graphic Designer', 'Typographer', 'Junior Designer'];
let roleIndex = 0;
let letterIndex = 0;
let typing = true;

function typeWriter() {
  if (!positionEl) return;

  const currentRole = roles[roleIndex];

  if (typing) {
    positionEl.textContent = ' ' + currentRole.slice(0, letterIndex + 1);
    letterIndex++;
    if (letterIndex > currentRole.length) {
      typing = false;
      setTimeout(typeWriter, 1000);
      return;
    }
  } else {
    positionEl.textContent = ' ' + currentRole.slice(0, letterIndex - 1);
    letterIndex--;
    if (letterIndex < 0) {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
      letterIndex = 0;
    }
  }

  const speed = typing ? 100 : 90;
  setTimeout(typeWriter, speed);
}

typeWriter();

// Optional: highlight nav area IDs (unique IDs on nav links)
const navIds = ['nav-home', 'nav-about', 'nav-design', 'nav-skills', 'nav-portfolio', 'nav-showcase', 'nav-contact'];
navIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('click', () => {
            navIds.forEach(activeId => {
                const item = document.getElementById(activeId);
                if (item) item.style.color = '#333';
            });
            el.style.color = '#ff6b35';
        });
    }
});

// SPA Section Navigation
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#nav a");

// function para itago lahat
function hideAllSections() {
  sections.forEach(section => {
    section.style.display = "none";
  });
}

// show home lang sa start
hideAllSections();
document.getElementById("home").style.display = "flex";

// nav click
navLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").replace("#", "");

    hideAllSections();

    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      if (targetId === "home") {
        targetSection.style.display = "flex";
      } else {
        targetSection.style.display = "block";
      }
    }
  });
});