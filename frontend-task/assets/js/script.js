const buttons = document.querySelectorAll(".theme-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        buttons.forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        const theme = btn.getAttribute("data-theme");
        localStorage.setItem("theme", theme);

        if (theme === "dark") {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    });
});



const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// modal js ===============
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const closeBtn2 = document.getElementById("closeModal2");


// OPEN
if (openBtn) {
    openBtn.addEventListener("click", () => {
        modal.classList.add("show");
    });
}

// CLOSE (top icon)
if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("show");
    });
}

// CLOSE (footer button)
if (closeBtn2) {
    closeBtn2.addEventListener("click", () => {
        modal.classList.remove("show");
    });
}
const radios = document.querySelectorAll('input[name="workflow"]');

radios.forEach(radio => {
    radio.addEventListener("change", () => {

        // remove active from all cards
        document.querySelectorAll(".workflow-card")
            .forEach(card => card.classList.remove("active"));

        // add active to selected card
        const selectedCard = radio.closest(".workflow-card");
        if (selectedCard) {
            selectedCard.classList.add("active");
        }
    });
});

// active card toggle
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
  });
});