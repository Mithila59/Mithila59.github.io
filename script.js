const TAB_MODE = true;

/* SKILLS — category*/
const skills = [
  { category: "Design & Creative",      items: ["UI/UX Design", "Wireframing & Prototyping", "Figma"] },
  { category: "Software Quality Assurance",  items: ["Manual Testing", "Functional Testing", "Test Case Design & Bug Reporting"] },
  { category: "Computer & Technical",     items: ["MS Word", "MS Excel", "PowerPoint", "VS Code"] },
  { category: "Research & Project", items: ["Academic Research", "Data Organization", "Technical Documentation"] },
  { category: "Soft & Interpersonal",            items: ["Communication & Presentation", "Teamwork & Collaboration", "Adaptability & Quick Learning"] },
  // { category: "Currently Learning", items: ["React"] },
];

/* PROJECTS */
const projects = [
  {
    title: "Multi-Disease Detection and Classification Using Dental X-ray Images",
    type: "Final Year Research Project",
    status: "Research / Development in Progress",
    description: "A fine-tuned deep learning model to detect and classify multiple dental diseases from RVG X-ray images.",
    tech: ["Python", "PyTorch", "YOLO", "CNN", "ViT", "Google Colab"],
    github: "https://github.com/Mithila59/Dental-RVG-X-ray-Image-Dataset-for-Multi-Disease-Classification"
  },
  {
    title: "A Study Tracker App",
    type: "UI/UX Design",
    status: "",
    description: "Designed a user-friendly interface focusing on usability, visual consistency and intuitive navigation.",
    tech: ["Figma", "Wireframing", "Prototyping"],
    live: "https://www.figma.com/proto/3lyV6KOWbQ68LAaZu4CJOo/study-track-app?node-id=16-3&p=f&t=58hmZPQXjjqWtANt-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1"
  },

];

/* EDUCATION */
const education = [
  {
    school: "Daffodil International University",
    degree: "B.Sc. in Computer Science and Engineering",
    details: ["Dhaka, Bangladesh", "2023 – On Going"],
    areas: ["Programming", "Data Structures", "Algorithms", "Machine Learning"]
  },
  {
    school: "Mymensingh Muslim Girls High School & College",
    degree: "Higher Secondary Certificate",
    details: ["2018 – 2020"]
  },
  {
    school: "Shahera Nayeb Laboratory School",
    degree: "Secondary School Certificate",
    details: ["2016 – 2018"]
  },
];

/* RESEARCH*/
const research = {
  interests: ["Deep Learning", "Computer Vision", "Medical Image Analysis", "Object Detection",
              "Image Classification"],
  current: "A Fine-Tuned Deep Learning Model to Detect and Classify Multiple Dental Diseases Using Dental X-ray Images",
  status: "In Progress"
};

/*CERTIFICATES & ACHIEVEMENTS*/
const certificates = {
  certifications: ["Certified by Research Workshop"],
  achievements: ["Academic Excellence", "Workshop Participation", "Project Development", "Programming Contest"]
};


const roles = ["Explorer", "Learner", "Adapter"];
const $ = id => document.getElementById(id);
const chips = (arr = []) => arr.map(t => `<span class="chip">${t}</span>`).join("");
const list = (arr = []) => `<ul class="bullets">${arr.map(t => `<li>${t}</li>`).join("")}</ul>`;

$("skills-list").innerHTML = skills.map(s =>
  `<article class="card"><h3>${s.category}</h3><div class="chips">${chips(s.items)}</div></article>`).join("");

$("projects-list").innerHTML = projects.map(p => {
  const links = [p.github && `<a href="${p.github}" target="_blank" rel="noopener">GitHub</a>`,
                 p.live && `<a href="${p.live}" target="_blank" rel="noopener">Live / Design</a>`]
                .filter(Boolean).join("");
  return `<article class="card wide">
    <p class="meta">${p.type}${p.status ? " · " + p.status : ""}</p>
    <h3>${p.title}</h3><p>${p.description || ""}</p>
    <div class="chips">${chips(p.tech)}</div>
    ${links ? `<div class="card-links">${links}</div>` : ""}</article>`;
}).join("");

$("education-list").innerHTML = education.map(e =>
  `<article class="card wide"><h3>${e.school}</h3><p class="meta">${e.degree}</p>
   ${list(e.details)}${e.areas ? `<h4>Relevant Academic Areas</h4><div class="chips">${chips(e.areas)}</div>` : ""}</article>`).join("");

$("research-box").innerHTML = `
  <article class="card wide"><h3>Research Interests</h3><div class="chips">${chips(research.interests)}</div></article>
  <article class="card wide" style="margin-top:20px"><h3>Current Research</h3>
    <p><strong>${research.current}</strong></p>
    <p class="meta">Publication Status: ${research.status}</p></article>`;

$("cert-box").innerHTML = `
  <article class="card"><h3>Certifications</h3>${list(certificates.certifications)}</article>
  <article class="card"><h3>Academic Achievements</h3>${list(certificates.achievements)}</article>`;

/* Dark / Light mode */
const root = document.documentElement, themeBtn = $("theme-toggle");
function setTheme(t) {
  root.setAttribute("data-theme", t);
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

/* Mobile menu */
const menu = $("menu");
$("hamburger").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

/* Tab mode */
const panels = document.querySelectorAll(".panel");
const navLinks = menu.querySelectorAll("a");
function show() {
  let id = location.hash.slice(1);
  if (!document.getElementById(id)) id = "home";
  panels.forEach(p => p.classList.toggle("active", p.id === id));
  navLinks.forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + id));
  window.scrollTo(0, 0);
}
if (TAB_MODE) {
  document.body.classList.add("tabs");
  addEventListener("hashchange", show);
  show();
}

/* Typing effect */
const typed = $("typed");
let r = 0, c = 0, del = false;
(function type() {
  const w = roles[r];
  typed.textContent = w.slice(0, c);
  if (!del && c === w.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 50 : 100);
})();

$("year").textContent = new Date().getFullYear();