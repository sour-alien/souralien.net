<!-- Doc window template -->
if (!document.getElementById("doc-window")) {
    document.body.insertAdjacentHTML("beforeend", `
        <div id="doc-window" class="window hidden">
            <div class="window-titlebar">
                <span id="window-title"></span>
                <button type="button" class="window-close js-window-close" aria-label="Close">×</button>
            </div>
            <div id="window-content" class="window-content"></div>
        </div>
    `);
}

const docWindow = document.getElementById("doc-window");
const windowTitle = document.getElementById("window-title");
const windowContent = document.getElementById("window-content");

<!-- Populate windows -->
document.querySelectorAll("[data-window]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const key = btn.dataset.window;
        windowTitle.textContent = btn.dataset.title || key;
        windowContent.innerHTML = (window.DOCS && window.DOCS[key]) || "<p>Document not found.</p>";
        docWindow.classList.remove("hidden");
        windowContent.scrollTop = 0;
    });
});

<!-- Close windows with X button -->
document.querySelectorAll(".js-window-close").forEach((btn) => {
    btn.addEventListener("click", () => {
        docWindow.classList.add("hidden");
    });
});

<!-- Close windows with ESC -->
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        docWindow.classList.add("hidden");
    }
});
