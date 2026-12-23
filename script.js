
/* =====================================
   NAGOOR SPECIAL WEBSITE
   INTERACTIVE JAVASCRIPT
===================================== */


/* =====================================
   1. CLICK-ONLY SECTION NAVIGATION
===================================== */

const mainSections = Array.from(
    document.querySelectorAll("#mainContent > .section")
);

const nextSlideButtons =
    document.querySelectorAll(".next-slide");

let currentSectionIndex = 0;
let isNavigating = false;

function showSection(index) {

    if (
        index < 0 ||
        index >= mainSections.length ||
        isNavigating
    ) {
        return;
    }

    isNavigating = true;

    currentSectionIndex = index;

    mainSections.forEach((section, i) => {

        section.classList.toggle(
            "is-active",
            i === index
        );

        if (i === index) {
            section.scrollTop = 0;
        }

    });

    setTimeout(() => {
        isNavigating = false;
    }, 650);

}


/* Arrow click navigation */

nextSlideButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const targetSelector = button.dataset.next;

        const targetSection =
            document.querySelector(targetSelector);

        if (!targetSection) return;

        const targetIndex =
            mainSections.indexOf(targetSection);

        if (targetIndex !== -1) {
            showSection(targetIndex);
        }

    });

});


/* =====================================
   2. OPENING ENVELOPE
===================================== */

const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");

openLetter.addEventListener("click", () => {

    if (openLetter.disabled) return;

    openLetter.disabled = true;

    envelope.classList.add("open");

    openLetter.innerHTML = "Opening your little world...";

    setTimeout(() => {

        intro.style.transition = "opacity .8s ease";
        intro.style.opacity = "0";

        setTimeout(() => {

            intro.classList.add("hidden");
            mainContent.classList.remove("hidden");

            showSection(0);

            startTypingMessage();

        }, 850);

    }, 900);

});


/* =====================================
   3. FLOATING HEARTS
===================================== */

const loveSymbols = document.getElementById("loveSymbols");

const symbols = ["♡", "♥", "✧", "✦", "❥", "❤"];

function createLoveSymbol() {

    const symbol = document.createElement("span");

    symbol.className = "floating-love";

    symbol.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    symbol.style.left = Math.random() * 100 + "%";

    symbol.style.fontSize =
        (16 + Math.random() * 25) + "px";

    symbol.style.animationDuration =
        (9 + Math.random() * 9) + "s";

    loveSymbols.appendChild(symbol);

    setTimeout(() => {
        symbol.remove();
    }, 19000);

}

for (let i = 0; i < 18; i++) {
    setTimeout(createLoveSymbol, i * 250);
}

setInterval(createLoveSymbol, 650);


/* =====================================
   4. CURSOR GLOW
===================================== */

const cursorLight = document.querySelector(".cursor-light");

window.addEventListener("mousemove", (event) => {

    cursorLight.style.left = event.clientX + "px";
    cursorLight.style.top = event.clientY + "px";

});


/* =====================================
   5. HERO TYPING MESSAGE
===================================== */

const typingMessage = document.getElementById("typingMessage");

const messageHeart = document.querySelector(".message-heart");

const personalMessage =
    "Maybe I don't say it often, but your smile, your presence and the little things about you make you genuinely feel special to me. I'm glad I know you, Nagoor.";

let typingIndex = 0;
let messageStarted = false;

function startTypingMessage() {

    if (messageStarted) return;

    messageStarted = true;

    function typeCharacter() {

        if (typingIndex < personalMessage.length) {

            typingMessage.textContent +=
                personalMessage.charAt(typingIndex);

            typingIndex++;

            setTimeout(typeCharacter, 45);

        } else {

            messageHeart.classList.add("show");

        }

    }

    typeCharacter();

}


/* =====================================
   6. INTERACTIVE QUALITY FLIP CARDS
===================================== */

const qualityCards = document.querySelectorAll(".quality-card");

qualityCards.forEach((card) => {

    function flipCard() {
        card.classList.toggle("flipped");
    }

    card.addEventListener("click", flipCard);

    card.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            flipCard();

        }

    });

});


/* =====================================
   7. SECRET MESSAGE TYPING
===================================== */

const revealSecret =
    document.getElementById("revealSecret");

const secretTyping =
    document.getElementById("secretTyping");

const secretCursor =
    document.getElementById("secretCursor");

const secretWords =
    "Neku, oka chinna secret cheppana? Nuvvu naaku just oka friend matrame kaadu na life lo most memorable and valuable person nuvey,neku ichinantha importance inka evariki ivvalenu . Nee smile, nee eyes, nee caring nature... ivanni naaku teliyakundane chala special ayipoyayi. Konni feelings words lo cheppadam easy kaadu. Ninnu ela chusina, nee meeda unna affection nijam. Kaani ee feelings valla mana friendship eppudu uncomfortable avvakudadhu. Nuvvu happy ga undali, nee life lo manchi memories undali.Ne life lo success ravalani nuvvu korukunavi anni jaragalani,neku istam ayina ammayi nuvu korukunna ammayi ne life loki ravalani asisthunnanu . And whatever happens, I will always wish the best for you. ❤️";

let secretIndex = 0;
let secretStarted = false;

revealSecret.addEventListener("click", () => {

    if (secretStarted) return;

    secretStarted = true;

    revealSecret.disabled = true;

    revealSecret.textContent =
        "A little truth, just for you...";

    function typeSecret() {

        if (secretIndex < secretWords.length) {

            secretTyping.textContent +=
                secretWords.charAt(secretIndex);

            secretIndex++;

            const currentCharacter =
                secretWords.charAt(secretIndex - 1);

            let typingSpeed = 38;

            if (
                currentCharacter === "." ||
                currentCharacter === "?" ||
                currentCharacter === "!"
            ) {
                typingSpeed = 350;
            }

            setTimeout(typeSecret, typingSpeed);

        } else {

            secretCursor.style.display = "none";

            revealSecret.textContent =
                "My little secret is yours ♡";

        }

    }

    typeSecret();

});


/* =====================================
   8. LETTER TYPING ANIMATION
===================================== */

const letterSection = document.querySelector(".letter-section");

const letterTyping = document.getElementById("letterTyping");

const letterCursor = document.getElementById("letterCursor");

const letterMessage = `I don't know how to explain everything, but I wanted to make something special for you.

Sometimes, people become important without even realizing it. Their smile, their words, their little habits and the memories they create slowly become a beautiful part of our days.

Nagoor, I genuinely like the person you are. Nee smile, nee caring, nee way of talking... ivanni naaku chaala special.

Maybe I don't express everything properly. Maybe konni feelings naalo ne undipothayi. But that doesn't make them any less real.

I don't want you to feel any pressure after reading this. I just wanted you to know that you are appreciated, you matter, and I'm happy to have you in my life.

Whatever life brings, I hope our friendship always keeps its own beautiful place.`;

let letterStarted = false;
let letterIndex = 0;

function startLetterTyping() {

    if (letterStarted) return;

    letterStarted = true;

    function typeLetter() {

        if (letterIndex < letterMessage.length) {

            letterTyping.textContent +=
                letterMessage.charAt(letterIndex);

            letterIndex++;

            const char = letterMessage.charAt(letterIndex - 1);

            const delay = [".", "?", "!"].includes(char)
                ? 300
                : char === "\n"
                    ? 180
                    : 28;

            setTimeout(typeLetter, delay);

        } else {

            letterCursor.style.display = "none";

        }

    }

    typeLetter();

}

const letterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            startLetterTyping();

            letterObserver.disconnect();

        }

    });

}, {
    threshold: 0.1
});

if (letterSection) {
    letterObserver.observe(letterSection);
}


/* =====================================
   9. BACK TO THE BEGINNING
===================================== */

const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", () => {

    mainContent.classList.add("hidden");

    mainSections.forEach((section) => {
        section.classList.remove("is-active");
        section.scrollTop = 0;
    });

    currentSectionIndex = 0;

    intro.classList.remove("hidden");

    intro.style.opacity = "1";

    envelope.classList.remove("open");

    openLetter.disabled = false;

    openLetter.innerHTML =
        'Open your letter <span class="button-arrow">↗</span>';

    /* Reset hero typing */

    typingMessage.textContent = "";

    typingIndex = 0;

    messageStarted = false;

    messageHeart.classList.remove("show");

    /* Reset secret typing */

    secretTyping.textContent = "";

    secretIndex = 0;

    secretStarted = false;

    secretCursor.style.display = "inline";

    revealSecret.disabled = false;

    revealSecret.innerHTML =
        'Reveal my secret <span>♡</span>';

    /* Reset quality cards */

    qualityCards.forEach((card) => {
        card.classList.remove("flipped");
    });

});


/* =====================================
   10. IMAGE ERROR HANDLING
===================================== */

document.querySelectorAll(".memory-photo img").forEach((img) => {

    img.addEventListener("error", () => {

        console.warn(
            "Check your image filename:",
            img.src
        );

        img.alt = "Add your photo in the images folder";

    });

});


/* =====================================
   11. INTERACTIVE MEMORY VAULT
===================================== */

const memoryOrbs = document.querySelectorAll(".memory-orb");

const memoryViewer = document.getElementById("memoryViewer");

const viewerContent = document.getElementById("viewerContent");

const viewerImage = document.getElementById("viewerImage");

const viewerTitle = document.getElementById("viewerTitle");

const viewerCaption = document.getElementById("viewerCaption");

const viewerNumber = document.getElementById("viewerNumber");

const viewerPosition = document.getElementById("viewerPosition");

const viewerClose = document.getElementById("viewerClose");

const viewerPrev = document.getElementById("viewerPrev");

const viewerNext = document.getElementById("viewerNext");

const vaultCount = document.getElementById("vaultCount");

const vaultProgress = document.getElementById("vaultProgress");

const vaultSurprise = document.getElementById("vaultSurprise");

const surpriseButton = document.getElementById("surpriseButton");

const surpriseMessage = document.getElementById("surpriseMessage");

let currentMemory = 0;

const discoveredMemories = new Set();

const memories = Array.from(memoryOrbs).map((orb) => ({

    photo: orb.dataset.photo,
    caption: orb.dataset.caption,
    title: orb.dataset.title,
    effect: orb.dataset.effect,
    element: orb

}));


/* UPDATE PROGRESS */

function updateVaultProgress() {

    const total = memories.length;

    const discovered = discoveredMemories.size;

    vaultCount.textContent = `${discovered} / ${total}`;

    vaultProgress.style.width =
        `${(discovered / total) * 100}%`;

    if (discovered === total) {
        vaultSurprise.classList.add("unlocked");
    }

}


/* OPEN MEMORY */

function openMemory(index) {

    currentMemory =
        (index + memories.length) % memories.length;

    const memory = memories[currentMemory];

    discoveredMemories.add(currentMemory);

    memory.element.classList.add("visited");

    viewerImage.src = memory.photo;

    viewerTitle.textContent = memory.title;

    viewerCaption.textContent = memory.caption;

    const number =
        String(currentMemory + 1).padStart(2, "0");

    viewerNumber.textContent = `MEMORY ${number}`;

    viewerPosition.textContent = `${number} / 05`;

    viewerContent.classList.remove(
        "reveal-zoom",
        "reveal-film",
        "reveal-rotate",
        "reveal-light",
        "reveal-gold"
    );

    void viewerContent.offsetWidth;

    viewerContent.classList.add(memory.effect);

    memoryViewer.classList.add("active");

    document.body.style.overflow = "hidden";

    updateVaultProgress();

}


/* CLICK EACH MEMORY */

memoryOrbs.forEach((orb, index) => {

    orb.addEventListener("click", () => {
        openMemory(index);
    });

});


/* PREVIOUS AND NEXT */

viewerPrev.addEventListener("click", () => {
    openMemory(currentMemory - 1);
});

viewerNext.addEventListener("click", () => {
    openMemory(currentMemory + 1);
});


/* CLOSE VIEWER */

function closeMemoryViewer() {

    memoryViewer.classList.remove("active");

    /* Keep main website viewport locked */

    document.body.style.overflow = "hidden";

    setTimeout(() => {
        viewerImage.src = "";
    }, 450);

}

viewerClose.addEventListener("click", closeMemoryViewer);


/* CLOSE WHEN BACKGROUND IS CLICKED */

memoryViewer.addEventListener("click", (event) => {

    if (event.target === memoryViewer) {
        closeMemoryViewer();
    }

});


/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {

    if (!memoryViewer.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeMemoryViewer();
    }

    if (event.key === "ArrowRight") {
        openMemory(currentMemory + 1);
    }

    if (event.key === "ArrowLeft") {
        openMemory(currentMemory - 1);
    }

});


/* FINAL SURPRISE */

surpriseButton.addEventListener("click", () => {

    surpriseMessage.classList.add("show");

    surpriseButton.textContent =
        "A LITTLE MEMORY UNLOCKED ♡";

    surpriseButton.disabled = true;

});


/* =====================================
   WEBSITE READY
===================================== */

console.log("Nagoor's special website is ready!");
