

document.addEventListener("DOMContentLoaded", function () {
    // 1. Highlight active navigation link across pages
    let currentPage = window.location.pathname.split("/").pop() || "index.html";
    let navLinks = document.querySelectorAll("nav a");
    for (let i = 0; i < navLinks.length; i++) {
        let linkHref = navLinks[i].getAttribute("href");
        if (linkHref === currentPage) {
            navLinks[i].style.color = "#ffffff";
            navLinks[i].style.borderBottom = "2px solid #d4af37";
            navLinks[i].style.paddingBottom = "4px";
        }
    }

    // 2. Destinations page: 
    let filterButtons = document.querySelectorAll(".filter-btn");
    let destinationCards = document.querySelectorAll(".destination-card");
    let noResultsMessage = document.querySelector(".no-results");

    if (filterButtons.length > 0 && destinationCards.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function () {
                let selectedFilter = this.dataset.filter;
                let visibleCards = 0;

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                    filterButtons[j].setAttribute("aria-pressed", "false");
                }

                this.classList.add("active");
                this.setAttribute("aria-pressed", "true");

                for (let k = 0; k < destinationCards.length; k++) {
                    let cardCategories = (destinationCards[k].dataset.category || "").split(" ");
                    let shouldShow =
                        selectedFilter === "all" ||
                        cardCategories.includes(selectedFilter);

                    if (shouldShow) {
                        destinationCards[k].classList.remove("is-hidden");
                        visibleCards++;
                    } else {
                        destinationCards[k].classList.add("is-hidden");
                    }
                }

                if (noResultsMessage) {
                    noResultsMessage.hidden = visibleCards !== 0;
                }
            });
        }
    }

    // 3. Itinerary page: 
    let itineraryRows = document.querySelectorAll(".itinerary tbody tr");
    for (let i = 0; i < itineraryRows.length; i++) {
        itineraryRows[i].style.cursor = "pointer";
        itineraryRows[i].title = "Click to highlight this day";
        itineraryRows[i].addEventListener("click", function () {
            let isSelected = this.dataset.selected === "true";
            for (let j = 0; j < itineraryRows.length; j++) {
                itineraryRows[j].style.backgroundColor = "";
                itineraryRows[j].dataset.selected = "false";
            }
            if (!isSelected) {
                this.style.backgroundColor = "#2a2414";
                this.dataset.selected = "true";
            }
        });
    }

    // 4. Food & Culture page: 
    let phraseRows = document.querySelectorAll(".culture table tr");
    for (let i = 1; i < phraseRows.length; i++) {
        phraseRows[i].style.cursor = "pointer";
        phraseRows[i].title = "Click to highlight phrase";
        phraseRows[i].addEventListener("click", function () {
            let active = this.dataset.active === "true";
            this.style.backgroundColor = active ? "" : "#2a2414";
            this.dataset.active = active ? "false" : "true";
        });
    }

    // 5. Travel Tips page: 
    let tipCards = document.querySelectorAll(".tip-card");
    for (let i = 0; i < tipCards.length; i++) {
        tipCards[i].style.cursor = "pointer";
        tipCards[i].title = "Click to mark tip as read";
        tipCards[i].addEventListener("click", function () {
            let checked = this.dataset.checked === "true";
            this.style.borderColor = checked ? "#8f762e" : "#d4af37";
            this.style.backgroundColor = checked ? "#1c1c1c" : "#252116";
            this.dataset.checked = checked ? "false" : "true";
        });
    }

    // 6. Contact page: 
    let contactForm = document.querySelector("main form");
    if (contactForm) {
        let feedback = document.createElement("p");
        feedback.style.marginTop = "15px";
        feedback.style.fontWeight = "bold";
        feedback.style.color = "#d4af37";
        contactForm.appendChild(feedback);

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            let nameInput = contactForm.querySelector('input[type="text"]');
            let destSelect = contactForm.querySelector("select");
            let visitorName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Traveler";
            let destination = destSelect ? destSelect.value : "Egypt";

            feedback.textContent =
                "Thank you, " + visitorName + "! Your inquiry about " + destination + " has been received.";
            contactForm.reset();
        });
    }
});
