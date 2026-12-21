document.addEventListener("DOMContentLoaded", () => {
    // Ha a Main Topics mappán belül vagyunk, egy szinttel feljebb kell lépni a linkekhez
    const path = decodeURIComponent(window.location.pathname);
    const inSubfolder = path.includes("/Main Topics/");
    const basePath = inSubfolder ? "../" : "";

    const navbarHTML = `
        <header class="fixed-top m-0 p-0">
            <nav class="navbar coffee-navbar px-3 px-md-4 py-2 m-0">
                <div class="container-fluid p-0">
                    <!-- BAL OLDAL: Hamburger gomb + Főoldal / Rólam -->
                    <div class="d-flex align-items-center gap-3 gap-md-4">
                        <button class="btn hamburger-btn" type="button"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#tananyagPanel"
                                aria-controls="tananyagPanel"
                                aria-label="Témakörök megnyitása">
                            <i class="bi bi-list fs-4 lh-1"></i>
                        </button>

                        <ul class="navbar-nav flex-row gap-3">
                            <li class="nav-item">
                                <a class="nav-link" href="${basePath}home.html">Főoldal</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="${basePath}about.html">Rólam</a>
                            </li>
                        </ul>
                    </div>

                    <!-- JOBB OLDAL: Ikon + Oldal neve -->
                    <a class="navbar-brand fw-semibold mb-0 me-0" href="${basePath}home.html">
                        <i class="bi bi-cup-hot-fill me-2"></i>TanulóSarok
                    </a>
                </div>
            </nav>
        </header>

        <!-- BAL OLDALI BECSÚSZÓ PANEL: Főbb tananyag kategóriák -->
        <div class="offcanvas offcanvas-start coffee-offcanvas" tabindex="-1" id="tananyagPanel" aria-labelledby="tananyagPanelLabel">
            <div class="offcanvas-header">
                <h5 class="offcanvas-title" id="tananyagPanelLabel">
                    <i class="bi bi-people-fill me-2"></i>Kategóriák
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Bezárás"></button>
            </div>
            <div class="offcanvas-body p-0">
                <div class="list-group list-group-flush">
                    <a href="${basePath}Main Topics/ADHD-home.html" class="list-group-item list-group-item-action py-3 px-4">
                        <i class="bi bi-lightning-charge me-2"></i>ADHD
                    </a>
                    <a href="${basePath}Main Topics/Auti-home.html" class="list-group-item list-group-item-action py-3 px-4">
                        <i class="bi bi-puzzle me-2"></i>Autizmus
                    </a>
                </div>
            </div>
        </div>
    `;

    const placeholder = document.getElementById("navbar-placeholder");
    if (placeholder) {
        placeholder.innerHTML = navbarHTML;

        // Aktuális fájlnév lekérése (pl. "home.html" vagy "ADHD-home.html")
        const currentFile = path.split("/").pop() || "home.html";

        // Felső menü kiemelése
        placeholder.querySelectorAll(".nav-link").forEach(link => {
            if (link.getAttribute("href").endsWith(currentFile)) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });

        // Bal oldali kategória kiemelése
        placeholder.querySelectorAll(".list-group-item").forEach(item => {
            if (item.getAttribute("href").endsWith(currentFile)) {
                item.classList.add("active-topic");
            }
        });
    }
}); 