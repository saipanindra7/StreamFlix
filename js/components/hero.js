// =========================================
// Hero Slideshow
// =========================================

let featuredMovies = [];
let currentHero = 0;
let heroTimer = null;

// =============================
// Update Hero UI
// =============================
function updateHero(movie) {

    if (!movie) return;

    const hero = document.getElementById("hero");

    hero.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.9)),
        url(${movie.banner})`;

    document.getElementById("movie-title").textContent =
        movie.title;

    document.getElementById("movie-description").textContent =
        movie.description;

    document.getElementById("movie-rating").textContent =
        "⭐ " + movie.rating;

    document.getElementById("movie-year").textContent =
        movie.year;

    document.getElementById("movie-duration").textContent =
        movie.duration;

    document.getElementById("movie-genres").textContent =
        movie.genre.join(" • ");

    updateDots();

}

// =============================
// Create Indicator Dots
// =============================
function createDots() {

    const dotsContainer = document.getElementById("hero-dots");

    dotsContainer.innerHTML = "";

    featuredMovies.forEach((movie, index) => {

        const dot = document.createElement("div");

        dot.className = "hero-dot";

        if (index === currentHero) {

            dot.classList.add("active");

        }

        dot.addEventListener("click", () => {

            currentHero = index;

            updateHero(featuredMovies[currentHero]);

            restartHeroSlider();

        });

        dotsContainer.appendChild(dot);

    });

}

// =============================
// Update Active Dot
// =============================
function updateDots() {

    const dots = document.querySelectorAll(".hero-dot");

    dots.forEach((dot, index) => {

        dot.classList.toggle("active", index === currentHero);

    });

}

// =============================
// Next Hero
// =============================
function nextHero() {

    currentHero++;

    if (currentHero >= featuredMovies.length) {

        currentHero = 0;

    }

    updateHero(featuredMovies[currentHero]);

}

// =============================
// Previous Hero
// =============================
function previousHero() {

    currentHero--;

    if (currentHero < 0) {

        currentHero = featuredMovies.length - 1;

    }

    updateHero(featuredMovies[currentHero]);

}

// =============================
// Start Slider
// =============================
function startHeroSlider() {

    if (heroTimer) {

        clearInterval(heroTimer);

    }

    heroTimer = setInterval(nextHero, 8000);

}

// =============================
// Restart Slider
// =============================
function restartHeroSlider() {

    clearInterval(heroTimer);

    startHeroSlider();

}

// =============================
// Initialize Hero
// =============================
function initializeHero() {

    createDots();

    document
        .getElementById("hero-next")
        .addEventListener("click", () => {

            nextHero();

            restartHeroSlider();

        });

    document
        .getElementById("hero-prev")
        .addEventListener("click", () => {

            previousHero();

            restartHeroSlider();

        });

}