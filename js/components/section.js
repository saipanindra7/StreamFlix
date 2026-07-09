function createSection(title, id) {

    const section = document.createElement("section");

    section.className = "movie-section";

    section.innerHTML = `

        <div class="section-header">

            <h2>${title}</h2>

            <div class="section-controls">

                <button class="scroll-left">

                    ←

                </button>

                <button class="scroll-right">

                    →

                </button>

            </div>

        </div>

        <div class="movie-row" id="${id}">

        </div>

    `;

    return section;

}