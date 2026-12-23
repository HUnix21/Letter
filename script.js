// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const choiceContainer = document.getElementById("choice-container");

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Move the NO button on every touch or click, and when approached with a mouse.
const moveNoButton = () => {
    const distance = 120 + Math.random() * 100;
    const angle = Math.random() * Math.PI * 2;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
};

noBtn.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") moveNoButton();
});
noBtn.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") {
        event.preventDefault();
        moveNoButton();
    }
});
noBtn.addEventListener("click", (event) => {
    // Also handle click for keyboard activation and browsers with limited pointer support.
    if (event.detail === 0 || !window.matchMedia("(hover: hover)").matches) {
        event.preventDefault();
        moveNoButton();
    }
});

// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// YES is clicked

yesBtn.addEventListener("click", () => {
    letter.classList.add("is-final");
    title.textContent = "Merry Christmas!!";

    catImg.src = "cat_dance.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
    if (choiceContainer) {
        choiceContainer.style.display = "flex";
    }
});
