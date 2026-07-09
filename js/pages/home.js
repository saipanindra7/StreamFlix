async function loadHomepage() {

    const featured = await getFeaturedMovie();

    loadHero(featured);

}

function loadHero(movie){

    document.getElementById("movie-title").textContent =
        movie.title;

    document.getElementById("movie-description").textContent =
        movie.description;

    document.getElementById("hero").style.backgroundImage =
        `
        linear-gradient(
        rgba(0,0,0,.6),
        rgba(0,0,0,.9)),
        url(${movie.banner})
        `;

}