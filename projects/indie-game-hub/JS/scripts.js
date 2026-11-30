const slides = document.querySelectorAll(".home-highlights > article");
const dots = document.querySelectorAll(".dots button");
const previous = document.querySelector(".previous");
const next = document.querySelector(".next");
const dateTime = document.getElementById("date-time");
const contactForm = document.getElementById("contact-form");
const newsletterForm = document.getElementById("newsletter-form");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// Footer clock
function updateDateTime() {
    const now = new Date();

    dateTime.textContent = now.toLocaleString();
}

updateDateTime();

setInterval(updateDateTime, 1000);


// Carousel function for Home and Shop pages
function setupCarousel(carousel) {

    const slides = carousel.querySelectorAll(":scope > article");
    const dots = carousel.querySelectorAll(".dots button");
    const previous = carousel.querySelector(".previous");
    const next = carousel.querySelector(".next");

    let currentSlide = 0;

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");

        currentSlide = index;

        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        let newSlide = currentSlide + 1;

        if (newSlide >= slides.length) {
            newSlide = 0;
        }

        showSlide(newSlide);
    }

    function previousSlide() {
        let newSlide = currentSlide - 1;

        if (newSlide < 0) {
            newSlide = slides.length - 1;
        }

        showSlide(newSlide);
    }

    let slideTimer = setInterval(nextSlide, 5000);

    next.addEventListener("click", () => {
        clearInterval(slideTimer);
        nextSlide();
    });

    previous.addEventListener("click", () => {
        clearInterval(slideTimer);
        previousSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            clearInterval(slideTimer);
            showSlide(index);
        });
    });
}

const carousels = document.querySelectorAll(
    ".home-highlights, .featured-games"
);

carousels.forEach((carousel) => {
    setupCarousel(carousel);
});


// Contact form validation
if (contactForm) {

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (email === "" || subject === "" || message === "") {
            alert("Please enter an email, subject, and message.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (subject.length > 75) {
            alert("Subject must be 75 characters or less.");
            return;
        }

        if (message.length > 1000) {
            alert("Message must be 1000 characters or less.");
            return;
        }

        alert("Your message has been submitted.");
        contactForm.reset();
    });
}


// Newsletter form validation
if (newsletterForm) {

    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("newsletter-email").value.trim();

        if (email === "") {
            alert("Please enter an email.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thanks for signing up!");
        newsletterForm.reset();
    });
}


// Game Submission Form
const gameSubmission = document.getElementById("game-submission");

if (gameSubmission) {

    gameSubmission.addEventListener("submit", (event) => {
        event.preventDefault();

        const developerName = document.getElementById("developer-name").value.trim();
        const developerEmail = document.getElementById("developer-email").value.trim();
        const gameTitle = document.getElementById("game-title").value.trim();
        const price = document.getElementById("price").value.trim();
        const gameDescription = document.getElementById("game-description").value.trim();
        const genre = document.getElementById("genre").value;
        const gameStatus = document.querySelector('input[name="game-status"]:checked');
        const platforms = document.querySelectorAll('input[name="platform"]:checked');
        const gameFile = document.getElementById("game-file").files;
        const gameImage = document.getElementById("game-image").files;

        if (
            developerName === "" ||
            developerEmail === "" ||
            gameTitle === "" ||
            price === "" ||
            gameDescription === "" ||
            gameFile.length === 0 ||
            gameImage.length === 0 ||
            genre === "" ||
            !gameStatus ||
            platforms.length === 0
        ) {
            alert("Please complete all required fields.");
            return;
        }

        if (!emailPattern.test(developerEmail)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (Number(price) < 0) {
            alert("Please enter a valid price.");
            return;
        }

        alert("Thank you for your submission! The Product Review Team will be in touch soon.");
        gameSubmission.reset();
    });
}
