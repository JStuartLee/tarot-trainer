const cards = [
  { name: "The Fool", image: "cards/0_fool.jpg", upright: "New beginnings, adventure", reversed: "Recklessness, hesitation" },
  { name: "The Magician", image: "cards/1_magician.jpg", upright: "Manifestation, power", reversed: "Manipulation, poor planning" },
  { name: "The High Priestess", image: "cards/2_high_priestess.jpg", upright: "Intuition, secrets", reversed: "Hidden agendas, blocked intuition" },
  { name: "The Empress", image: "cards/3_empress.jpg", upright: "Fertility, abundance", reversed: "Dependence, smothering" },
  { name: "The Emperor", image: "cards/4_emperor.jpg", upright: "Authority, structure", reversed: "Domination, rigidity" },
  { name: "The Hierophant", image: "cards/5_hierophant.jpg", upright: "Tradition, learning", reversed: "Rebellion, unconventional" },
  { name: "The Lovers", image: "cards/6_lovers.jpg", upright: "Love, union", reversed: "Disharmony, imbalance" },
  { name: "The Chariot", image: "cards/7_chariot.jpg", upright: "Control, willpower", reversed: "Loss of control, aggression" },
  { name: "Strength", image: "cards/11_strength.jpg", upright: "Courage, patience", reversed: "Weakness, self-doubt" },
  { name: "The Hermit", image: "cards/9_hermit.jpg", upright: "Introspection, solitude", reversed: "Isolation, loneliness" },
  { name: "Wheel of Fortune", image: "cards/10_wheel.jpg", upright: "Cycles, destiny", reversed: "Bad luck, resistance to change" },
  { name: "Justice", image: "cards/8_justice.jpg", upright: "Fairness, truth", reversed: "Dishonesty, imbalance" },
  { name: "The Hanged Man", image: "cards/12_hanged_man.jpg", upright: "Surrender, new perspective", reversed: "Delays, resistance" },
  { name: "Death", image: "cards/13_death.jpg", upright: "Transformation, endings", reversed: "Resistance to change, stagnation" },
  { name: "Temperance", image: "cards/14_temperance.jpg", upright: "Balance, harmony", reversed: "Imbalance, excess" },
  { name: "The Devil", image: "cards/15_devil.jpg", upright: "Bondage, addiction", reversed: "Freedom, release" },
  { name: "The Tower", image: "cards/16_tower.jpg", upright: "Sudden change, upheaval", reversed: "Avoidance of disaster, fear" },
  { name: "The Star", image: "cards/17_star.jpg", upright: "Hope, inspiration", reversed: "Lack of faith, discouragement" },
  { name: "The Moon", image: "cards/18_moon.jpg", upright: "Illusion, intuition", reversed: "Confusion, fear" },
  { name: "The Sun", image: "cards/19_sun.jpg", upright: "Joy, success", reversed: "Temporary sadness, delays" },
  { name: "Judgement", image: "cards/20_judgement.jpg", upright: "Awakening, rebirth", reversed: "Self-doubt, stagnation" },
  { name: "The World", image: "cards/21_world.jpg", upright: "Completion, fulfillment", reversed: "Incompletion, delays" },

  // Wands suit
  { name: "Ace of Wands", image: "cards/22_ace_wands.jpg", upright: "New opportunities, inspiration", reversed: "Delays, lack of motivation" },
  { name: "Two of Wands", image: "cards/23_two_wands.jpg", upright: "Planning, progress", reversed: "Fear of unknown, lack of planning" },
  { name: "Three of Wands", image: "cards/24_three_wands.jpg", upright: "Expansion, foresight", reversed: "Obstacles, delays" },
  { name: "Four of Wands", image: "cards/25_four_wands.jpg", upright: "Celebration, harmony", reversed: "Conflict, instability" },
  { name: "Five of Wands", image: "cards/26_five_wands.jpg", upright: "Competition, challenges", reversed: "Avoiding conflict, compromise" },
  { name: "Six of Wands", image: "cards/27_six_wands.jpg", upright: "Victory, recognition", reversed: "Ego, lack of recognition" },
  { name: "Seven of Wands", image: "cards/28_seven_wands.jpg", upright: "Defense, perseverance", reversed: "Giving up, overwhelmed" },
  { name: "Eight of Wands", image: "cards/29_eight_wands.jpg", upright: "Speed, progress", reversed: "Delays, frustration" },
  { name: "Nine of Wands", image: "cards/30_nine_wands.jpg", upright: "Resilience, stamina", reversed: "Exhaustion, giving up" },
  { name: "Ten of Wands", image: "cards/31_ten_wands.jpg", upright: "Burden, responsibility", reversed: "Release, delegation" },
  { name: "Page of Wands", image: "cards/32_page_wands.jpg", upright: "Exploration, enthusiasm", reversed: "Lack of direction, setbacks" },
  { name: "Knight of Wands", image: "cards/33_knight_wands.jpg", upright: "Adventure, energy", reversed: "Impulsiveness, haste" },
  { name: "Queen of Wands", image: "cards/34_queen_wands.jpg", upright: "Confidence, determination", reversed: "Jealousy, aggression" },
  { name: "King of Wands", image: "cards/35_king_wands.jpg", upright: "Leadership, vision", reversed: "Impulsiveness, overbearing" },

  // Cups suit
  { name: "Ace of Cups", image: "cards/36_ace_cups.jpg", upright: "Love, new emotions", reversed: "Blocked emotions, emptiness" },
  { name: "Two of Cups", image: "cards/37_two_cups.jpg", upright: "Partnership, attraction", reversed: "Breakup, imbalance" },
  { name: "Three of Cups", image: "cards/38_three_cups.jpg", upright: "Celebration, friendship", reversed: "Gossip, overindulgence" },
  { name: "Four of Cups", image: "cards/39_four_cups.jpg", upright: "Contemplation, apathy", reversed: "Awareness, new opportunities" },
  { name: "Five of Cups", image: "cards/40_five_cups.jpg", upright: "Loss, regret", reversed: "Moving on, acceptance" },
  { name: "Six of Cups", image: "cards/41_six_cups.jpg", upright: "Nostalgia, reunion", reversed: "Stuck in the past, naivety" },
  { name: "Seven of Cups", image: "cards/42_seven_cups.jpg", upright: "Choices, imagination", reversed: "Illusion, clarity" },
  { name: "Eight of Cups", image: "cards/43_eight_cups.jpg", upright: "Walking away, introspection", reversed: "Fear of change, stagnation" },
  { name: "Nine of Cups", image: "cards/44_nine_cups.jpg", upright: "Contentment, wish fulfillment", reversed: "Greed, dissatisfaction" },
  { name: "Ten of Cups", image: "cards/45_ten_cups.jpg", upright: "Happiness, family", reversed: "Disconnection, misalignment" },
  { name: "Page of Cups", image: "cards/46_page_cups.jpg", upright: "Creativity, curiosity", reversed: "Emotional immaturity, insecurity" },
  { name: "Knight of Cups", image: "cards/47_knight_cups.jpg", upright: "Romance, charm", reversed: "Moodiness, unrealistic" },
  { name: "Queen of Cups", image: "cards/48_queen_cups.jpg", upright: "Compassion, intuition", reversed: "Emotional insecurity, dependence" },
  { name: "King of Cups", image: "cards/49_king_cups.jpg", upright: "Balance, diplomacy", reversed: "Manipulation, moodiness" },

  // Swords suit
  { name: "Ace of Swords", image: "cards/50_ace_swords.jpg", upright: "Clarity, truth", reversed: "Confusion, chaos" },
  { name: "Two of Swords", image: "cards/51_two_swords.jpg", upright: "Indecision, choices", reversed: "Confusion, stalemate" },
  { name: "Three of Swords", image: "cards/52_three_swords.jpg", upright: "Heartbreak, sorrow", reversed: "Healing, forgiveness" },
  { name: "Four of Swords", image: "cards/53_four_swords.jpg", upright: "Rest, recovery", reversed: "Exhaustion, burnout" },
  { name: "Five of Swords", image: "cards/54_five_swords.jpg", upright: "Conflict, loss", reversed: "Reconciliation, compromise" },
  { name: "Six of Swords", image: "cards/55_six_swords.jpg", upright: "Transition, healing", reversed: "Stagnation, emotional baggage" },
  { name: "Seven of Swords", image: "cards/56_seven_swords.jpg", upright: "Strategy, deception", reversed: "Confession, accountability" },
  { name: "Eight of Swords", image: "cards/57_eight_swords.jpg", upright: "Restriction, fear", reversed: "Release, empowerment" },
  { name: "Nine of Swords", image: "cards/58_nine_swords.jpg", upright: "Anxiety, nightmares", reversed: "Recovery, hope" },
  { name: "Ten of Swords", image: "cards/59_ten_swords.jpg", upright: "Endings, betrayal", reversed: "Recovery, new beginnings" },
  { name: "Page of Swords", image: "cards/60_page_swords.jpg", upright: "Curiosity, alertness", reversed: "Deception, distraction" },
  { name: "Knight of Swords", image: "cards/61_knight_swords.jpg", upright: "Action, ambition", reversed: "Impulsiveness, recklessness" },
  { name: "Queen of Swords", image: "cards/62_queen_swords.jpg", upright: "Perceptive, independent", reversed: "Coldness, bitterness" },
  { name: "King of Swords", image: "cards/63_king_swords.jpg", upright: "Authority, intellect", reversed: "Manipulative, rigid" },

  // Pentacles suit
  { name: "Ace of Pentacles", image: "cards/64_ace_pentacles.jpg", upright: "New financial opportunity", reversed: "Lost opportunity, delays" },
  { name: "Two of Pentacles", image: "cards/65_two_pentacles.jpg", upright: "Balance, adaptability", reversed: "Overwhelm, disorganization" },
  { name: "Three of Pentacles", image: "cards/66_three_pentacles.jpg", upright: "Teamwork, skill", reversed: "Lack of collaboration, conflict" },
  { name: "Four of Pentacles", image: "cards/67_four_pentacles.jpg", upright: "Control, stability", reversed: "Greed, rigidity" },
  { name: "Five of Pentacles", image: "cards/68_five_pentacles.jpg", upright: "Financial loss, struggle", reversed: "Recovery, hope" },
  { name: "Six of Pentacles", image: "cards/69_six_pentacles.jpg", upright: "Generosity, sharing", reversed: "Debt, selfishness" },
  { name: "Seven of Pentacles", image: "cards/70_seven_pentacles.jpg", upright: "Patience, assessment", reversed: "Impatience, lack of reward" },
  { name: "Eight of Pentacles", image: "cards/71_eight_pentacles.jpg", upright: "Skill, dedication", reversed: "Mediocrity, lack of focus" },
  { name: "Nine of Pentacles", image: "cards/72_nine_pentacles.jpg", upright: "Abundance, luxury", reversed: "Financial setbacks, dependence" },
  { name: "Ten of Pentacles", image: "cards/73_ten_pentacles.jpg", upright: "Wealth, legacy", reversed: "Loss, instability" },
  { name: "Page of Pentacles", image: "cards/74_page_pentacles.jpg", upright: "Learning, curiosity", reversed: "Lack of progress, immaturity" },
  { name: "Knight of Pentacles", image: "cards/75_knight_pentacles.jpg", upright: "Reliability, diligence", reversed: "Stubbornness, laziness" },
  { name: "Queen of Pentacles", image: "cards/76_queen_pentacles.jpg", upright: "Nurturing, practicality", reversed: "Self-centered, financial insecurity" },
  { name: "King of Pentacles", image: "cards/77_king_pentacles.jpg", upright: "Success, security", reversed: "Greed, arrogance" }
];

// Helper to shuffle an array
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Create a card element
function createCardElement(card) {
  const cardDiv = document.createElement("div");
  cardDiv.className = "card";

  const cardInner = document.createElement("div");
  cardInner.className = "card-inner";

  // Front face
  const front = document.createElement("div");
  front.className = "card-front";
  const img = document.createElement("img");
  img.src = card.image;
  front.appendChild(img);

  // Back face (meaning)
  const back = document.createElement("div");
  back.className = "card-back";
  back.textContent = card.upright; // default upright

  // Track reversed state
  card.reversedState = false;

  // Click to flip card
  cardDiv.addEventListener("click", () => {
    card.reversedState = !card.reversedState;

    // Update meaning
    back.textContent = card.reversedState ? card.reversed : card.upright;

    // Flip card visually
    cardDiv.classList.toggle("flipped");
  });

  cardInner.appendChild(front);
  cardInner.appendChild(back);
  cardDiv.appendChild(cardInner);

  return cardDiv;
}

// -------------------------
// Section 1: Learn the Cards
// -------------------------
const deckDiv = document.getElementById("deck");

function displayFullDeck() {
  deckDiv.innerHTML = "";
  cards.forEach(card => {
    const cardEl = createCardElement(card);
    deckDiv.appendChild(cardEl);
  });
}

// Call on load
displayFullDeck();

// -------------------------
// Section 2: 3-Card Practice
// -------------------------
function drawPracticeCards() {
  const container = document.getElementById("practiceContainer");
  container.innerHTML = "";

  const shuffled = shuffleArray([...cards]);
  const selected = shuffled.slice(0, 3);

  selected.forEach(card => {
    const cardEl = createCardElement(card);
    container.appendChild(cardEl);
  });
}

// -------------------------
// Section 3: Card of the Day
// -------------------------
function cardOfTheDay() {
  const container = document.getElementById("dailyCard");
  container.innerHTML = "";

  const randomCard = cards[Math.floor(Math.random() * cards.length)];
  const cardEl = createCardElement(randomCard);
  container.appendChild(cardEl);
}

// -------------------------
// Section 4: Spreads
// -------------------------
function drawSpread() {
  const type = document.getElementById("spreadType").value;
  const container = document.getElementById("spreadContainer");
  container.innerHTML = "";

  if (!type) return;

  let count = 3; // default
  if (type === "love") count = 3;
  if (type === "career") count = 5;
  if (type === "dreams") count = 4;

  const shuffled = shuffleArray([...cards]).slice(0, count);
  shuffled.forEach(card => {
    const cardEl = createCardElement(card);
    container.appendChild(cardEl);
  });
}

// -------------------------
// Navigation helper
// -------------------------
function showSection(sectionId) {
  ["learn", "practice", "spreads"].forEach(id => {
    document.getElementById(id).style.display = (id === sectionId) ? "flex" : "none";
  });
}
