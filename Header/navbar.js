document.addEventListener("DOMContentLoaded", () => {
    const navbarHTML = `
        <!-- HEADER / NAVIGÁCIÓ -->
        <header class="fixed-top m-0 p-0">
            <nav class="navbar coffee-navbar px-3 px-md-4 py-2 m-0">
                <div class="container-fluid p-0">
                    <!-- BAL OLDAL: Hamburger gomb + Home / Rólam -->
                    <div class="d-flex align-items-center gap-3 gap-md-4">
                        <button class="btn hamburger-btn" type="button"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#tananyagPanel"
                                aria-controls="tananyagPanel"
                                aria-label="Tananyag menü megnyitása">
                            <i class="bi bi-list fs-4 lh-1"></i>
                        </button>

                        <ul class="navbar-nav flex-row gap-3">
                            <li class="nav-item">
                                <a class="nav-link" href="home.html">Home</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="rolam.html">Rólam</a>
                            </li>
                        </ul>
                    </div>

                    <!-- JOBB OLDAL: Kávéscsésze ikon + TanulóSarok felirat -->
                    <a class="navbar-brand fw-semibold mb-0 me-0" href="home.html">
                        <i class="bi bi-cup-hot-fill me-2"></i>TanulóSarok
                    </a>
                </div>
            </nav>
        </header>

        <!-- BAL OLDALRÓL BECSÚSZÓ PANEL (OFFCANVAS) -->
        <div class="offcanvas offcanvas-start coffee-offcanvas" tabindex="-1" id="tananyagPanel" aria-labelledby="tananyagPanelLabel">
            <div class="offcanvas-header">
                <h5 class="offcanvas-title" id="tananyagPanelLabel">
                    <i class="bi bi-journal-bookmark-fill me-2"></i>Tananyagok
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Bezárás"></button>
            </div>
            <div class="offcanvas-body p-0">
                <div class="list-group list-group-flush">
                    <a href="#" class="list-group-item list-group-item-action py-3 px-4">
                        <i class="bi bi-code-slash me-2"></i>1. HTML &amp; CSS alapok
                    </a>
                    <a href="#" class="list-group-item list-group-item-action py-3 px-4">
                        <i class="bi bi-bootstrap me-2"></i>2. Bootstrap használata
                    </a>
                    <a href="#" class="list-group-item list-group-item-action py-3 px-4">
                        <i class="bi bi-braces me-2"></i>3. JavaScript bevezető
                    </a>
                    <a href="#" class="list-group-item list-group-item-action py-3 px-4">
                        <i class="bi bi-database me-2"></i>4. Adatbázisok
                    </a>
                </div>
            </div>
        </div>
    `;

    const placeholder = document.getElementById("navbar-placeholder");
    if (placeholder) {
        placeholder.innerHTML = navbarHTML;

        // Aktuális oldal linkjének kiemelése (active osztály)
        const currentPage = window.location.pathname.split("/").pop() || "home.html";
        placeholder.querySelectorAll(".nav-link").forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });
    }
});