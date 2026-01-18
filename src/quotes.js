import { vibeMap, vibeChoice} from "./vibetags";


  const cottagecoreQuote = [
    "Soft sunlight, fresh bread, and a life lived gently.",
    "Run away to the woods and let the moss name you.",
    "Small joys grow like wildflowers when you let them."
  ]

  const cyberpunkQuote = [
    "Neon dreams burn brightest in the dark.",
    "The future is glitchy, messy, and absolutely yours.",
    "Rebellion tastes like chrome and electricity."
  ]

 const  gothicQuote = [
    "Beauty blooms in shadows the sun refuses to touch.",
    "Melancholy is an art form, not a flaw.",
    "Some hearts beat louder in the dark."
  ]

  const  softQuote = [
    "Be gentle with yourself; softness is strength.",
    "Quiet moments matter more than anyone admits.",
    "You deserve tenderness without conditions."
  ]

  const vintageQuote  =[
    "Old souls carry stories in their seams.",
    "Timelessness isn’t about age — it’s about intention.",
    "Some things are meant to be cherished, not replaced."
  ]

 const  bohoQuote = [
    "Freedom looks best when it’s a little messy.",
    "Wander where your spirit feels weightless.",
    "Collect moments, colours, and stories like treasures."
  ]

  const steampunkQuote = [
    "Innovation thrives where imagination meets brass.",
    "Clockwork hearts beat with stubborn wonder.",
    "Adventure begins the moment gears start turning."
  ]

  const minimalistQuote = [
  "Less noise. More meaning.",
  "Clarity begins where clutter ends.",
  "Space is not empty — it’s intentional.",
  "Simplicity is a form of quiet confidence.",
  "Choose only what adds value.",
  "Calm is created, not found.",
  "Let the essentials speak for themselves.",
  "When nothing is extra, everything matters.",
  "Breathe. Release. Simplify.",
  "Beauty lives in the space between things."
];

const vibesMap = {
  cottagecore: cottagecoreQuote,
  cyberpunk: cyberpunkQuote,
  gothic: gothicQuote,
  minimalist: minimalistQuote,
  soft: softQuote,
  vintage: vintageQuote,
  boho: bohoQuote,
  steampunk: steampunkQuote
};

const quoteChoice = [cottagecoreQuote, cyberpunkQuote, gothicQuote, softQuote,vintageQuote, bohoQuote, steampunkQuote]
function chooseVibe(choice) {
  return vibesMap[choice.value];
}
function getQuote(quotesArray) {
    
  const randomIndex = Math.floor(Math.random() * quotesArray.length);

  return quotesArray[randomIndex];
}

function showQuote(choice) {
    const quotesArray = chooseVibe(choice);
    const newQuote = getQuote(quotesArray);
    return newQuote
}

export {getQuote, quoteChoice, chooseVibe, showQuote}