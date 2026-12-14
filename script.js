// 1. Automatically set the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Dark / Light Mode Toggle with localStorage Memory
const themeToggle = document.getElementById("theme-toggle");

// Check if the user previously saved light mode
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.textContent = "🌙 Dark";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "🌙 Dark" : "☀️ Light";

  // Save the preference in the browser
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

// 4. Interactive Contact Form Handling
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stops the page from refreshing

  const name = document.getElementById("sender-name").value.trim();
  const message = document.getElementById("sender-message").value.trim();

  if (message.length < 10) {
    formFeedback.textContent = "Please write a message of at least 10 characters.";
    return;
  }

  formFeedback.textContent = `Thanks, ${name}! Your message has been recorded.`;
  contactForm.reset(); // Clears the input fields
});

// 5. Project Details Modal
const projectDetails = {
    engine: {
      badge: "Flagship Goal",
      badgeClass: "planned",
      title: "2D Fighting Game Engine (PC & Mobile)",
      desc: "A custom-built 2D fighting game engine engineered for crisp, frame-accurate combat, rollback-ready netcode, and cross-platform controls.",
      tech: ["C++ / C#", "SDL2 / OpenGL", "State Machines", "Input Buffering"],
      milestones: [
        "Build deterministic 60 FPS game loop and frame-data parser",
        "Implement dynamic hitbox, hurtbox, and collision priority system",
        "Design character state machines for combos, cancels, and special moves",
        "Add touch-screen virtual controls for mobile alongside PC gamepad support"
      ]
    },
    rap: {
      badge: "In Planning",
      badgeClass: "in-progress",
      title: "Lyrical Rap & Vocal Coach App",
      desc: "An interactive mobile companion that analyzes lyrical density, rhyme schemes, rhythm pockets, and pitch delivery to help artists sharpen their pen and vocals.",
      tech: ["Python", "Audio Signal Processing", "NLP / Phonetics", "Mobile UI"],
      milestones: [
        "Highlight multisyllabic and internal rhyme patterns automatically",
        "Visualize flow cadence and syllable placement against beat bars",
        "Provide pitch tracking and breath-control drills for vocalists"
      ]
    },
    edtech: {
      badge: "Upcoming",
      badgeClass: "planned",
      title: "Gamified Coding, Grammar & Language Suite",
      desc: "A trio of interactive learning tools built to turn difficult subjects—programming languages, spoken languages, and advanced grammar—into bite-sized challenges.",
      tech: ["JavaScript / TypeScript", "Python", "LLM APIs", "Interactive Sandboxes"],
      milestones: [
        "Interactive code-completion puzzles for Java, Python, and C++",
        "Context-aware grammar analyzer with clear, rule-based explanations",
        "Spaced-repetition vocabulary and conversational drills for spoken languages"
      ]
    },
    portfolio: {
      badge: "Live",
      badgeClass: "live",
      title: "Personal Developer Portfolio",
      desc: "My home base on the web—built from scratch without heavy frameworks to master core HTML5, CSS3, and JavaScript fundamentals.",
      tech: ["HTML5", "CSS3 Variables", "Vanilla JavaScript", "localStorage"],
      milestones: [
        "Responsive layout with persistent Dark/Light mode toggle",
        "Dynamic category filtering and interactive project roadmap modals",
        "Client-side validated contact form and GitHub Pages deployment"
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
  
      // Populate tech tags
      const techContainer = document.getElementById("modal-tech");
      techContainer.innerHTML = data.tech.map((item) => `<span>${item}</span>`).join("");
  
      // Populate milestone bullet points
      const listContainer = document.getElementById("modal-milestones");
      listContainer.innerHTML = data.milestones.map((step) => `<li>${step}</li>`).join("");
  
      modal.showModal();
    });
  });
  
  // Close when clicking the X button
  closeModalBtn.addEventListener("click", () => modal.close());
  
  // Close when clicking outside the modal box
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
  
