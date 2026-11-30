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
                    name: "2026 Independence day",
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
                    name: "first meet",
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
            rows: [
                {
                    image: "assets/collections/movies/paprika-2006.jpg",
                    cells: ["Paprika", 4.5, 4.5, 4, 5, 5, 4.5, "9.2/10"]
                },
                {
                    image: "assets/collections/movies/empirestrikeback-1980.jpg",
                    cells: ["Star Wars : The Empire Strike Back", 4.5, 5, 5, 4.5, 5, 5, "9.6/10"]
                },
                {
                    image: "assets/collections/movies/djangounchained-2012.jpg",
                    cells: ["Django Unchained", 4.5, 5, 4.5, 4.5, 5, 5, "9.5/10"]
                },
                {
                    image: "assets/collections/movies/theodyssey-2026.jpg",
                    cells: ["The Odyssey", 4.5, 5, 5, 5, 4.5, 5, "9.6/10"]
                },
                {
                    image: "assets/collections/movies/paristexas-1984.jpg",
                    cells: ["Paris, Texas", 4.5, 5, 5, 5, 5, 5, "9.8/10"]
                },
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
                    if (starCols.includes(idx)) {
                        td.innerHTML = renderStars(cell);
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
                        valSpan.textContent = starCols.includes(idx) ? `${cell}/5` : cell;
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