


const artists = [
    ["Sanah", "Polska wokalistka znana z utworów popowych.", "Pop"],
    ["Dawid Podsiadło", "Popularny polski piosenkarz i autor tekstów.", "Pop / Rock"],
    ["Taylor Swift", "Amerykańska piosenkarka i autorka tekstów.", "Pop / Country"],
    ["The Weeknd", "Kanadyjski artysta wykonujący muzykę pop i R&B.", "R&B / Pop"],
    ["Eminem", "Amerykański raper znany z wielu przebojów.", "Rap"],
    ["Adele", "Brytyjska wokalistka o charakterystycznym głosie.", "Soul / Pop"]
];



const facts = [
    "Muzyka może poprawiać nastrój i pomagać się zrelaksować.",
    "Fortepian ma zazwyczaj 88 klawiszy.",
    "Najpopularniejszym instrumentem strunowym jest gitara.",
    "Pierwsze nagrania dźwiękowe powstały w XIX wieku.",
    "Muzyka filmowa pomaga budować emocje podczas oglądania filmu."
];



function showArtists() {
    const artistsList = document.getElementById("artists-list");

    artistsList.innerHTML = "";

    artists.forEach(function(artist, index) {
        const card = document.createElement("div");

        card.className = "artist-card";

        card.innerHTML = `
            <span class="artist-number">ARTYSTA 0${index + 1}</span>
            <h3>${artist[0]}</h3>
            <p>${artist[1]}</p>
            <span class="music-genre">${artist[2]}</span>
        `;

        artistsList.appendChild(card);
    });
}



function showRandomFact() {
    const randomNumber = Math.floor(Math.random() * facts.length);

    document.getElementById("daily-fact").textContent =
        facts[randomNumber];
}


function loginUser(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const greeting = document.getElementById("greeting");

    if (username === "") {
        greeting.textContent = "Proszę uzupełnić pole loginu!";
        greeting.style.color = "red";
    } else {
        greeting.textContent = "Witaj " + username + "!";
        greeting.style.color = "#d69aff";
    }
}


showArtists();
showRandomFact();

document.getElementById("login-form")
    .addEventListener("submit", loginUser);
    // Zmiana motywu strony
const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "🌙 Ciemny motyw";
    } else {
        themeButton.textContent = "☀️ Jasny motyw";
    }
});
