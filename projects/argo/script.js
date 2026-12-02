// ========================================
// SHARED PROJECT NAVIGATION
// ========================================

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("project-nav-container");

  if (!container) return;

  try {
    const response = await fetch("project-nav.html");

    if (!response.ok) {
      throw new Error("Unable to load project navigation");
    }

    container.innerHTML = await response.text();

    // Identify the current page
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";

    // Highlight the active navigation link
    container.querySelectorAll(".project-nav a").forEach(link => {
      const linkPage = link.getAttribute("href");

      if (linkPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });

  } catch (error) {
    console.error("Project navigation error:", error);
  }
});
