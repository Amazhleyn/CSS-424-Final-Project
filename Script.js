
// AniVerse JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Demo Login and Page Access

    if (document.body.dataset.protected === "true") {

        if (sessionStorage.getItem("loggedIn") !== "true") {

            window.location.replace("index.html");

        } else {

            document.body.hidden = false;
        }
    }


    // Login Form

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            sessionStorage.setItem("loggedIn", "true");

            window.location.href = "home.html";

        });
    }


    // Sign Up Form

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            sessionStorage.setItem("loggedIn", "true");

            window.location.href = "home.html";

        });
    }


    // Log Out Button

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", function () {

            sessionStorage.removeItem("loggedIn");

            window.location.href = "index.html";

        });
    }


    // Search Anime and Manga

    const search = document.getElementById("search");
    const searchStatus = document.getElementById("searchStatus");

    if (search) {

        search.addEventListener("input", function () {

            const searchText = search.value.toLowerCase().trim();

            const cards = document.querySelectorAll(
                ".anime-card, .manga-card"
            );

            let results = 0;

            cards.forEach(function (card) {

                const title = card.querySelector(".card-title");
                const text = title ? title.textContent : card.textContent;

                const column = card.closest("[class*='col-']") || card;

                if (text.toLowerCase().includes(searchText)) {

                    column.hidden = false;
                    results++;

                } else {

                    column.hidden = true;

                }
            });

            if (searchStatus) {

                if (searchText === "") {

                    searchStatus.textContent = "";

                } else if (results === 0) {

                    searchStatus.textContent = "No titles found.";

                } else {

                    searchStatus.textContent =
                        results + " title(s) found.";

                }
            }
        });
    }


    // Watchlist and Reading List

    let savedTitles = [];

    try {

        savedTitles = JSON.parse(
            localStorage.getItem("savedTitles") || "[]"
        );

        if (!Array.isArray(savedTitles)) {
            savedTitles = [];
        }

    } catch (error) {

        savedTitles = [];

    }

    const saveButtons = document.querySelectorAll(".save-title");

    const savedPanel = document.getElementById("savedPanel");

    const savedList = document.getElementById("savedTitles");

    const watchlistButton = document.getElementById("watchlistButton");

    const clearSaved = document.getElementById("clearSaved");


    // Display Saved Titles

    function displaySavedTitles() {

        if (!savedList) return;

        savedList.innerHTML = "";

        if (savedTitles.length === 0) {

            const message = document.createElement("li");

            message.textContent = "Your list is currently empty.";

            savedList.appendChild(message);

        } else {

            savedTitles.forEach(function (title) {

                const item = document.createElement("li");

                item.textContent = title;

                savedList.appendChild(item);

            });
        }
    }


    // Update Save Buttons

    function updateSaveButtons() {

        saveButtons.forEach(function (button) {

            if (savedTitles.includes(button.dataset.title)) {

                button.textContent = "Saved ✓";

            } else {

                button.textContent = "Save to List";

            }
        });
    }


    // Save a Title

    saveButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const title = button.dataset.title;

            if (!title) return;

            if (!savedTitles.includes(title)) {

                savedTitles.push(title);

                localStorage.setItem(
                    "savedTitles",
                    JSON.stringify(savedTitles)
                );

            }

            displaySavedTitles();
            updateSaveButtons();

        });
    });


    // Open and Close Watchlist

    if (watchlistButton && savedPanel) {

        watchlistButton.addEventListener("click", function () {

            savedPanel.hidden = !savedPanel.hidden;

            displaySavedTitles();

            if (!savedPanel.hidden) {

                savedPanel.scrollIntoView({
                    behavior: "smooth"
                });

            }
        });
    }


    // Clear Watchlist

    if (clearSaved) {

        clearSaved.addEventListener("click", function () {

            savedTitles = [];

            localStorage.removeItem("savedTitles");

            displaySavedTitles();
            updateSaveButtons();

        });
    }

    displaySavedTitles();
    updateSaveButtons();


    // Newsletter Form

    const newsletterForm = document.getElementById("newsletterForm");

    const newsletterMessage = document.getElementById(
        "newsletterMessage"
    );

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (newsletterMessage) {

                newsletterMessage.textContent =
                    "Thank you for trying the AniVerse newsletter!";

                newsletterMessage.style.color = "#8B5CF6";

            }

            newsletterForm.reset();

        });
    }

});