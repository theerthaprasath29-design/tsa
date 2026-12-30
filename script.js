const moods = document.querySelectorAll(".mood");

moods.forEach((mood) => {
  mood.addEventListener("click", () => {
    moods.forEach((item) => {
      item.classList.remove("selected");
      item.setAttribute("aria-checked", "false");
    });
    mood.classList.add("selected");
    mood.setAttribute("aria-checked", "true");
  });
});

const intensity = document.getElementById("intensity");
const intensityValue = document.getElementById("intensityValue");

intensity.addEventListener("input", () => {
  const value = Number(intensity.value);
  intensityValue.textContent = `${value} / 10`;
  const percentage = ((value - 1) / 9) * 100;
  intensity.style.background = `linear-gradient(to right, #72a28f ${percentage}%, #edf0ed ${percentage}%)`;
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("completeCheckin").addEventListener("click", () => {
  const mood = document.querySelector(".mood.selected").dataset.mood;
  showToast(`Check-in saved — feeling ${mood.toLowerCase()} today`);
});

document.querySelectorAll(".habit").forEach((habit) => {
  habit.addEventListener("click", () => {
    habit.classList.toggle("done");
  });
});

const dashboard = document.querySelector(".dashboard");
const sectionPage = document.getElementById("sectionPage");
const dashboardCards = [...dashboard.children];
const sectionDetails = {
  Learning: {
    title: "Emotional learning",
    description: "Lessons and progress tracking are not available yet. Your learning center will appear here when it’s ready.",
  },
  Community: {
    title: "Peer community",
    description: "The anonymous community is not connected yet. No posts or messages are shared from this preview.",
  },
  Profile: {
    title: "Your profile",
    description: "Profile preferences and saved activities are not available yet in this preview.",
  },
};

function setView(view) {
  document.querySelectorAll(".nav-item").forEach((nav) => {
    const isActive = nav.dataset.view === view;
    nav.classList.toggle("active", isActive);
    if (isActive) nav.setAttribute("aria-current", "page");
    else nav.removeAttribute("aria-current");
  });

  const visibleCards = {
    Dashboard: dashboardCards,
    "Check-in": [document.querySelector(".checkin-card")],
    Habits: [document.querySelector(".habits-card")],
    Insights: [document.querySelector(".trend-card"), document.querySelector(".insight-card")],
  }[view];

  if (visibleCards) {
    sectionPage.hidden = true;
    dashboard.hidden = false;
    dashboardCards.forEach((card) => { card.hidden = !visibleCards.includes(card); });
    return;
  }

  dashboard.hidden = true;
  sectionPage.hidden = false;
  document.getElementById("sectionKicker").textContent = view.toUpperCase();
  document.getElementById("sectionTitle").textContent = sectionDetails[view].title;
  document.getElementById("sectionDescription").textContent = sectionDetails[view].description;
}

document.querySelectorAll("[data-view]").forEach((item) => {
  item.addEventListener("click", () => setView(item.dataset.view));
});
document.querySelector(".avatar").addEventListener("click", () => setView("Profile"));
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  setView("Dashboard");
});

const helpModal = document.getElementById("helpModal");
document.getElementById("helpButton").addEventListener("click", () => {
  helpModal.classList.add("open");
  helpModal.setAttribute("aria-hidden", "false");
});
document.getElementById("closeModal").addEventListener("click", closeModal);
helpModal.addEventListener("click", (event) => {
  if (event.target === helpModal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
function closeModal() {
  helpModal.classList.remove("open");
  helpModal.setAttribute("aria-hidden", "true");
}
