const searchInput = document.querySelector("#schedule-search");
const scheduleRows = [...document.querySelectorAll("#schedule-rows tr")];
const emptyState = document.querySelector("#schedule-empty");
const menuToggle = document.querySelector("#menu-toggle");
const sidebar = document.querySelector("#sidebar");

const now = new Date();
const dateLabel = new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric"
}).format(now);
const fullDate = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric"
}).format(now);

document.querySelector("#today-date").textContent = dateLabel;
document.querySelector("#welcome-date").textContent = fullDate.toUpperCase();
document.querySelector("h1").firstChild.textContent = `${now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening"}, Jordan `;

const academicYearStart = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
document.querySelector(".page-footer span").textContent = `Academic year ${academicYearStart}–${String(academicYearStart + 1).slice(-2)}`;

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleRows = 0;

    scheduleRows.forEach((row) => {
        const matches = row.textContent.toLowerCase().includes(query);
        row.hidden = !matches;
        if (matches) visibleRows += 1;
    });

    emptyState.hidden = visibleRows !== 0;
});

const todoChecks = [...document.querySelectorAll(".todo-check")];
const todoCount = document.querySelector("#todo-count");

function updateTodoCount() {
    const remaining = todoChecks.filter((checkbox) => !checkbox.checked).length;
    todoCount.textContent = `${remaining} left`;
}

todoChecks.forEach((checkbox) => checkbox.addEventListener("change", updateTodoCount));

menuToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

sidebar.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        sidebar.querySelector(".nav-link.active")?.classList.remove("active");
        link.classList.add("active");
    });
});
