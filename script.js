const gift = document.getElementById("gift");
const popup = document.getElementById("popup");
const closeButton = document.getElementById("closeButton");

const instruction = document.getElementById("instruction");
const sceneMessage = document.getElementById("sceneMessage");

// Update message after Santa arrives
setTimeout(function () {
    sceneMessage.textContent = "Santa has a special gift for you! ❤️";
    instruction.textContent = "Click the GIFT FOR YOU box! 🎁";
}, 11000);

// Open Christmas surprise
function openChristmasWish() {
    popup.classList.add("show");
}

// Gift click event
gift.addEventListener("click", openChristmasWish);

// Close popup
closeButton.addEventListener("click", function () {
    popup.classList.remove("show");
});

// Close popup when clicking outside
popup.addEventListener("click", function (event) {
    if (event.target === popup) {
        popup.classList.remove("show");
    }
});

// Close popup using Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        popup.classList.remove("show");
    }
});

// Snowfall animation
function createSnowflake() {
    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        Math.random() * 15 + 10 + "px";

    snowflake.style.opacity =
        Math.random() * 0.7 + 0.3;

    snowflake.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    document.body.appendChild(snowflake);

    setTimeout(function () {
        snowflake.remove();
    }, 10000);
}

// Create snowflakes continuously
setInterval(createSnowflake, 300);
