const lastUpdated = "Last updated: December 01, 2026";
const special = "Thanks to Ann Song";

document.querySelectorAll(".last-updated").forEach(el => {
    el.textContent = lastUpdated;
});

document.querySelectorAll(".special").forEach(el => {
    el.textContent = special;
});

function unfinished() {
    alert("unfinished yet");
}

const themeToggle = document.getElementById("themeToggle");

let currentTheme = localStorage.getItem("theme") || "dark";

function updateThemeLabel() {
    if (themeToggle) {
        themeToggle.textContent = currentTheme;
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

(function () {
    const collectionData = {
        "time-capsule": {
            type: "grid",
            title: "time capsule",
            defaultSort: { col: "date", dir: -1 },
            sortOptions: [
                { label: "A–Z", col: "name" },
                { label: "Date", col: "date" }
            ],
            items: [
                {
                    name: "oke",
                    assets: ["assets/collections/time-capsule/best (1).jpg"],
                    description: "oke",
                    date: "2025-09-25"
                },
                {
                    name: "17 an",
                    assets: ["assets/collections/time-capsule/best (2).jpg"],
                    description: "berangkat - upacara - ambil hadiah - pulang",
                    date: "2026-08-17"
                },
                {
                    name: "cat and tie",
                    assets: ["assets/collections/time-capsule/best (3).jpg"],
                    description: "tie",
                    date: "2025-07-19"
                },
                {
                    name: "full house",
                    assets: ["assets/collections/time-capsule/best (4).jpg"],
                    description: "almost almost",
                    date: "2024-01-20"
                },
                {
                    name: "Danone aqua internship",
                    assets: ["assets/collections/time-capsule/best (5).jpg"],
                    description: "orang prancis",
                    date: "2024-10-10"
                },
                {
                    name: "tahfidz sore",
                    assets: ["assets/collections/time-capsule/best (6).jpg"],
                    description: "rutin",
                    date: "2026-04-29"
                },
                {
                    name: "lastday at BLK",
                    assets: ["assets/collections/time-capsule/best (7).jpg"],
                    description: "where am i?",
                    date: "2026-10-23"
                },
                {
                    name: "billing team",
                    assets: ["assets/collections/time-capsule/best (8).jpg"],
                    description: "sama aja",
                    date: "2024-11-23"
                },
                {
                    name: "hari santri",
                    assets: ["assets/collections/time-capsule/best (9).jpg"],
                    description: "ga lengkap",
                    date: "2025-10-23"
                },
                {
                    name: "hari santri",
                    assets: ["assets/collections/time-capsule/best (10).jpg"],
                    description: "ye",
                    date: "2025-10-23"
                },
                {
                    name: "graduation",
                    assets: ["assets/collections/time-capsule/best (11).jpg"],
                    description: "begitulah",
                    date: "2026-05-04"
                },
                {
                    name: "day 1",
                    assets: ["assets/collections/time-capsule/best (12).jpg"],
                    description: "50",
                    date: "2026-07-22"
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
        }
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

        if (searchInput) searchInput.value = "";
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