// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => navLinks.classList.toggle("show"));
document.querySelectorAll(".navLink").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("show")));

// Cursor glow follows mouse
const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.style.opacity = "1";
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
window.addEventListener("mouseleave", () => glow.style.opacity = "0");

// Active nav on scroll
const links = Array.from(document.querySelectorAll(".navLink"));
const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      links.forEach(l => l.classList.remove("active"));
      const id = "#" + entry.target.id;
      const active = links.find(l => l.getAttribute("href") === id);
      if(active) active.classList.add("active");
    }
  });
}, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

sections.forEach(s => navObserver.observe(s));

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// Typing effect for kicker
const typeEl = document.getElementById("typeTarget");
const fullText = typeEl.textContent.trim();
typeEl.textContent = "";
let idx = 0;

function type(){
  if(idx <= fullText.length){
    typeEl.textContent = fullText.slice(0, idx);
    idx++;
    requestAnimationFrame(() => setTimeout(type, 14));
  }
}
type();

// Projects counter
const countProjects = document.getElementById("countProjects");
let target = 8;
let cur = 0;
const pad2 = n => String(n).padStart(2, "0");
(function countUp(){
  if(cur >= target) return;
  cur++;
  countProjects.textContent = pad2(cur);
  setTimeout(countUp, 70);
})();

// Status rotation
const statusRotate = document.getElementById("statusRotate");
const statuses = ["Open to internships", "Available for collaborations", "Building AI healthcare projects"];
let s = 0;
setInterval(() => {
  s = (s + 1) % statuses.length;
  statusRotate.animate(
    [{opacity:1, transform:"translateY(0)"},{opacity:0, transform:"translateY(-6px)"}],
    {duration:180, fill:"forwards"}
  );
  setTimeout(() => {
    statusRotate.textContent = statuses[s];
    statusRotate.animate(
      [{opacity:0, transform:"translateY(6px)"},{opacity:1, transform:"translateY(0)"}],
      {duration:220, fill:"forwards"}
    );
  }, 190);
}, 3200);

// Animate skill bars when visible
const bars = document.querySelectorAll(".bar span[data-fill]");
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      el.style.width = el.getAttribute("data-fill") + "%";
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.35 });

bars.forEach(b => barObserver.observe(b));

// Count-up for achievement dashboard
function animateCount(el, to){
  const start = 0;
  const duration = 950;
  const t0 = performance.now();
  const formatter = new Intl.NumberFormat();

  function tick(t){
    const p = Math.min((t - t0) / duration, 1);
    const eased = 0.5 - Math.cos(p * Math.PI) / 2;
    const val = Math.floor(start + (to - start) * eased);
    el.textContent = formatter.format(val) + (to >= 1000 ? "+" : "");
    if(p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const achNums = document.querySelectorAll(".achNum[data-count]");
const achObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const to = parseInt(el.getAttribute("data-count"), 10);
      animateCount(el, to);
      achObserver.unobserve(el);
    }
  });
}, { threshold: 0.35 });

achNums.forEach(el => achObserver.observe(el));

// Tilt effect on portrait card
const tiltCard = document.getElementById("tiltCard");
if(tiltCard){
  tiltCard.addEventListener("mousemove", (e) => {
    const r = tiltCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 10;
    const ry = (x - 0.5) * 10;
    tiltCard.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

// Contact form -> mailto with validation
const form = document.getElementById("contactForm");
const errFor = (key) => document.querySelector(`[data-err="${key}"]`);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  errFor("name").textContent = "";
  errFor("email").textContent = "";
  errFor("message").textContent = "";

  let ok = true;
  if(name.length < 2){ errFor("name").textContent = "Please enter your name."; ok = false; }
  if(!isEmail(email)){ errFor("email").textContent = "Please enter a valid email."; ok = false; }
  if(message.length < 10){ errFor("message").textContent = "Message should be at least 10 characters."; ok = false; }
  if(!ok) return;

  const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  const to = "kareemkhdar@gmail.com";
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  form.reset();
});
