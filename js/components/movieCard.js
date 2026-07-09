function createMovieCard(movie) {

    const card = document.createElement("div");

    card.className = "movie-card";

    card.innerHTML = `

        <div class="poster">

            <img src="${movie.poster}" alt="${movie.title}">

            <div class="quality">

                ${movie.quality}

            </div>

            <div class="poster-overlay">

                <button class="watch-btn">

                    ▶ Watch

                </button>

                <div class="overlay-actions">

                    <button>❤</button>

                    <button>＋</button>

                    <button>ℹ</button>

                </div>

            </div>

        </div>

        <div class="movie-info">

            <h3>${movie.title}</h3>

            <p>

                ⭐ ${movie.rating}

                •

                ${movie.duration}

            </p>

        </div>

    `;

    return card;

}