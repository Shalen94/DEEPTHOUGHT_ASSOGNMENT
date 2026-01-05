const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  sidebar.classList.toggle("closed");

  toggleBtn.textContent = sidebar.classList.contains("active") ? "←" : "→";
});
function toggleThread() {
  const content = document.getElementById("threadContent");
  const arrow = document.getElementById("arrow");

  if (content.style.display === "none" || content.style.display === "") {
    content.style.display = "block";
    arrow.textContent = "▲";
  } else {
    content.style.display = "none";
    arrow.textContent = "▼";
  }
}
function toggleAccordion(header) {
    const accordion = header.parentElement;
    accordion.classList.toggle("active");
  }

document.querySelector(".close").onclick = () => {
  document.querySelector(".notice-bar").style.display = "none";
};
