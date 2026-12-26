// doc window template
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

function stopMedia(container) {
    if (!container) return;

    container.querySelectorAll("audio, video").forEach((media) => {
        media.pause();
        media.currentTime = 0;
    });

    container.querySelectorAll("iframe").forEach((iframe) => {
        iframe.src = iframe.src;
    });
}

function initCarousels(container = document) {
    container.querySelectorAll(".carousel").forEach((carousel) => {
        if (carousel.dataset.initialized) return;
        carousel.dataset.initialized = "true";

        // create track
        const items = Array.from(carousel.children);
        if (!items.length) return;

        const track = document.createElement("div");
        track.className = "carousel-track";

        items.forEach((item) => {
            const slide = document.createElement("div");
            slide.className = "carousel-slide";
            slide.appendChild(item);
            track.appendChild(slide);
        });

        carousel.innerHTML = "";
        carousel.appendChild(track);
        carousel.insertAdjacentHTML("beforeend", `
            <div class="carousel-controls">
                <button type="button" class="btn carousel-btn prev" aria-label="Previous">&lt; Prev</button>
                <span class="carousel-counter"></span>
                <button type="button" class="btn carousel-btn next" aria-label="Next">Next &gt;</button>
            </div>
        `);


        // controls
        const slides = track.querySelectorAll(".carousel-slide");
        const prevBtn = carousel.querySelector(".prev");
        const nextBtn = carousel.querySelector(".next");
        const counter = carousel.querySelector(".carousel-counter");
        let currentIndex = 0;
        let isProgrammaticScroll = false;
        let scrollEndTimer = null;

        const updateCounter = () => {
            const activeItem = slides[currentIndex].firstElementChild;
            const caption = activeItem?.dataset.caption?.trim();
            const countText = `${currentIndex + 1}/${slides.length}`;
            counter.textContent = caption ? `${countText}: ${caption}` : countText;
        };

        const goToSlide = (newIndex) => {
            const targetIndex = (newIndex + slides.length) % slides.length;
            if (targetIndex !== currentIndex) {
                stopMedia(slides[currentIndex]);
            }
            currentIndex = targetIndex;
            isProgrammaticScroll = true;
            updateCounter();

            track.scrollTo({
                left: track.clientWidth * currentIndex,
                behavior: "smooth"
            });
        };

        prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
        nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

        track.addEventListener("scroll", () => {
            clearTimeout(scrollEndTimer);
            scrollEndTimer = setTimeout(() => {
                isProgrammaticScroll = false;
            }, 100);

            if (isProgrammaticScroll || track.clientWidth === 0) return;

            const scrolledIndex = Math.round(track.scrollLeft / track.clientWidth);
            if (scrolledIndex !== currentIndex && slides[scrolledIndex]) {
                stopMedia(slides[currentIndex]);
                currentIndex = scrolledIndex;
                updateCounter();
            }
        }, { passive: true });

        updateCounter();
    });
}

// populate windows
document.querySelectorAll("[data-window]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const key = btn.dataset.window;
        windowTitle.textContent = btn.dataset.title || key;
        windowContent.innerHTML = (window.DOCS && window.DOCS[key]) || "<p>Document not found.</p>";
        docWindow.classList.remove("hidden");
        windowContent.scrollTop = 0;

        initCarousels(docWindow);
    });
});

function closeWindow() {
    stopMedia(docWindow);
    docWindow.classList.add("hidden");
}

// close windows with X button
document.querySelectorAll(".js-window-close").forEach((btn) => {
    btn.addEventListener("click", closeWindow);
});

// close windows with ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeWindow();
    }
});
