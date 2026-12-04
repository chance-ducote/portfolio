// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent = new Date().getFullYear();


// CONTACT FORM DEMONSTRATION

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // The browser checks required fields and email format.
    formStatus.textContent =
        "Form validated successfully! Message delivery is not yet configured.";

    // Clear the form.
    contactForm.reset();
});


// CODE EDITOR TYPING ANIMATION

const typingCode = document.getElementById("typing-code");

const codeText = `const webDeveloper = {
        name: "Chance Ducote",
        role: "Software QA",
        skills: [
            "Web Development",
            "Testing",
            "Programming"
        ],
        passion: "Building Better Software"
};`;

let charIndex = 0;

const typingSpeed = 22.5;
const pauseDuration = 3000;

// Escape HTML special characters.
function escapeHTML(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

// Apply syntax colors to the code.
function highlightCode(text) {

    let escaped = escapeHTML(text);

    return escaped.replace(
        /"[^"]*"|\bconst\b|\bwebDeveloper\b/g,
        function(match) {

            if (match.startsWith('"')) {
                return `<span class="code-green">${match}</span>`;
            }

            if (match === "const") {
                return `<span class="code-purple">${match}</span>`;
            }

            return `<span class="code-blue">${match}</span>`;
        }
    );
}

function typeCode() {

    if (charIndex < codeText.length) {

        charIndex++;

        // Display the typed text with syntax highlighting.
        typingCode.innerHTML = highlightCode(
            codeText.substring(0, charIndex)
        );

        setTimeout(typeCode, typingSpeed);

    } else {

        setTimeout(() => {
            typingCode.innerHTML = "";
            charIndex = 0;
            typeCode();
        }, pauseDuration);
    }
}

// Start the animation.
typeCode();


// 3D MODEL VIEWER MODAL

const modelModal = document.getElementById("model-modal");
const projectModel = document.getElementById("project-model");
const closeModel = document.getElementById("close-model");
const modelCards = document.querySelectorAll(".project-card.model-link");

// Open the modal and load the selected model.
modelCards.forEach(function(card) {

    card.addEventListener("click", function(event) {
        event.preventDefault();

        projectModel.setAttribute("src", card.dataset.model);

        modelModal.showModal();
    });

});

// Close the modal using the close button.
closeModel.addEventListener("click", function() {
    modelModal.close();
});

// Close the modal when clicking outside of it.
modelModal.addEventListener("click", function(event) {
    if (event.target === modelModal) {
        modelModal.close();
    }
});

// Unload the model when the modal closes.
modelModal.addEventListener("close", function() {
    projectModel.removeAttribute("src");
});

// PROJECT INFORMATION PANELS

const projectItems = document.querySelectorAll(".project-item");
const hoverSupported = window.matchMedia("(hover: hover) and (pointer: fine)");
let activeItem = null;
let pinned = false;
let closeTimer;

// Keep the floating panel inside the viewport.
function positionProjectInfo() {
    if (!activeItem) return;

    const panel = activeItem.querySelector(".project-info-panel");
    const rect = activeItem.getBoundingClientRect();
    const gap = 10;
    const edge = 12;
    const width = panel.offsetWidth;
    const height = panel.offsetHeight;
    let left = rect.right + gap;
    let top = rect.top;

    // Prefer a side panel, then below or above the card.
    if (left + width > window.innerWidth - edge) {
        left = rect.left - width - gap;
        if (left < edge) {
            left = rect.left;
            top = rect.bottom + gap;
            if (top + height > window.innerHeight - edge) {
                top = rect.top - height - gap;
            }
        }
    }

    left = Math.max(edge, Math.min(left, window.innerWidth - width - edge));
    top = Math.max(edge, Math.min(top, window.innerHeight - height - edge));
    panel.style.left = left + "px";
    panel.style.top = top + "px";
}

function closeProjectInfo() {
    clearTimeout(closeTimer);
    if (!activeItem) return;

    activeItem.querySelector(".project-info-panel").hidden = true;
    activeItem.querySelector(".project-info-button").setAttribute("aria-expanded", "false");

    activeItem = null;
    pinned = false;
}

function openProjectInfo(item, keepOpen = false) {
    clearTimeout(closeTimer);

    if (activeItem !== item) closeProjectInfo();

    activeItem = item;
    pinned = keepOpen || pinned;

    item.querySelector(".project-info-panel").hidden = false;
    item.querySelector(".project-info-button").setAttribute("aria-expanded", "true");

    positionProjectInfo();
}

projectItems.forEach(function(item) {
    const card = item.querySelector(".project-card");
    const button = item.querySelector(".project-info-button");
    const panel = item.querySelector(".project-info-panel");

    item.addEventListener("pointerenter", function(event) {
        if (hoverSupported.matches && event.pointerType === "mouse" && !pinned) {
            openProjectInfo(item);
        }
    });

    item.addEventListener("pointerleave", function() {
        if (activeItem === item && !pinned) {
            // Allow time to move the pointer across the gap into the panel.
            closeTimer = setTimeout(closeProjectInfo, 250);
        }
    });

    panel.addEventListener("pointerenter", function() {
        clearTimeout(closeTimer);
    });

    button.addEventListener("click", function() {
        if (activeItem === item && pinned) {
            closeProjectInfo();
        } else {
            openProjectInfo(item, true);
        }
    });

    card.addEventListener("click", closeProjectInfo);
});

// Dismiss pinned panels by clicking outside or pressing Escape.
document.addEventListener("click", function(event) {
    if (activeItem && !activeItem.contains(event.target)) {
        closeProjectInfo();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && activeItem) {
        const button = activeItem.querySelector(".project-info-button");
        const restoreFocus = activeItem.contains(document.activeElement);

        closeProjectInfo();

        if (restoreFocus) button.focus();
    }
});

window.addEventListener("resize", positionProjectInfo);

window.addEventListener("scroll", function() {
    if (activeItem) {
        const rect = activeItem.getBoundingClientRect();

        if (rect.bottom < 0 || rect.top > window.innerHeight) {
            closeProjectInfo();
        } else {
            positionProjectInfo();
        }
    }
}, { passive: true });