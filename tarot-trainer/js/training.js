// ======================
// SHOW SECTION (Navigation)
// ======================
function showSection(sectionId) {
    document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
    const section = document.getElementById(sectionId);
    if (section) section.style.display = "block";
}

// ======================
// CARD OF THE DAY
// ======================
function cardOfTheDay() {
    const dailyCardDiv = document.getElementById("dailyCard");
    dailyCardDiv.innerHTML = "";
    const card = getRandomCard();
    const cardDiv = createCardElement(card);
    dailyCardDiv.appendChild(cardDiv);
}

// ======================
// PRACTICE CARDS (3 cards)
// ======================
function drawPracticeCards() {
    const container = document.getElementById("practiceContainer");
    container.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        const card = getRandomCard();
        const cardDiv = createCardElement(card, true);
        container.appendChild(cardDiv);
    }
}

// ======================
// SPREAD CARDS (love, career, dreams)
// ======================
function drawSpread() {
    const type = document.getElementById("spreadType").value;
    const container = document.getElementById("spreadContainer");
    container.innerHTML = "";
    if (!type) return;

    const spread = spreads[type];

    spread.positions.forEach(position => {
        const card = getRandomCard();
        const cardDiv = createCardElement(card, true);

        // Add spread position name and meaning
        const posName = document.createElement("h4");
        posName.textContent = position.name;
        cardDiv.insertBefore(posName, cardDiv.firstChild);

        const posMeaning = document.createElement("small");
        posMeaning.textContent = position.meaning;
        cardDiv.appendChild(posMeaning);

        container.appendChild(cardDiv);
    });
}

// ======================
// FULL DECK DISPLAY
// ======================
function displayFullDeck() {
    const deckDiv = document.getElementById("deck");
    deckDiv.innerHTML = "";
    cards.forEach(card => {
        const cardDiv = createCardElement(card, true);
        deckDiv.appendChild(cardDiv);
    });
}

// ======================
// UTILITY FUNCTIONS
// ======================

// Get random card with 50% chance reversed
function getRandomCard() {
    const index = Math.floor(Math.random() * cards.length);
    const card = cards[index];
    const isReversed = Math.random() < 0.5;
    return { ...card, reversedState: isReversed };
}

// Create a card element with optional upright/reversed toggle
function createCardElement(card, showMeaning = true) {
    const div = document.createElement("div");
    div.className = "card";

    const img = document.createElement("img");
    img.src = card.image;
    if (card.reversedState) img.classList.add("reversed");
    div.appendChild(img);

    const name = document.createElement("h3");
    name.textContent = card.name;
    div.appendChild(name);

    if (showMeaning) {
        const meaning = document.createElement("div");
        meaning.className = "meaning";
        meaning.textContent = card.reversedState ? card.reversed : card.upright;
        div.appendChild(meaning);

        // Toggle upright/reversed on click
        img.addEventListener("click", () => {
            card.reversedState = !card.reversedState;
            img.classList.toggle("reversed");
            meaning.textContent = card.reversedState ? card.reversed : card.upright;
        });
    }

    return div;
}

// ======================
// SPREADS DATA
// ======================
const spreads = {
    love: {
        name: "Relationship Spread",
        positions: [
            { name: "You", meaning: "Your feelings & perspective" },
            { name: "Partner", meaning: "Their feelings & perspective" },
            { name: "Strengths", meaning: "Positive dynamics between you" },
            { name: "Challenges", meaning: "Obstacles in the relationship" },
            { name: "Outcome", meaning: "Where this relationship is heading" }
        ]
    },
    career: {
        name: "Career Spread",
        positions: [
            { name: "Current Situation", meaning: "Where you are in your career" },
            { name: "Opportunities", meaning: "Upcoming chances or potential" },
            { name: "Obstacles", meaning: "Challenges to watch out for" },
            { name: "Advice", meaning: "Recommended actions" },
            { name: "Outcome", meaning: "Future results if advice is followed" }
        ]
    },
    dreams: {
        name: "Dream Spread",
        positions: [
            { name: "Current State", meaning: "What your dream is revealing" },
            { name: "Hidden Message", meaning: "Underlying insights" },
            { name: "Guidance", meaning: "Advice from your intuition" },
            { name: "Outcome", meaning: "How to apply dream insights" }
        ]
    }
};

// ======================
// INITIALIZATION ON PAGE LOAD
// ======================
window.onload = () => {
    displayFullDeck();
    showSection('learn');
};
