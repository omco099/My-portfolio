const typing = document.getElementById("typing");

const typingTexts = [
  "تطوير مواقع ووردبريس متقدمة.",
  "تصميم متاجر إلكترونية احترافية.",
  "تحسين السرعة وتجربة المستخدم.",
  "برمجة حلول خاصة للشركات."
];

let typeIndex = 0,
    charIndex = 0,
    deleting = false;

function typeLoop() {
  typing.textContent = typingTexts[typeIndex].slice(0, charIndex);

  if (!deleting && charIndex < typingTexts[typeIndex].length) {
    charIndex++;
    setTimeout(typeLoop, 53);

  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 36);

  } else {
    deleting = !deleting;

    if (!deleting) {
      typeIndex = (typeIndex + 1) % typingTexts.length;
    }

    setTimeout(typeLoop, 800);
  }
}

typeLoop();

function animateValue(id, start, end, duration) {
  const element = document.getElementById(id);
  if (!element) return;

  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(start + (end - start) * easedProgress);

    element.textContent = value.toLocaleString("en-US");

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = end.toLocaleString("en-US");
    }
  }

  element.textContent = start.toLocaleString("en-US");
  requestAnimationFrame(step);
}

// القيم الأساسية بتاريخ 9 ديسمبر 2026
const COUNTER_BASE_DATE = new Date(2026, 11, 9);
const BASE_PROJECTS = 4490;
const BASE_CLIENTS = 800;
const MONTHLY_INCREASE = 4;

function getCompletedMonths(startDate, currentDate = new Date()) {
  let months =
    (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
    (currentDate.getMonth() - startDate.getMonth());

  if (currentDate.getDate() < startDate.getDate()) {
    months--;
  }

  return Math.max(0, months);
}

window.addEventListener("DOMContentLoaded", () => {
  const completedMonths = getCompletedMonths(COUNTER_BASE_DATE);

  const currentProjects = BASE_PROJECTS + completedMonths * MONTHLY_INCREASE;
  const currentClients = BASE_CLIENTS + completedMonths * MONTHLY_INCREASE;

  animateValue("projectCount", 0, currentProjects, 2200);
  animateValue("clientCount", 0, currentClients, 1800);
  animateValue("exp", 0, 5, 1500);
});

const projectsData = [
  { title: "مشروع 1", link: "https://shalplatform.com" },
  { title: "مشروع 2", link: "http://nasaq-eng.com" },
  { title: "مشروع 3", link: "https://dashcamaster.com" },
  { title: "مشروع 4", link: "https://kidsgardensriyadh.com" },
  { title: "مشروع 5", link: "https://rsjsa.com" },
  { title: "مشروع 6", link: "https://mirolicksa.com" },
  { title: "مشروع 7", link: "https://lilyflowers.ae" },
  { title: "مشروع 8", link: "https://danahagency.com" },
  { title: "مشروع 9", link: "https://woodmakerksa.com" },
  { title: "مشروع 10", link: "https://visionsa.org" },
  { title: "مشروع 11", link: "https://turtlecaresa.com" },
  { title: "مشروع 12", link: "https://blackdiamond22.com" },
  { title: "مشروع 13", link: "https://gokartneeds.com" },
  { title: "مشروع 14", link: "https://axirabeauty.com" },
  { title: "مشروع 15", link: "https://alajyaltec.com" },
  { title: "مشروع 16", link: "https://electrox-shope.com" },
  { title: "مشروع 17", link: "https://beauttiq.com" },
  { title: "مشروع 18", link: "https://phllog.com" },
  { title: "مشروع 19", link: "https://abdullah-elgharbawy.com" },
  { title: "مشروع 20", link: "https://aleumranalfarid.com" }
];

function createProjects() {
  const grid = document.getElementById("projectsGrid");

  projectsData.forEach(project => {
    const card = document.createElement("div");

    card.className = "project-card";

    card.innerHTML = `
      <a
        href="${project.link}"
        class="project-title"
        target="_blank"
        rel="noopener"
        aria-label="زيارة موقع ${project.title}"
      >
        ${project.title}
      </a>
    `;

    grid.appendChild(card);
  });
}

createProjects();
