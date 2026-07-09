async function getMovies() {
    return await loadJSON("data/movies.json");
}

async function getFeaturedMovie() {
    const movies = await getMovies();

    return movies.find(movie => movie.featured);
}

async function getMoviesByGenre(genre) {

    const movies = await getMovies();

    return movies.filter(movie =>
        movie.genre.includes(genre)
    );

}