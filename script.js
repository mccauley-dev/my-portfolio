// 1. Automatically set the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Dark / Light Mode Toggle with localStorage Memory
const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.textContent = "🌙 Dark";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "🌙 Dark" : "☀️ Light";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// 3. Project Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 4. Interactive Contact Form (Supports Web3Forms real email + local fallback)
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const submitBtn = document.getElementById("submit-btn");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("sender-name").value.trim();
  const email = document.getElementById("sender-email").value.trim();
  const message = document.getElementById("sender-message").value.trim();
  const accessKey = document.getElementById("web3forms-key").value.trim();

  if (message.length < 10) {
    formFeedback.textContent = "Please write a message of at least 10 characters.";
    return;
  }

  // If no Web3Forms key is added yet, show clean local confirmation
  if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
    formFeedback.textContent = `Thanks, ${name}! Your message has been validated and recorded.`;
    contactForm.reset();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    const response = await fetch("https://web3forms.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ access_key: accessKey, name, email, message })
    });
    const result = await response.json();

    if (result.success) {
      formFeedback.textContent = `Thanks, ${name}! Your message was delivered straight to my inbox.`;
      contactForm.reset();
    } else {
      formFeedback.textContent = "Something went wrong—please try emailing me directly.";
    }
  } catch (error) {
    formFeedback.textContent = "Network error—please try emailing me directly.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});

// 5. Project Details Modal
const projectDetails = {
  engine: {
    badge: "Playable Prototype",
    badgeClass: "live",
    title: "2D Fighting Game Engine (PC & Mobile)",
    desc: "A custom-built 60 FPS 2D fighting game engine featuring frame-accurate combat, 10-frame input buffering, Gatling combo cancels, collision pushboxes, projectiles, and mobile touch controls.",
    tech: ["HTML5 Canvas", "Vanilla JS (ES6)", "State Machines", "Frame Data", "Multi-Touch API"],
    milestones: [
      "Built deterministic 60 FPS game loop with startup, active, and recovery frame data",
      "Implemented crouching hurtbox compression, auto-facing, and solid collision pushboxes",
      "Engineered 10-frame input buffer, Gatling cancels, 3-stock Manifest Gauge, and projectiles",
      "Added 4-mode Training Dummy AI and responsive mobile arcade touch controls"
    ],
    liveUrl: "https://github.io"
  },
  portfolio: {
    badge: "Live",
    badgeClass: "live",
    title: "Personal Developer Portfolio",
    desc: "My home base on the web—engineered without heavy frameworks to master semantic HTML5, modern CSS Grid/variables, glassmorphism, and vanilla JavaScript.",
    tech: ["HTML5", "Modern CSS3", "JavaScript", "localStorage", "GitHub Pages"],
    milestones: [
      "Glassmorphic sticky navbar, subtle grid backdrop, and persistent Dark/Light theme toggle",
      "Dynamic category filtering and interactive project roadmap modals with live demo links",
      "Client-side validated contact form with Web3Forms API integration"
    ],
    liveUrl: "https://github.io"
  },
  edtech: {
    badge: "Next Up",
    badgeClass: "in-progress",
    title: "Gamified Coding, Grammar & Language Suite",
    desc: "Interactive learning tools designed to turn difficult subjects—programming syntax, advanced grammar, and spoken languages—into bite-sized, rewarding challenges.",
    tech: ["JavaScript / TypeScript", "Python", "Interactive Code Runner", "localStorage XP"],
    milestones: [
      "Interactive code-completion and bug-hunting puzzles for JavaScript, Python, and Java",
      "XP progression, daily streaks, and line-by-line logic breakdowns",
      "Rule-based grammar analyzer and spaced-repetition vocabulary drills"
    ]
  },
  rap: {
    badge: "In Planning",
    badgeClass: "planned",
    title: "Lyrical Rap & Vocal Coach App",
    desc: "An interactive companion that analyzes lyrical density, multisyllabic rhyme schemes, rhythm pockets, and vocal pitch to help artists sharpen their pen and delivery.",
    tech: ["Python", "Audio Signal Processing", "NLP / Phonetics", "Mobile UI"],
    milestones: [
      "Highlight multisyllabic and internal rhyme patterns automatically",
      "Visualize flow cadence and syllable placement against beat bars",
      "Provide pitch tracking and breath-control drills for vocalists"
    ]
  }
};

const modal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal");

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.getAttribute("data-project");
    const data = projectDetails[key];
    if (!data) return;

    const badgeEl = document.getElementById("modal-badge");
    badgeEl.textContent = data.badge;
    badgeEl.className = `badge ${data.badgeClass}`;

    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-desc").textContent = data.desc;

    const techContainer = document.getElementById("modal-tech");
    techContainer.innerHTML = data.tech.map((item) => `<span>${item}</span>`).join("");

    const listContainer = document.getElementById("modal-milestones");
    listContainer.innerHTML = data.milestones.map((step) => `<li>${step}</li>`).join("");

    const liveLinkEl = document.getElementById("modal-live-link");
    if (data.liveUrl) {
      liveLinkEl.href = data.liveUrl;
      liveLinkEl.classList.remove("hidden");
    } else {
      liveLinkEl.classList.add("hidden");
    }

    modal.showModal();
  });
});

closeModalBtn.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});
