async function loadHome() {

    try {

        // Load Home HTML
        const html = await loadHTML("views/home.html");
        document.getElementById("app").innerHTML = html;

        // Load Movie Data
        const data = await loadJSON("data/movies.json");

        // =============================
        // Featured Movies
        // =============================

        featuredMovies = data.filter(movie => movie.featured);

        // Reset to first movie
        currentHero = 0;

        // Only initialize if we have featured movies
        if (featuredMovies.length > 0) {

            updateHero(featuredMovies[currentHero]);

            initializeHero();

            startHeroSlider();

        }

        // Trending Row
        const row = document.getElementById("trending-row");

        data.forEach(movie => {
            row.appendChild(createMovieCard(movie));

        });

        initializeCarousels();

    } catch (error) {

        console.error(error);

    }
}

loadHome();

