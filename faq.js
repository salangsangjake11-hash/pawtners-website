// FAQ toggle
const faqButtons = document.querySelectorAll(".faq-question");
faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const answer = btn.nextElementSibling;
        if(answer && answer.classList.contains("faq-answer")) {
            answer.style.display = answer.style.display === "block" ? "none" : "block";
        }
    });
});

// Popup functions
function openPopup(text) {
    document.getElementById("popup-text").innerText = text;
    document.getElementById("popup-overlay").style.display = "block";
    document.getElementById("popup-box").style.display = "block";
}

function closePopup() {
    document.getElementById("popup-overlay").style.display = "none";
    document.getElementById("popup-box").style.display = "none";
}
