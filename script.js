document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("activitySearch");
  const filterSelect = document.getElementById("activityFilter");
  const activityGrid = document.getElementById("activityGrid");

  if (!searchInput || !filterSelect || !activityGrid) return;

  const cards = activityGrid.querySelectorAll(".activity-card");

  const noResults = document.createElement("p");
  noResults.textContent = "No activities found. Try another search.";
  noResults.style.display = "none";
  noResults.id = "noActivityResults";
  activityGrid.insertAdjacentElement("afterend", noResults);

  function filterActivities() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = filterSelect.value.toLowerCase();

    let visibleCount = 0;

    cards.forEach(card => {
      const cardText = card.textContent.toLowerCase();
      const category = card.querySelector(".card-label")
        ?.textContent.toLowerCase().trim() || "";

      const matchesSearch = cardText.includes(searchText);
      const matchesCategory =
        selectedCategory === "all" || category === selectedCategory;

      const showCard = matchesSearch && matchesCategory;

      card.style.display = showCard ? "" : "none";

      if (showCard) visibleCount++;
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
  }

  searchInput.addEventListener("input", filterActivities);
  filterSelect.addEventListener("change", filterActivities);
});

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".resource-filter");
  const resourceCards = document.querySelectorAll(
    ".explore-section .resource-card"
  );

  if (!filterButtons.length || !resourceCards.length) return;

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      resourceCards.forEach(card => {
        const category = card.dataset.category;
        const showCard =
          selectedFilter === "all" || category === selectedFilter;

        card.style.display = showCard ? "" : "none";
      });
    });
  });
});
