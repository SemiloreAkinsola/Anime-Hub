const searchInput = document.getElementById("searchInput");
const animeFilter = document.getElementById("animeFilter");
const clipCards = document.querySelectorAll(".clip-card");

function filterClips() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedAnime = animeFilter.value.toLowerCase();

    clipCards.forEach(function (card) {

        const cardText = card.textContent.toLowerCase();

        const matchesSearch =
            cardText.includes(searchText);

        const matchesAnime =
            selectedAnime === "all" ||
            cardText.includes(selectedAnime);

        if (matchesSearch && matchesAnime) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });
}

searchInput.addEventListener("input", filterClips);

animeFilter.addEventListener("change", filterClips);