const typing = document.getElementById("typing");
const projectsData = [
  {name:"Shal Platform",ar:"منصة شال",category:"marketing",type:"Marketing Agency",arType:"تسويق إلكتروني",url:"https://shalplatform.com",image:"https://shalplatform.com/wp-content/uploads/2025/03/Group-1618873438-1.png",mark:"SH"},
  {name:"Nasaq Engineering",ar:"نسق للاستشارات الهندسية",category:"corporate",type:"Engineering Consultancy",arType:"استشارات هندسية",url:"https://nasaq-eng.com",image:"https://nasaq-eng.com/wp-content/uploads/2026/01/Group-1618873927.png",mark:"N"},
  {name:"Dashcam Master",ar:"داش كام ماستر",category:"ecommerce",type:"Automotive E-commerce",arType:"متجر إلكترونيات سيارات",url:"https://dashcamaster.com",image:"https://dashcamaster.com/wp-content/uploads/slider/cache/a1a10e36c797653e6a2e973c99f9cd02/%D8%AF%D8%A7%D8%B4-%D9%83%D8%A7%D9%85-%D8%A3%D9%85%D8%A7%D9%85%D9%8A-%D8%AE%D9%84%D9%81%D9%8A.jpg",mark:"DM"},
  {name:"Kids Gardens",ar:"كيدز جاردنز",category:"services",type:"Education Website",arType:"موقع تعليمي",url:"https://kidsgardensriyadh.com",image:"",mark:"KG"},
  {name:"RSJ",ar:"RSJ",category:"other",type:"Business Website",arType:"موقع أعمال",url:"https://rsjsa.com",image:"",mark:"RSJ"},
  {name:"MIROLIC",ar:"ميروليك",category:"ecommerce",type:"Swimwear E-commerce",arType:"متجر ملابس سباحة",url:"https://mirolicksa.com",image:"",mark:"M"},
  {name:"Lily Flowers",ar:"ليلي فلاورز",category:"ecommerce",type:"Flower Store",arType:"متجر زهور",url:"https://lilyflowers.ae",image:"",mark:"LF"},
  {name:"Danah Agency",ar:"دانة",category:"marketing",type:"Branding & Marketing",arType:"هوية وتسويق",url:"https://danahagency.com",image:"https://danahagency.com/wp-content/uploads/2025/01/placeholder.png",mark:"D"},
  {name:"Wood Maker",ar:"وود ميكر",category:"ecommerce",type:"Custom Furniture Store",arType:"متجر أثاث مخصص",url:"https://woodmakerksa.com",image:"https://woodmakerksa.com/cdn/shop/files/5_533x.png?v=1681897845",mark:"WM"},
  {name:"Vision",ar:"فيجن",category:"marketing",type:"Digital Marketing Agency",arType:"وكالة تسويق رقمي",url:"https://visionsa.org",image:"https://visionsa.org/wp-content/uploads/2025/12/documents_d2n52d1l8uy_72b4eea4275_Logo-English-White_1733924486727_1000x1000-1-1.png",mark:"V"},
  {name:"Turtle Care",ar:"ترتل كير",category:"ecommerce",type:"Beauty E-commerce",arType:"متجر عناية وتجميل",url:"https://turtlecaresa.com",image:"https://media.zid.store/cdn-cgi/image/w%3D250%2Cq%3D100%2Cf%3Dauto/https%3A/media.zid.store/6a5edf6e-291a-49d8-be7a-d13ac29b376e/40af8791-603d-47a7-9efb-1e5bb7b1186c.png",mark:"TC"},
  {name:"Black Diamond",ar:"بلاك دايموند",category:"ecommerce",type:"Watches & Accessories",arType:"ساعات وإكسسوارات",url:"https://blackdiamond22.com",image:"",mark:"BD"},
  {name:"Go Kart Needs",ar:"جو كارت نيدز",category:"ecommerce",type:"Go-kart Store",arType:"متجر مستلزمات كارتينج",url:"https://gokartneeds.com",image:"",mark:"GK"},
  {name:"Axira Beauty",ar:"أكسيرا بيوتي",category:"services",type:"Beauty Salon & Booking",arType:"صالون تجميل وحجوزات",url:"https://axirabeauty.com",image:"https://axirabeauty.com/assets/logo.png",mark:"AB"},
  {name:"Alajyal Tech",ar:"الأجيال",category:"corporate",type:"ERP & Business Software",arType:"أنظمة ERP وبرمجيات أعمال",url:"https://alajyaltec.com",image:"",mark:"AT"},
  {name:"Electrox Shop",ar:"إلكتروكس",category:"ecommerce",type:"Electronics Store",arType:"متجر إلكترونيات",url:"https://electrox-shope.com",image:"https://electrox-shope.com/wp-content/uploads/2025/11/x%402x-1-1.png",mark:"EX"},
  {name:"Beauttiq",ar:"بيوتيك",category:"ecommerce",type:"Beauty Products Store",arType:"متجر منتجات تجميل",url:"https://beauttiq.com",image:"https://beauttiq.com/wp-content/uploads/2026/01/download-16-2.png",mark:"B"},
  {name:"Phllog",ar:"فلوج",category:"marketing",type:"Influencer Marketing Platform",arType:"منصة تسويق بالمؤثرين",url:"https://phllog.com",image:"https://phllog.com/wp-content/uploads/2025/01/image-1-2.png",mark:"P"},
  {name:"Abdullah Elgharbawy",ar:"عبدالله الغرباوي",category:"other",type:"3D & Motion Portfolio",arType:"أعمال 3D وموشن جرافيك",url:"https://abdullah-elgharbawy.com",image:"",mark:"AE"},
  {name:"Al Umran Al Farid",ar:"العمران الفريد",category:"other",type:"Business Website",arType:"موقع أعمال",url:"https://aleumranalfarid.com",image:"",mark:"AF"}
];

let currentLanguage = "en";
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = "";
  projectsData.filter(project => filter === "all" || project.category === filter).forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.dataset.category = project.category;
    const title = currentLanguage === "ar" ? project.ar : project.name;
    const category = currentLanguage === "ar" ? project.arType : project.type;
    card.innerHTML = `
      <div class="project-thumb ${project.image ? "has-image" : ""}">
        ${project.image ? `<img src="${project.image}" alt="${title}" loading="lazy" referrerpolicy="no-referrer">` : ""}
        <span class="thumb-fallback">${project.mark}</span>
        <span class="project-category">${category}</span>
      </div>
      <div class="project-info">
        <h3>${title}</h3>
        <p>${category}</p>
        <a class="project-link" href="${project.url}" target="_blank" rel="noopener noreferrer"><span>${currentLanguage === "ar" ? "زيارة المشروع" : "Visit Project"}</span><b>↗</b></a>
      </div>`;
    const img = card.querySelector("img");
    if (img) img.addEventListener("error", () => {
      img.remove();
      card.querySelector(".project-thumb").classList.remove("has-image");
    }, {once:true});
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
