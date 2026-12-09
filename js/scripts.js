const typing = document.getElementById("typing");
const projectsData = [
  {name:"Shal Platform",ar:"منصة شال",category:"marketing",type:"Web & Digital Agency",arType:"وكالة مواقع وحلول رقمية",url:"https://shalplatform.com",image:"",mark:"SH"},
  {name:"Nasaq Engineering",ar:"نسق للاستشارات الهندسية",category:"corporate",type:"Engineering Consultancy",arType:"استشارات هندسية",url:"https://nasaq-eng.com",image:"",mark:"N"},
  {name:"Dashcam Master",ar:"داش كام ماستر",category:"ecommerce",type:"Automotive E-commerce",arType:"متجر إلكترونيات سيارات",url:"https://dashcamaster.com",image:"",mark:"DM"},
  {name:"Kids Gardens",ar:"كيدز جاردنز",category:"services",type:"Early Education",arType:"تعليم الطفولة المبكرة",url:"https://kidsgardensriyadh.com",image:"",mark:"KG"},
  {name:"RSJ",ar:"RSJ",category:"other",type:"Business Website",arType:"موقع أعمال",url:"https://rsjsa.com",image:"",mark:"RSJ"},
  {name:"MIROLIC",ar:"ميروليك",category:"ecommerce",type:"Online Store",arType:"متجر إلكتروني",url:"https://mirolicksa.com",image:"",mark:"M"},
  {name:"Lily Flowers",ar:"ليلي فلاورز",category:"ecommerce",type:"Flower Store",arType:"متجر زهور",url:"https://lilyflowers.ae",image:"",mark:"LF"},
  {name:"Danah Agency",ar:"دانة",category:"marketing",type:"Branding & Marketing",arType:"هوية وتسويق",url:"https://danahagency.com",image:"",mark:"D"},
  {name:"Wood Maker",ar:"وود ميكر",category:"ecommerce",type:"Custom Furniture Store",arType:"متجر أثاث مخصص",url:"https://woodmakerksa.com",image:"",mark:"WM"},
  {name:"Vision",ar:"فيجن",category:"marketing",type:"Digital Marketing Agency",arType:"وكالة تسويق رقمي",url:"https://visionsa.org",image:"",mark:"V"},
  {name:"Turtle Care",ar:"ترتل كير",category:"ecommerce",type:"Beauty E-commerce",arType:"متجر عناية وتجميل",url:"https://turtlecaresa.com",image:"",mark:"TC"},
  {name:"Black Diamond",ar:"بلاك دايموند",category:"ecommerce",type:"Online Store",arType:"متجر إلكتروني",url:"https://blackdiamond22.com",image:"",mark:"BD"},
  {name:"Go Kart Needs",ar:"جو كارت نيدز",category:"ecommerce",type:"Go-kart Store",arType:"متجر مستلزمات كارتينج",url:"https://gokartneeds.com",image:"",mark:"GK"},
  {name:"Axira Beauty",ar:"أكسيرا بيوتي",category:"services",type:"Beauty Salon & Booking",arType:"صالون تجميل وحجوزات",url:"https://axirabeauty.com",image:"",mark:"AB"},
  {name:"Alajyal Tech",ar:"الأجيال",category:"corporate",type:"ERP & Business Software",arType:"أنظمة ERP وبرمجيات أعمال",url:"https://alajyaltec.com",image:"",mark:"AT"},
  {name:"Electrox Shop",ar:"إلكتروكس",category:"ecommerce",type:"Electronics Store",arType:"متجر إلكترونيات",url:"https://electrox-shope.com",image:"",mark:"EX"},
  {name:"Beauttiq",ar:"بيوتيك",category:"ecommerce",type:"Beauty Products Store",arType:"متجر منتجات تجميل",url:"https://beauttiq.com",image:"",mark:"B"},
  {name:"Phllog",ar:"فلوج",category:"marketing",type:"Digital Platform",arType:"منصة رقمية",url:"https://phllog.com",image:"",mark:"P"},
  {name:"Abdullah Elgharbawy",ar:"عبدالله الغرباوي",category:"other",type:"3D & Motion Portfolio",arType:"أعمال 3D وموشن جرافيك",url:"https://abdullah-elgharbawy.com",image:"",mark:"AE"},
  {name:"Al Umran Al Farid",ar:"العمران الفريد",category:"other",type:"Business Website",arType:"موقع أعمال",url:"https://aleumranalfarid.com",image:"",mark:"AF"}
];

let currentLanguage = "en";
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = "";
  projectsData.filter(project => filter === "all" || project.category === filter).forEach((project, index) => {
    const card = document.createElement("a");
    card.className = "project-card reveal";
    card.href = project.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute("aria-label", currentLanguage === "ar" ? "زيارة مشروع " + project.ar : "Visit " + project.name);
    card.dataset.category = project.category;
    const title = currentLanguage === "ar" ? project.ar : project.name;
    const category = currentLanguage === "ar" ? project.arType : project.type;
    const projectDomain = new URL(project.url).hostname.replace(/^www\./, "");
    card.innerHTML = `
      <div class="project-thumb">
        <span class="thumb-fallback">${project.mark}</span>
        <img class="project-logo" src="https://www.google.com/s2/favicons?domain=${projectDomain}&sz=256" alt="" loading="lazy">
        <span class="project-category">${category}</span>
      </div>
      <div class="project-info">
        <h3>${title}</h3>
        <p>${category}</p>
        <span class="project-link"><span>${currentLanguage === "ar" ? "زيارة المشروع" : "Visit Project"}</span><b>↗</b></span>
      </div>`;
    const img = card.querySelector(".project-logo");
    if (img) img.addEventListener("error", () => img.remove(), {once:true});
    projectsGrid.appendChild(card);
    requestAnimationFrame(() => card.classList.add("is-visible"));
  });
  bindProjectTilt();
}

function bindProjectTilt() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(850px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(element => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-en-html][data-ar-html]").forEach(element => {
    element.innerHTML = element.dataset[language + "Html"];
  });
  document.querySelectorAll(".language-switch span").forEach(span => {
    span.classList.toggle("active", span.textContent.trim() === language.toUpperCase());
  });
  const activeFilter = document.querySelector(".filter-button.active")?.dataset.filter || "all";
  renderProjects(activeFilter);
}

document.getElementById("languageSwitch")?.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "ar" : "en");
});

document.getElementById("projectFilters")?.addEventListener("click", event => {
  const button = event.target.closest(".filter-button");
  if (!button) return;
  document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
  renderProjects(button.dataset.filter);
});

document.getElementById("menuToggle")?.addEventListener("click", () => {
  document.getElementById("mainNav")?.classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => document.getElementById("mainNav")?.classList.remove("open")));

const BASE_DATE = new Date(2026, 11, 9);
const BASE_PROJECTS = 4490;
const BASE_CLIENTS = 800;
const MONTHLY_INCREMENT = 4;
function completedMonthsSince(startDate, now = new Date()) {
  let months = (now.getFullYear() - startDate.getFullYear()) * 12 + now.getMonth() - startDate.getMonth();
  if (now.getDate() < startDate.getDate()) months--;
  return Math.max(0, months);
}
function animateCounter(element, target, duration = 1700) {
  if (!element) return;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased).toLocaleString("en-US") + (element.id === "exp" ? "" : "+");
    if (progress < 1) requestAnimationFrame(tick);
    else element.textContent = target.toLocaleString("en-US") + (element.id === "exp" ? "" : "+");
  }
  requestAnimationFrame(tick);
}
function initCounters() {
  const months = completedMonthsSince(BASE_DATE);
  animateCounter(document.getElementById("projectCount"), BASE_PROJECTS + months * MONTHLY_INCREMENT);
  animateCounter(document.getElementById("clientCount"), BASE_CLIENTS + months * MONTHLY_INCREMENT);
  animateCounter(document.getElementById("exp"), 5, 1200);
}

function initReveal() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: .12});
  items.forEach(item => observer.observe(item));
}

function initHeroParallax() {
  const art = document.getElementById("heroArt");
  const laptop = document.getElementById("laptopScene");
  if (!art || !laptop || window.matchMedia("(pointer: coarse)").matches) return;
  art.addEventListener("mousemove", event => {
    const rect = art.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    laptop.style.transform = `rotateY(${-14 + x * 12}deg) rotateX(${5 - y * 9}deg) translateY(${y * -8}px)`;
  });
  art.addEventListener("mouseleave", () => laptop.style.transform = "");
}

function initScrollMotion() {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".service-card").forEach((card, index) => {
      gsap.from(card, {y:45,opacity:0,rotateX:8,duration:.75,delay:index*.08,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 88%"}});
    });
    gsap.to(".hero-orb", {y:35,rotate:18,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".float-chip", {y:-22,stagger:.08,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initCounters();
  initReveal();
  initHeroParallax();
  initScrollMotion();
});
