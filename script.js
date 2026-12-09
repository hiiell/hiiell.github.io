const lastUpdated = "Last updated: December 09, 2026";
const special = "Some day, One day 0:49";

document.querySelectorAll(".last-updated").forEach(el => {
    el.textContent = lastUpdated;
});

document.querySelectorAll(".special").forEach(el => {
    el.textContent = special;
});

const emailLink = document.querySelector(".email-link");

if (emailLink) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
        || window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    if (!isMobile) {
        const emailAddress = emailLink.getAttribute("href").replace(/^mailto:/, "");
        emailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`;
        emailLink.target = "_blank";
        emailLink.rel = "noopener noreferrer";
    }
}

function unfinished() {
    alert("unfinished yet");
}

const themeToggle = document.getElementById("themeToggle");

let currentTheme = localStorage.getItem("theme") || "dark";

const MOON_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SUN_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;

function updateThemeLabel() {
    if (themeToggle) {
        const isDark = currentTheme === "dark";
        themeToggle.innerHTML = isDark ? MOON_ICON : SUN_ICON;
        themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        themeToggle.title = isDark ? "Dark mode" : "Light mode";
    }
}

function applyTheme(theme) {
    document.body.dataset.theme = theme;
    updateThemeLabel();
}

applyTheme(currentTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", currentTheme);
        applyTheme(currentTheme);
    });
}

const backToTop = document.getElementById("backToTop");
const pageTitle = document.querySelector(".title");

if (backToTop && pageTitle) {
    const titleObserver = new IntersectionObserver(([entry]) => {
        backToTop.classList.toggle("show", !entry.isIntersecting);
    }, { threshold: 0 });

    titleObserver.observe(pageTitle);

    backToTop.addEventListener("click", () => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
}

(function () {
    const collectionData = {
        "books": {
            type: "grid",
            title: "books",
            defaultSort: { col: "date", dir: -1 },
            sortOptions: [
                { label: "A–Z", col: "name" },
                { label: "Date", col: "date" }
            ],
            items: [
              {
                name: "tes",
                assets: ["assets/collections/"],
                description: "tes",
                date: "2025-09-25"
              }
            ]
        },
        "movies": {
            type: "table",
            title: "Movies",
            defaultSort: { col: "0", dir: 1 },
            sortOptions: [
                { label: "A–Z", col: "0" },
                { label: "Plot", col: "1" },
                { label: "Acting", col: "2" },
                { label: "Pacing", col: "3" },
                { label: "Visuals", col: "4" },
                { label: "Writing", col: "5" },
                { label: "Ending", col: "6" },
                { label: "Overall", col: "7" }
            ],
            starCols: [1, 2, 3, 4, 5, 6],
            ratingCol: 7,
            columns: ["Title", "Plot", "Acting", "Pacing", "Visuals", "Writing", "Ending", "Overall"],
            // Imported from Letterboxd diary CSV (B1 dedupe, Overall uses Rating*1.9) - @{Big Pickle}
            rows: [
                {
                    image: "",
                    cells: ["(500) Days of Summer", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "assets/collections/movies/forrestgump-1994.jpg",
                    cells: ["Forrest Gump", 4.5, 5, 5, 5, 5, 5, "9.8/10"]
                },
                {
                    image: "",
                    cells: ["Green Book", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars: Episode I – The Phantom Menace", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Princess Mononoke", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Get Out", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Parasite", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars: Episode II – Attack of the Clones", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars: Episode III – Revenge of the Sith", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "assets/collections/movies/empirestrikeback-1980.jpg",
                    cells: ["Star Wars : The Empire Strike Back", 4.5, 5, 5, 4.5, 5, 5, "9.6/10"]
                },
                {
                    image: "",
                    cells: ["Return of the Jedi", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars: The Force Awakens", 0, 0, 0, 0, 0, 0, "3.8/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars: The Last Jedi", 0, 0, 0, 0, 0, 0, "3.8/10"]
                },
                {
                    image: "",
                    cells: ["Wreck-It Ralph", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Star Wars: The Rise of Skywalker", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Cast Away", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Harry Potter and the Philosopher's Stone", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["The Green Mile", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Whisper of the Heart", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Saving Private Ryan", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Escape from Alcatraz", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["The Siege at Thorn High", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["The Core", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Despicable Me", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Despicable Me 2", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Rocky IV", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["World War Z", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Toy Story", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Toy Story 2", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Toy Story 3", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Toy Story 4", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Captain Phillips", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["The Nun", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Inside Out", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["The Wind Rises", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Kingsman: The Secret Service", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Bruce Almighty", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["The Texas Chainsaw Massacre", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Catch Me If You Can", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["A Man Called Otto", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Shutter Island", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Guardians of the Galaxy", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Sew Torn", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["El Camino: A Breaking Bad Movie", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["The Terminator", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Terminator 2: Judgment Day", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Moonfall", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Greenland", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["The Astronaut", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Terminator 3: Rise of the Machines", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Geostorm", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["The Quake", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["The Terminal", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["American Psycho", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Men in Black", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Men in Black II", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["The Pursuit of Happyness", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["One Battle After Another", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Bridge to Terabithia", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["The Social Network", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Oblivion", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Home Alone", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Boruto: Naruto the Movie", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["The Hunt", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["John Wick", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["John Wick: Chapter 2", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["John Wick: Chapter 3 – Parabellum", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["John Wick: Chapter 4", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Fight Club", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Rogue One: A Star Wars Story", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Yesterday", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Obi-Wan Kenobi", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Stranger Things 5: The Finale", 0, 0, 0, 0, 0, 0, "3.8/10"]
                },
                {
                    image: "",
                    cells: ["Chernobyl", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Se7en", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["The Matrix", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Rudy Habibie", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Habibie & Ainun", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "assets/collections/movies/aclockworkorange-1971.jpg",
                    cells: ["A Clockwork Orange", 5, 5, 5, 5, 5, 4.5, "9.8/10"]
                },
                {
                    image: "",
                    cells: ["Back to the Future", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Back to the Future Part II", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Back to the Future Part III", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Bolt", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Pulp Fiction", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Dead Poets Society", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["The Wolf of Wall Street", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Yowis Ben", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Project Hail Mary", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["The Martian", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Bohemian Rhapsody", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Nowhere Boy", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["13 Going on 30", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Titanic", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["First Blood", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Rambo: First Blood Part II", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Kingsman: The Golden Circle", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Rambo III", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Rambo", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man 2", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man 3", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Rush Hour", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Rush Hour 2", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Rush Hour 3", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "assets/collections/movies/theodyssey-2026.jpg",
                    cells: ["The Odyssey", 4.5, 5, 5, 5, 4.5, 5, "9.6/10"]
                },
                {
                    image: "",
                    cells: ["Dune", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Dune: Part Two", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["The Medium", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["The Last House", 0, 0, 0, 0, 0, 0, "4.8/10"]
                },
                {
                    image: "",
                    cells: ["Obsession", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man: Brand New Day", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["The Good, the Bad and the Ugly", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Agent Kim Reactivated", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Inglourious Basterds", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Ghost in the Cell", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["The Matrix Reloaded", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Batman Begins", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["The Dark Knight", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["The Dark Knight Rises", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Eyes Wide Shut", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Arrival", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Coraline", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "assets/collections/movies/djangounchained-2012.jpg",
                    cells: ["Django Unchained", 4.5, 5, 4.5, 4.5, 5, 5, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Rise of the Planet of the Apes", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Dawn of the Planet of the Apes", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Iron Man", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Iron Man 2", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Thor", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Captain America: The First Avenger", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["The Avengers", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Iron Man 3", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Thor: The Dark World", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Avengers: Age of Ultron", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Captain America: Civil War", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Doctor Strange", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Guardians of the Galaxy Vol. 2", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man: Homecoming", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Thor: Ragnarok", 0, 0, 0, 0, 0, 0, "8.6/10"]
                },
                {
                    image: "",
                    cells: ["Avengers: Infinity War", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Captain Marvel", 0, 0, 0, 0, 0, 0, "5.7/10"]
                },
                {
                    image: "",
                    cells: ["Avengers: Endgame", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["Loki", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man: Far From Home", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Spider-Man: No Way Home", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["The Grand Budapest Hotel", 0, 0, 0, 0, 0, 0, "9.5/10"]
                },
                {
                    image: "",
                    cells: ["A Complete Unknown", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "",
                    cells: ["Doctor Strange in the Multiverse of Madness", 0, 0, 0, 0, 0, 0, "4.8/10"]
                },
                {
                    image: "",
                    cells: ["The Invite", 0, 0, 0, 0, 0, 0, "7.6/10"]
                },
                {
                    image: "",
                    cells: ["Steve Jobs", 0, 0, 0, 0, 0, 0, "6.7/10"]
                },
                {
                    image: "assets/collections/movies/paprika-2006.jpg",
                    cells: ["Paprika", 4.5, 4.5, 4, 5, 5, 4.5, "9.2/10"]
                },
                {
                    image: "assets/collections/movies/paristexas-1984.jpg",
                    cells: ["Paris, Texas", 4.5, 5, 5, 5, 5, 5, "9.8/10"]
                }
            ]
      },
      "elsewhere": {
            type: "links",
            title: `"somewhere between who i was and who i'm becoming, i keep finding pieces of myself."`,
            items: [
                {
                    name: "Instagram",
                    handle: "@hihilalal_",
                    url: "https://instagram.com/hihilalal_",
                    icon: "instagram"
                },
                {
                    name: "Duolingo",
                    handle: "@hilalunivers",
                    url: "https://www.duolingo.com/profile/Hilalunivers",
                    icon: "duolingo"
                },
                {
                    name: "Letterboxd",
                    handle: "HilalUnivers",
                    url: "https://letterboxd.com/HilalUnivers/",
                    icon: "letterboxd"
                },
                {
                    name: "LinkedIn",
                    handle: "@hilalunivers",
                    url: "https://www.linkedin.com/in/hilalunivers/",
                    icon: "linkedin"
                },
                {
                    name: "Email",
                    handle: "hilalalr08@gmail.com",
                    url: "mailto:hilalalr08@gmail.com",
                    icon: "email"
                },
            ]
      }
    };

    const elsewhereIcons = {
        instagram: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
        duolingo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14.484 18.213c1.142 1.033 2.657 1.662 4.316 1.662l.294-.001c1.985-.038 3.749-.976 4.905-2.422v1.98c0 2.522-2.043 4.568-4.567 4.568H4.569C2.045 23.998.002 21.954.002 19.43v-1.92c1.181 1.443 2.976 2.365 4.985 2.365l.35-.001c1.61-.027 3.076-.646 4.191-1.648.555.764 1.456 1.26 2.473 1.26 1.023 0 1.928-.502 2.483-1.273zm-5.349-.996c-.989 1.022-2.375 1.658-3.909 1.658h-.239c-2.229 0-4.146-1.343-4.987-3.262v-7.16c.281-.64.68-1.216 1.169-1.699-.035-.731.132-1.469.511-2.128.256-.44.867-.504 1.21-.124l.766.851c.007-.003.014-.003.021-.005-.098-.78.037-1.587.419-2.308.24-.45.757-.53 1.114-.164 0 0 3.939 3.979 4.035 4.084 1.542 1.348 4.066 1.287 5.686-.18.002-.003.007-.005.009-.007.042-.042 3.855-3.9 3.855-3.9.3361-.3451.8619-.3101 1.113.164.385.724.518 1.535.417 2.32.002.001.003.001.004.002l.007.002c.001 0 .002 0 .003.001l.776-.86c.342-.38.954-.316 1.207.124.387.673.553 1.427.509 2.173.496.501.897 1.099 1.169 1.762v6.941c-.816 1.978-2.761 3.373-5.032 3.373H18.8c-1.547 0-2.945-.648-3.936-1.686a.8386.8386 0 0 0-.009-.067c.313-.017.528-.162.688-.33.152-.16.299-.397.299-.776 0 0-.022-.312-.024-.324.693.767 1.696 1.249 2.811 1.249 2.092 0 3.787-1.696 3.787-3.787v-2.243c0-2.092-1.697-3.787-3.787-3.787-2.093 0-3.787 1.695-3.787 3.787v2.243c0 .266.027.526.079.776-.712-.784-1.744-1.278-2.842-1.278-1.239 0-2.339.523-3.064 1.355.063-.274.097-.56.097-.853v-2.243c0-2.092-1.697-3.787-3.788-3.787-2.09 0-3.787 1.695-3.787 3.787v2.243c0 2.093 1.697 3.787 3.787 3.787 1.151 0 2.182-.513 2.876-1.322-.008.035-.039.395-.039.395 0 .378.147.616.298.775.16.168.374.312.688.331a.7783.7783 0 0 0-.012.097zm.997.073c.729.131 1.733.305 1.792.305h.157c.059 0 1.789-.303 1.789-.303-.327.705-1.041 1.194-1.869 1.194-.829 0-1.543-.49-1.869-1.196zm-.971-1.379c.246-1.313 1.462-2.259 2.918-2.259 1.324 0 2.521.97 2.763 2.259v.105c0 .082-.029.115-.103.106l-2.658.473h-.157l-2.66-.476c-.075.01-.103-.023-.103-.105Zm8.023-6.392c.255-.14.549-.22.861-.22.992 0 1.798.804 1.798 1.798v1.919c0 .991-.804 1.797-1.798 1.797-.991 0-1.797-.803-1.797-1.797v-1.542c.034.003.068.005.103.005.64 0 1.16-.518 1.16-1.156 0-.312-.125-.596-.327-.804zM5.162 9.461c.227-.104.48-.162.746-.162.991 0 1.798.804 1.798 1.798v1.919c0 .991-.804 1.797-1.798 1.797-.991 0-1.797-.803-1.797-1.797v-1.571c.089.022.182.034.278.034.641 0 1.16-.518 1.16-1.156 0-.342-.149-.65-.387-.862ZM.002 6.554V4.568C.002 2.044 2.045 0 4.569 0h14.865c2.522 0 4.565 2.044 4.565 4.568v2.041a5.1847 5.1847 0 0 0-.164-.197 4.8592 4.8592 0 0 0-.646-2.284c-.433-.754-1.315-1.037-2.07-.786a4.785 4.785 0 0 0-.327-.774h-.001c-.287-.54-.758-.835-1.248-.908-.493-.073-1.033.072-1.464.515l-3.82 3.864c-1.226 1.11-3.127 1.199-4.313.205-.103-.109-4.025-4.071-4.025-4.071-.427-.438-.966-.584-1.46-.51-.489.073-.961.367-1.248.907v.002c-.133.25-.241.508-.327.771-.753-.252-1.635.029-2.071.782 0 0-.001.001-.001.002-.4.694-.613 1.459-.645 2.23-.057.065-.113.13-.167.197z"/></svg>',
        letterboxd: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8.224 14.352a4.447 4.447 0 0 1-3.775 2.092C1.992 16.444 0 14.454 0 12s1.992-4.444 4.45-4.444c1.592 0 2.988.836 3.774 2.092-.427.682-.673 1.488-.673 2.352s.246 1.67.673 2.352zM15.101 12c0-.864.247-1.67.674-2.352-.786-1.256-2.183-2.092-3.775-2.092s-2.989.836-3.775 2.092c.427.682.674 1.488.674 2.352s-.247 1.67-.674 2.352c.786 1.256 2.183 2.092 3.775 2.092s2.989-.836 3.775-2.092A4.42 4.42 0 0 1 15.1 12zm4.45-4.444a4.447 4.447 0 0 0-3.775 2.092c.427.682.673 1.488.673 2.352s-.246 1.67-.673 2.352a4.447 4.447 0 0 0 3.775 2.092C22.008 16.444 24 14.454 24 12s-1.992-4.444-4.45-4.444z"/></svg>',
        linkedin: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
        email: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67z"/><path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908z"/></svg>',
        link: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
        
    };

    const overlay = document.getElementById("modal-overlay");
    if (!overlay) return;

    const modalTitle = document.getElementById("modal-title");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");
    const searchInput = document.getElementById("modal-search");
    const sortControls = document.getElementById("modal-sort");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    let currentKey = null;
    let sortState = { col: null, dir: -1 };

    function parseRating(str) {
        return parseFloat(str) || 0;
    }

    function formatDate(dateStr) {
        const d = new Date(dateStr + "T00:00:00");
        if (Number.isNaN(d.getTime())) return dateStr || "";
        return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    }

    function renderStars(val) {
        if (val === null || val === undefined || val === "") {
            return '<span class="star-na">—</span>';
        }
        const num = parseFloat(val) || 0;
        let html = "";
        for (let i = 1; i <= 5; i++) {
            if (num >= i) {
                html += '<span class="star-f">★</span>';
            } else if (num >= i - 0.5) {
                html += '<span class="star-hw"><span class="star-he">☆</span><span class="star-hf">★</span></span>';
            } else {
                html += '<span class="star-e">☆</span>';
            }
        }
        return html;
    }

    function openLightbox(src, alt) {
        if (!lightbox || !lightboxImg || !src) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt || "";
        lightbox.classList.add("open");
    }

    function makeMedia(assets, alt) {
        const valid = (assets || []).filter(Boolean);
        if (!valid.length) return null;

        if (valid.length === 1) {
            const img = document.createElement("img");
            img.src = valid[0];
            img.className = "modal-project-img";
            img.alt = alt || "";
            img.style.cursor = "zoom-in";
            img.addEventListener("click", (e) => {
                e.stopPropagation();
                openLightbox(valid[0], alt);
            });
            return img;
        }

        let idx = 0;
        const wrap = document.createElement("div");
        wrap.className = "carousel-wrap";

        const img = document.createElement("img");
        img.src = valid[0];
        img.className = "modal-project-img";
        img.alt = alt || "";
        img.style.cursor = "zoom-in";
        img.addEventListener("click", (e) => {
            e.stopPropagation();
            openLightbox(valid[idx], alt);
        });

        const prev = document.createElement("button");
        prev.className = "carousel-btn carousel-prev";
        prev.textContent = "‹";
        prev.addEventListener("click", (e) => {
            e.stopPropagation();
            idx = (idx - 1 + valid.length) % valid.length;
            img.src = valid[idx];
        });

        const next = document.createElement("button");
        next.className = "carousel-btn carousel-next";
        next.textContent = "›";
        next.addEventListener("click", (e) => {
            e.stopPropagation();
            idx = (idx + 1) % valid.length;
            img.src = valid[idx];
        });

        wrap.append(img, prev, next);
        return wrap;
    }

    function renderContent() {
        const data = collectionData[currentKey];
        if (!data) return;

        const q = searchInput ? searchInput.value.toLowerCase().trim() : "";
        modalBody.innerHTML = "";
        modalBody.classList.remove("modal-body--grid");

        if (data.type === "grid") {
            modalBody.classList.add("modal-body--grid");
            let items = data.items.filter(item =>
                !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
            );

            if (sortState.col) {
                items = items.slice().sort((a, b) => {
                    if (sortState.col === "name") return a.name.localeCompare(b.name) * sortState.dir;
                    if (sortState.col === "date") return (new Date(a.date) - new Date(b.date)) * sortState.dir;
                    return 0;
                });
            }

            items.forEach(item => {
                const card = document.createElement("div");
                card.className = "modal-project";

                const media = makeMedia(item.assets, item.name);
                if (media) card.appendChild(media);

                const info = document.createElement("div");
                info.className = "modal-project-info";
                const dateHtml = item.date ? `<div class="modal-project-date">${formatDate(item.date)}</div>` : "";
                info.innerHTML = `
                    <div class="modal-project-name">${item.name}</div>
                    <div class="modal-project-desc">${item.description}</div>
                    ${dateHtml}
                `;
                card.appendChild(info);
                modalBody.appendChild(card);
            });
        } else if (data.type === "links") {
            const grid = document.createElement("div");
            grid.className = "elsewhere-grid";

            data.items.forEach(item => {
                const card = document.createElement("a");
                card.className = "elsewhere-card";
                card.href = item.url;
                card.target = "_blank";
                card.rel = "noopener noreferrer";

                const top = document.createElement("span");
                top.className = "elsewhere-card-top";

                const icon = document.createElement("span");
                icon.className = "elsewhere-icon";
                const iconKey = String(item.icon || "").toLowerCase();
                icon.innerHTML = elsewhereIcons[iconKey] || elsewhereIcons.link;

                const arrow = document.createElement("span");
                arrow.className = "elsewhere-arrow";
                arrow.textContent = "↗";
                arrow.setAttribute("aria-hidden", "true");

                top.append(icon, arrow);

                const name = document.createElement("span");
                name.className = "elsewhere-name";
                name.textContent = item.name;

                card.append(top, name);

                if (item.handle) {
                    const handle = document.createElement("span");
                    handle.className = "elsewhere-handle";
                    handle.textContent = item.handle;
                    card.appendChild(handle);
                }

                grid.appendChild(card);
            });

            modalBody.appendChild(grid);
        } else if (data.type === "table") {
            let rows = data.rows.filter(row =>
                !q || row.cells.some(cell => String(cell).toLowerCase().includes(q))
            );

            const starCols = data.starCols || [];
            const ratingCol = data.ratingCol ?? -1;

            if (sortState.col !== null) {
                const col = parseInt(sortState.col, 10);
                rows = rows.slice().sort((a, b) => {
                    if (col === ratingCol) {
                        return (parseRating(a.cells[col]) - parseRating(b.cells[col])) * sortState.dir;
                    }
                    if (starCols.includes(col)) {
                        return ((parseFloat(a.cells[col]) || 0) - (parseFloat(b.cells[col]) || 0)) * sortState.dir;
                    }
                    return String(a.cells[col]).localeCompare(String(b.cells[col])) * sortState.dir;
                });
            }

            const hasImages = rows.some(r => r.image);
            const wrapper = document.createElement("div");
            wrapper.className = "table-wrap";
            wrapper.style.overflowX = "auto";

            const table = document.createElement("table");
            table.className = "collection-table";

            const thead = document.createElement("thead");
            const hr = document.createElement("tr");
            if (hasImages) hr.appendChild(document.createElement("th"));
            data.columns.forEach(col => {
                const th = document.createElement("th");
                th.textContent = col;
                hr.appendChild(th);
            });
            thead.appendChild(hr);

            const tbody = document.createElement("tbody");
            const mobileList = document.createElement("div");
            mobileList.className = "mobile-movie-list";

            rows.forEach(row => {
                const tr = document.createElement("tr");
                if (hasImages) {
                    const imgTd = document.createElement("td");
                    if (row.image) {
                        const img = document.createElement("img");
                        img.src = row.image;
                        img.alt = row.cells[0] || "";
                        img.className = "table-thumb";
                        img.style.cursor = "zoom-in";
                        img.addEventListener("click", (e) => {
                            e.stopPropagation();
                            openLightbox(row.image, row.cells[0]);
                        });
                        imgTd.appendChild(img);
                    }
                    tr.appendChild(imgTd);
                }

                row.cells.forEach((cell, idx) => {
                    const td = document.createElement("td");
                    // Show dash for empty imported ratings, except excluded titles - @{Big Pickle}
                    const title = String(row.cells[0] || "");
                    const keepStars = title === "A Clockwork Orange" || title === "Forrest Gump";
                    const isEmptyStar = starCols.includes(idx) && !keepStars && (cell === 0 || cell === "0" || cell === "" || cell === "—");
                    if (starCols.includes(idx)) {
                        td.innerHTML = isEmptyStar ? "—" : renderStars(cell);
                    } else {
                        td.textContent = cell;
                    }
                    tr.appendChild(td);
                });
                tbody.appendChild(tr);

                if (currentKey === "movies") {
                    const mCard = document.createElement("div");
                    mCard.className = "mobile-movie-card";

                    if (row.image) {
                        const mImg = document.createElement("img");
                        mImg.src = row.image;
                        mImg.alt = row.cells[0] || "";
                        mImg.className = "mobile-movie-img";
                        mImg.addEventListener("click", (e) => {
                            e.stopPropagation();
                            openLightbox(row.image, row.cells[0]);
                        });
                        mCard.appendChild(mImg);
                    }

                    const mDetails = document.createElement("div");
                    mDetails.className = "mobile-movie-details";

                    const mTitle = document.createElement("div");
                    mTitle.className = "mobile-movie-title";
                    mTitle.textContent = row.cells[0] || "";
                    mDetails.appendChild(mTitle);

                    row.cells.forEach((cell, idx) => {
                        if (idx === 0 || idx === ratingCol) return;
                        const itemRow = document.createElement("div");
                        itemRow.className = "mobile-movie-row";
                        const labelSpan = document.createElement("span");
                        labelSpan.className = "mobile-movie-label";
                        labelSpan.textContent = data.columns[idx] + ":";
                        const valSpan = document.createElement("span");
                        valSpan.className = "mobile-movie-val";
                        // Show dash for empty imported ratings, except excluded titles - @{Big Pickle}
                        const mobileTitle = String(row.cells[0] || "");
                        const keepMobileStars = mobileTitle === "A Clockwork Orange" || mobileTitle === "Forrest Gump";
                        const isEmptyMobileStar = starCols.includes(idx) && !keepMobileStars && (cell === 0 || cell === "0" || cell === "" || cell === "—");
                        if (starCols.includes(idx)) {
                            valSpan.textContent = isEmptyMobileStar ? "—" : `${cell}/5`;
                        } else {
                            valSpan.textContent = cell;
                        }
                        itemRow.append(labelSpan, valSpan);
                        mDetails.appendChild(itemRow);
                    });

                    if (ratingCol !== -1 && row.cells[ratingCol] !== undefined) {
                        const mScore = document.createElement("div");
                        mScore.className = "mobile-movie-score";
                        mScore.textContent = `Overall: ${row.cells[ratingCol]}`;
                        mDetails.appendChild(mScore);
                    }

                    mCard.appendChild(mDetails);
                    mobileList.appendChild(mCard);
                }
            });

            table.append(thead, tbody);
            wrapper.appendChild(table);
            modalBody.appendChild(wrapper);
            if (currentKey === "movies") {
                modalBody.appendChild(mobileList);
            }
        }
    }

    function handleSort(col) {
        sortState.dir = sortState.col === col ? sortState.dir * -1 : -1;
        sortState.col = col;
        sortControls.querySelectorAll(".sort-btn").forEach(btn => {
            btn.classList.remove("active");
            btn.textContent = btn.dataset.label;
        });
        const activeBtn = sortControls.querySelector(`.sort-btn[data-col="${col}"]`);
        if (activeBtn) {
            activeBtn.classList.add("active");
            activeBtn.textContent = activeBtn.dataset.label + (sortState.dir === -1 ? " ▼" : " ▲");
        }
        renderContent();
    }

    function openModal(key) {
        const data = collectionData[key];
        if (!data) return;
        currentKey = key;

        const opts = data.sortOptions || [];
        const def = data.defaultSort || (opts.length ? { col: opts[0].col, dir: 1 } : { col: null, dir: 1 });
        sortState = { col: def.col, dir: def.dir };

        if (searchInput) {
            searchInput.style.display = data.type === "links" ? "none" : "";
            searchInput.value = "";
        }
        if (sortControls) {
            sortControls.innerHTML = '<span class="sort-label">Sort by</span>';
            opts.forEach(opt => {
                const btn = document.createElement("button");
                btn.className = "sort-btn";
                btn.dataset.col = opt.col;
                btn.dataset.label = opt.label;
                btn.textContent = opt.label;
                btn.addEventListener("click", () => handleSort(opt.col));
                sortControls.appendChild(btn);
            });
            sortControls.style.display = opts.length ? "flex" : "none";
            const activeBtn = sortControls.querySelector(`.sort-btn[data-col="${def.col}"]`);
            if (activeBtn) {
                activeBtn.classList.add("active");
                activeBtn.textContent = activeBtn.dataset.label + (def.dir === -1 ? " ▼" : " ▲");
            }
        }

        modalTitle.textContent = data.title;
        document.querySelector(".modal").dataset.collection = key;
        renderContent();
        overlay.classList.add("open");
    }

    function closeModal() {
        overlay.classList.remove("open");
    }

    document.querySelectorAll("[data-collection]").forEach(el => {
        el.addEventListener("click", () => openModal(el.dataset.collection));
    });

    if (searchInput) searchInput.addEventListener("input", renderContent);
    if (modalClose) modalClose.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
    });

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target !== lightboxImg) lightbox.classList.remove("open");
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (lightbox && lightbox.classList.contains("open")) {
                lightbox.classList.remove("open");
            } else if (overlay.classList.contains("open")) {
                closeModal();
            }
        }
    });
})();

(function () {

  // sring (Mar-May), Summer (Jun-Aug), Autumn (Sep-Nov), Winter (Dec-Feb)
    const SEASON_OVERRIDE = null ;

    function getCurrentSeason() {
        if (SEASON_OVERRIDE) return SEASON_OVERRIDE;
        const month = new Date().getMonth();
        if (month >= 2 && month <= 4) return "spring";
        if (month >= 5 && month <= 7) return "summer";
        if (month >= 8 && month <= 10) return "autumn";
        return "winter";
    }

    const season = getCurrentSeason();
    let isEffectEnabled = localStorage.getItem("seasonEffect") !== "off";

    const SEASON_ICONS = {
        spring: `<path d="M12 10.5c0-3 2-5.5 4.5-6.5-1 2.5-1 5 0 6.5-1.5 1-3 1-4.5 0zM12 10.5c0-3-2-5.5-4.5-6.5 1 2.5 1 5 0 6.5 1.5 1 3 1 4.5 0zM12 10.5v10M12 17c-2.5 0-4.5-1.5-5.5-3.5 2-.5 4 .5 5.5 3.5z"/>`,
        summer: `<path d="M12 3l1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3zM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15zM18.5 13l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7z"/>`,
        autumn: `<path d="M19 4C11 4 6 9 6 17c0 1 .2 2 .5 3 1 .3 2 .5 3 .5 8 0 13-5 13-13 0-1.2-.2-2.4-.5-3.5-.8 0-2-.1-3 0z"/><path d="M6.5 20L15 11.5"/>`,
        winter: `<path d="M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17"/>`
    };

    function getSeasonIcon(activeSeason, enabled) {
        const shape = SEASON_ICONS[activeSeason] || SEASON_ICONS.winter;
        const slash = enabled ? "" : `<line x1="3" y1="3" x2="21" y2="21" stroke-width="2"/>`;
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}${slash}</svg>`;
    }

    const navRow = document.querySelector(".nav-row");
    const themeBtn = document.getElementById("themeToggle");
    let seasonToggle = null;

    if (navRow) {
        seasonToggle = document.createElement("button");
        seasonToggle.id = "seasonToggle";
        seasonToggle.className = "season-toggle";
        seasonToggle.type = "button";
        if (themeBtn && themeBtn.parentNode === navRow) {
            navRow.insertBefore(seasonToggle, themeBtn);
        } else {
            navRow.appendChild(seasonToggle);
        }
    }

    function updateSeasonToggleUI() {
        if (!seasonToggle) return;
        seasonToggle.innerHTML = getSeasonIcon(season, isEffectEnabled);
        seasonToggle.classList.toggle("is-off", !isEffectEnabled);
        seasonToggle.setAttribute("aria-pressed", String(isEffectEnabled));
        seasonToggle.setAttribute("aria-label", isEffectEnabled ? "Turn off seasonal effect" : "Turn on seasonal effect");
        seasonToggle.title = isEffectEnabled ? `${season}` : `${season}`;
    }

    updateSeasonToggleUI();

    if (season === "summer") {
        const glare = document.createElement("div");
        glare.id = "summer-glare";
        glare.setAttribute("aria-hidden", "true");
        glare.classList.toggle("is-hidden", !isEffectEnabled);
        document.body.appendChild(glare);

        function updateGlareScroll() {
            if (!isEffectEnabled) {
                glare.style.opacity = "";
                return;
            }
            const progress = Math.min(1, window.scrollY / 500);
            glare.style.opacity = (1 - progress * 0.85).toFixed(2);
        }

        updateGlareScroll();
        window.addEventListener("scroll", updateGlareScroll, { passive: true });

        if (seasonToggle) {
            seasonToggle.addEventListener("click", () => {
                isEffectEnabled = !isEffectEnabled;
                localStorage.setItem("seasonEffect", isEffectEnabled ? "on" : "off");
                glare.classList.toggle("is-hidden", !isEffectEnabled);
                updateGlareScroll();
                updateSeasonToggleUI();
            });
        }
        return;
    }

    const canvas = document.createElement("canvas");
    canvas.id = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    const AUTUMN_COLORS = [
        "217, 93, 57",
        "224, 122, 47",
        "196, 74, 41",
        "181, 101, 29",
        "212, 160, 55"
    ];

    function createParticle(randomY) {
        if (season === "winter") {
            const radius = 1 + Math.random() * 2.2;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -radius,
                radius,
                speed: 25 + (radius / 3.2) * 55 + Math.random() * 15,
                alpha: 0.25 + Math.random() * 0.55
            };
        }

        if (season === "spring") {
            const size = 4 + Math.random() * 4.5;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -size * 2,
                size,
                speed: 28 + Math.random() * 32,
                drift: (Math.random() - 0.35) * 22,
                swayPhase: Math.random() * Math.PI * 2,
                swaySpeed: 1 + Math.random() * 1.4,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 1.8,
                alpha: 0.45 + Math.random() * 0.4
            };
        }

        // Autumn
        const size = 6 + Math.random() * 6;
        return {
            x: Math.random() * width,
            y: randomY ? Math.random() * height : -size * 2,
            size,
            speed: 32 + Math.random() * 38,
            drift: (Math.random() - 0.5) * 24,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.9 + Math.random() * 1.3,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 2.2,
            color: AUTUMN_COLORS[Math.floor(Math.random() * AUTUMN_COLORS.length)],
            alpha: 0.55 + Math.random() * 0.35
        };
    }

    function getTargetCount() {
        if (season === "winter") {
            return Math.min(120, Math.max(40, Math.floor((width * height) / 14000)));
        }
        return Math.min(55, Math.max(20, Math.floor((width * height) / 28000)));
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = getTargetCount();
        while (particles.length < targetCount) {
            particles.push(createParticle(true));
        }
        if (particles.length > targetCount) {
            particles.length = targetCount;
        }
        for (let i = 0; i < particles.length; i++) {
            if (particles[i].x > width) particles[i].x = Math.random() * width;
        }
    }

    function drawPetal(p, isLight) {
        const rgb = isLight ? "235, 130, 160" : "255, 192, 208";
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.6);
        ctx.bezierCurveTo(p.size * 0.55, -p.size * 0.2, p.size * 0.45, p.size * 0.5, 0, p.size * 0.65);
        ctx.bezierCurveTo(-p.size * 0.45, p.size * 0.5, -p.size * 0.55, -p.size * 0.2, 0, -p.size * 0.6);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.fill();
        ctx.restore();
    }

    function drawLeaf(p) {
        const s = p.size * 0.72;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        ctx.beginPath();
        ctx.moveTo(0, -s * 1.15);
        ctx.bezierCurveTo(s * 0.75, -s * 0.45, s * 0.85, s * 0.45, 0, s * 0.9);
        ctx.bezierCurveTo(-s * 0.85, s * 0.45, -s * 0.75, -s * 0.45, 0, -s * 1.15);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, -s * 0.85);
        ctx.lineTo(0, s * 0.9);
        ctx.quadraticCurveTo(s * 0.14, s * 1.2, s * 0.06, s * 1.42);
        ctx.moveTo(0, -s * 0.2);
        ctx.lineTo(s * 0.34, -s * 0.48);
        ctx.moveTo(0, s * 0.22);
        ctx.lineTo(-s * 0.36, -s * 0.08);
        ctx.strokeStyle = `rgba(${p.color}, ${Math.min(1, p.alpha + 0.2)})`;
        ctx.lineWidth = Math.max(0.8, s * 0.11);
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.restore();
    }

    resize();
    window.addEventListener("resize", resize);

    let lastTime = performance.now();
    let rafId = null;

    function tick(now) {
        if (!isEffectEnabled) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        ctx.clearRect(0, 0, width, height);

        const isLight = document.body.dataset.theme === "light";

        if (season === "winter") {
            const rgb = isLight ? "120, 160, 200" : "255, 255, 255";
            for (let i = 0; i < particles.length; i++) {
                const flake = particles[i];
                flake.y += flake.speed * dt;

                if (flake.y - flake.radius > height) {
                    flake.y = -flake.radius;
                    flake.x = Math.random() * width;
                }

                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb}, ${flake.alpha})`;
                ctx.fill();
            }
        } else {
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.swayPhase += p.swaySpeed * dt;
                p.y += p.speed * dt;
                p.x += (p.drift + Math.sin(p.swayPhase) * 18) * dt;
                p.angle += p.spin * dt;

                if (p.y - p.size * 2 > height) {
                    p.y = -p.size * 2;
                    p.x = Math.random() * width;
                } else if (p.x < -p.size * 2) {
                    p.x = width + p.size * 2;
                } else if (p.x > width + p.size * 2) {
                    p.x = -p.size * 2;
                }

                if (season === "spring") {
                    drawPetal(p, isLight);
                } else {
                    drawLeaf(p);
                }
            }
        }

        rafId = requestAnimationFrame(tick);
    }

    if (isEffectEnabled) {
        rafId = requestAnimationFrame(tick);
    }

    if (seasonToggle) {
        seasonToggle.addEventListener("click", () => {
            isEffectEnabled = !isEffectEnabled;
            localStorage.setItem("seasonEffect", isEffectEnabled ? "on" : "off");
            updateSeasonToggleUI();

            if (isEffectEnabled) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(tick);
            } else {
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
                ctx.clearRect(0, 0, width, height);
            }
        });
    }
})();
