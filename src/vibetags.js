const steampunkTag = ["brass gears", "victorian machinery", "goggles", "industrial vintage", "mechanical aesthetic", "retro-futuristic", "steam engines", "dark brass tones"];

const bohoTag =["bohemian decor", "earthy tones", "woven textures", "boho fashion", "natural fabrics", "warm neutrals", "eclectic style", "plants rattan"];

const vintageTag = ["retro aesthetic", "film grain", "old camera", "sepia tones", "antique objects", "70s style", "vintage fashion", "nostalgic vibe"];

const softTag = ["pastel colors", "dreamy aesthetic", "soft light", "gentle tones", "cozy soft", "airy pastel", "delicate textures", "warm glow"];

const minimalistTag = ["clean design", "neutral tones", "simple interior", "white space", "modern minimal", "tidy aesthetic", "soft light", "minimal decor"];

const gothicTag = ["dark aesthetic", "black lace", "gothic architecture", "candles", "moody shadows", "victorian gothic", "dramatic lighting", "gothic fashion"];

const cyberpunkTag = ["neon lights", "futuristic city", "rain night", "holograms", "dystopian", "neon signs", "sci-fi street", "cyber aesthetic"];

const cottagecoreTag = ["cottage", "wildflowers", "meadows", "baking", "cozy home", "nature aesthetic", "vintage rural", "soft sunlight"]


const vibeChoice = [cottagecoreTag, cyberpunkTag, gothicTag, softTag,vintageTag, bohoTag, steampunkTag]
 

const vibeMap = {
  cottagecore: cottagecoreTag,
  cyberpunk: cyberpunkTag,
  gothic: gothicTag,
  minimalist: minimalistTag,
  soft: softTag,
  vintage: vintageTag,
  boho: bohoTag,
  steampunk: steampunkTag
};

function chooseVibes(choice) {
  return vibeMap[choice.value];
}

function getTag(vibeChoice) {
    
  const randomIndex = Math.floor(Math.random() * vibeChoice.length);

  return vibeChoice[randomIndex];
}

export {getTag, chooseVibes, vibeChoice, vibeMap}