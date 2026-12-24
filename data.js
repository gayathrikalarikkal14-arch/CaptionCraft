/**
 * CaptionCraft Content Data & Knowledge Base
 * Organized separately from UI and generation logic for easy expansion
 * or future AI backend integration.
 */
window.CaptionCraftData = (() => {
  const POPULAR_TOPICS = [
    "Birthday",
    "Wedding Anniversary",
    "Siblings",
    "Best Friends",
    "Couples",
    "Friendship",
    "Travel",
    "Selfies",
    "Graduation",
    "Festivals",
    "Family",
    "Achievements",
  ];

  // Clear Stage 1 Content Type quick options mapped to groups & defaults
  const STAGE_CONTENT_TYPES = [
    { id: "Photo caption", label: "Photo caption", group: "Social Media Captions", defaultSub: "Instagram photo captions", defaultPlatform: "Instagram" },
    { id: "Reel caption", label: "Reel caption", group: "Social Media Captions", defaultSub: "Instagram Reel captions", defaultPlatform: "Instagram" },
    { id: "TikTok caption", label: "TikTok caption", group: "Social Media Captions", defaultSub: "TikTok captions", defaultPlatform: "TikTok" },
    { id: "Facebook caption", label: "Facebook caption", group: "Social Media Captions", defaultSub: "Facebook captions", defaultPlatform: "Facebook" },
    { id: "Wishes", label: "Wishes", group: "Wishes and Greetings", defaultSub: "Birthday wishes", defaultPlatform: "Other / General" },
    { id: "Greetings", label: "Greetings", group: "Wishes and Greetings", defaultSub: "Festival greetings", defaultPlatform: "Other / General" },
    { id: "Messages", label: "Messages", group: "Creative Messages", defaultSub: "Appreciation messages", defaultPlatform: "Other / General" },
  ];

  const CONTENT_GROUPS = [
    {
      group: "Social Media Captions",
      kind: "social",
      items: [
        "Instagram photo captions",
        "Instagram Reel captions",
        "TikTok captions",
        "Facebook captions",
        "Selfie captions",
        "Travel captions",
        "Food captions",
        "Outfit captions",
        "Friendship captions",
        "Couple captions",
        "Family captions",
        "Everyday moments",
        "Throwback memories",
      ],
    },
    {
      group: "Wishes and Greetings",
      kind: "wish",
      items: [
        "Birthday wishes",
        "Wedding wishes",
        "Anniversary wishes",
        "Congratulations",
        "Festival greetings",
        "Thank you messages",
        "Good luck wishes",
        "Graduation wishes",
        "New job wishes",
        "Achievement messages",
        "Holiday greetings",
        "Special occasion messages",
      ],
    },
    {
      group: "Creative Messages",
      kind: "message",
      items: [
        "Compliments",
        "Friendship messages",
        "Romantic messages",
        "Sibling messages",
        "Appreciation messages",
        "Funny messages",
        "Motivational messages",
        "Short messages for someone special",
      ],
    },
  ];

  const GENERATIONS = [
    { id: "No Preference", label: "No Preference", theme: "default", badge: "Pastel Blue" },
    { id: "80s Retro", label: "80s", theme: "80s", badge: "80s Retro" },
    { id: "90s", label: "90s", theme: "90s", badge: "90s Nostalgia" },
    { id: "2000s / Y2K", label: "2000s / Y2K", theme: "2000s", badge: "Y2K Sparkle" },
    { id: "Gen Z", label: "Gen Z", theme: "genz", badge: "Modern & Witty" },
    { id: "Gen Alpha", label: "Gen Alpha", theme: "genalpha", badge: "Playful & Bold" },
    { id: "All Generations", label: "All Generations", theme: "default", badge: "Compare All 5" },
  ];

  const FIVE_GENERATIONS = ["80s Retro", "90s", "2000s / Y2K", "Gen Z", "Gen Alpha"];

  const TONES = [
    "Funny",
    "Cute",
    "Aesthetic",
    "Emotional",
    "Romantic",
    "Savage",
    "Classy",
    "Inspirational",
    "Sarcastic",
    "Trendy",
    "Simple",
    "Professional",
  ];

  const PLATFORMS = ["Instagram", "TikTok", "Facebook", "Other / General"];
  const LENGTHS = ["Short", "Medium", "Long"];
  const EMOJI_PREFERENCES = [
    "Auto Suggest",
    "Few Emojis",
    "More Emojis",
    "No Emojis",
  ];

  const RELATIONSHIPS = [
    "General",
    "Friend",
    "Best Friend",
    "Sister",
    "Brother",
    "Partner",
    "Parent",
    "Mother",
    "Father",
    "Husband",
    "Wife",
    "Colleague",
    "Teacher",
    "Family Member",
  ];

  const EXPLORE_CATEGORIES = [
    {
      id: "birthday-celebrations",
      title: "Birthday and celebrations",
      topic: "Birthday",
      quickType: "Wishes",
      contentType: "Birthday wishes",
      icon: "🎂",
      description: "Milestone toasts, cake-day laughs, and warm wishes for every age.",
      accent: "blue",
    },
    {
      id: "love-relationships",
      title: "Love and relationships",
      topic: "Couples",
      quickType: "Photo caption",
      contentType: "Couple captions",
      icon: "💌",
      description: "Date-night captions, anniversary notes, and heartfelt romantic messages.",
      accent: "lavender",
    },
    {
      id: "friendship-siblings",
      title: "Friendship and siblings",
      topic: "Best Friends",
      quickType: "Messages",
      contentType: "Friendship messages",
      icon: "🫶",
      description: "Inside jokes, built-in bestie banter, and ride-or-die appreciation.",
      accent: "powder",
    },
    {
      id: "festivals-holidays",
      title: "Festivals and holidays",
      topic: "Festivals",
      quickType: "Greetings",
      contentType: "Festival greetings",
      icon: "🪔",
      description: "Joyful lights, seasonal cheer, and festive greetings for loved ones.",
      accent: "sky",
    },
    {
      id: "travel-adventures",
      title: "Travel and adventures",
      topic: "Travel",
      quickType: "Photo caption",
      contentType: "Travel captions",
      icon: "✈️",
      description: "Road trips, boarding passes, sunsets, and wanderlust highlights.",
      accent: "blue",
    },
    {
      id: "food-lifestyle",
      title: "Food and lifestyle",
      topic: "Food & Coffee",
      quickType: "Photo caption",
      contentType: "Food captions",
      icon: "🥐",
      description: "Brunch spreads, cozy mornings, and everyday little joys.",
      accent: "lavender",
    },
    {
      id: "fashion-selfies",
      title: "Fashion and selfies",
      topic: "Selfies",
      quickType: "Photo caption",
      contentType: "Selfie captions",
      icon: "📸",
      description: "Mirror checks, outfit details, and effortless main-feed confidence.",
      accent: "powder",
    },
    {
      id: "graduation-achievements",
      title: "Graduation and achievements",
      topic: "Graduation",
      quickType: "Wishes",
      contentType: "Graduation wishes",
      icon: "🎓",
      description: "Cap-toss milestones, hard-earned wins, and proud next chapters.",
      accent: "sky",
    },
    {
      id: "congratulations-special",
      title: "Congratulations and special occasions",
      topic: "Achievements",
      quickType: "Wishes",
      contentType: "Congratulations",
      icon: "🏆",
      description: "New jobs, engagements, promotions, and big life announcements.",
      accent: "blue",
    },
    {
      id: "throwback-nostalgic",
      title: "Throwback and nostalgic moments",
      topic: "Throwback Memories",
      quickType: "Photo caption",
      contentType: "Throwback memories",
      icon: "🎞️",
      description: "Old snapshots, childhood memories, and golden-era stories.",
      accent: "lavender",
    },
  ];

  // Context-aware emoji pools mapped by keywords & tone
  const TOPIC_EMOJIS = [
    { keys: ["birthday", "bday", "cake", "born", "turning"], emojis: ["🎂", "🎉", "🎈", "🥳", "🕯️", "🎁", "🍰", "🥂"] },
    { keys: ["wedding", "anniversary", "marriage", "bride", "groom"], emojis: ["💍", "🥂", "💐", "🤍", "✨", "🕊️", "💞", "🕯️"] },
    { keys: ["friend", "bestie", "bff", "crew", "squad"], emojis: ["🫶", "💗", "👯", "✨", "🫂", "🌟", "☕", "📸"] },
    { keys: ["sibling", "sister", "brother", "bro", "sis"], emojis: ["🫶", "😂", "🏡", "✨", "💛", "🤝", "📸", "🎈"] },
    { keys: ["love", "romantic", "couple", "partner", "husband", "wife", "date", "valentine"], emojis: ["❤️", "🌹", "💌", "🥹", "✨", "💞", "🫶", "🥂"] },
    { keys: ["travel", "trip", "vacation", "flight", "beach", "mountain", "adventure"], emojis: ["✈️", "🌍", "📸", "🌴", "🧭", "🌅", "🧳", "🗺️"] },
    { keys: ["congrat", "grad", "job", "promotion", "achieve", "win", "success", "proud"], emojis: ["🏆", "🎊", "🌟", "🥂", "🎓", "👏", "🚀", "💫"] },
    { keys: ["festival", "diwali", "eid", "christmas", "holi", "holiday", "new year", "celebrat"], emojis: ["🎆", "🪔", "🎊", "🌸", "✨", "🕯️", "🎇", "🫶"] },
    { keys: ["food", "coffee", "brunch", "dinner", "cake", "bake", "tea"], emojis: ["🥐", "☕", "🍽️", "🍓", "✨", "😋", "🍰", "🥂"] },
    { keys: ["outfit", "fashion", "ootd", "style", "look", "dress"], emojis: ["👗", "✨", "👜", "🕶️", "💫", "🪞", "👠", "📸"] },
    { keys: ["selfie", "mirror", "glow", "face", "portrait"], emojis: ["📸", "✨", "🪞", "💫", "☁️", "😌", "🌷", "☀️"] },
    { keys: ["family", "mom", "mother", "dad", "father", "parent", "home"], emojis: ["🏡", "💛", "🫂", "✨", "🌷", "🥹", "☀️", "🫶"] },
    { keys: ["thank", "appreciat", "grateful", "gratitude", "teacher", "mentor"], emojis: ["🙏", "💐", "💛", "✨", "🌟", "🫶", "🌿", "💌"] },
    { keys: ["throwback", "memory", "memories", "retro", "nostalgia", "old"], emojis: ["🎞️", "📷", "🕰️", "✨", "💫", "📼", "💿", "🌈"] },
    { keys: ["good luck", "luck", "exam", "interview", "new chapter"], emojis: ["🍀", "🌟", "💪", "✨", "🚀", "🙌", "🌈", "🎯"] },
  ];

  const TONE_EMOJIS = {
    Funny: ["😂", "🙃", "😜", "✨", "💅", "🤣", "👀"],
    Cute: ["🥹", "🌷", "🧸", "💗", "✨", "🍓", "🦋"],
    Aesthetic: ["🦋", "☁️", "✨", "🪞", "🤍", "🕊️", "🌿"],
    Emotional: ["🥹", "💛", "🫂", "🕊️", "🤍", "💌", "✨"],
    Romantic: ["❤️", "🌹", "💌", "🥹", "✨", "💞", "🥂"],
    Savage: ["😎", "💅", "🔥", "🖤", "⚡", "👑", "✨"],
    Classy: ["🥂", "🤍", "✨", "🕊️", "🌟", "🕯️", "💐"],
    Inspirational: ["🌟", "🚀", "✨", "💫", "🌱", "☀️", "🏆"],
    Sarcastic: ["🙃", "☕", "😌", "💅", "👀", "😏", "✨"],
    Trendy: ["✨", "🪩", "💅", "📸", "🔥", "🫶", "🎧"],
    Simple: ["✨", "🤍", "🌿", "☀️", "💙", "🫶"],
    Professional: ["🌟", "👏", "🤝", "✨", "🏆", "🎯", "💼"],
  };

  // Curated Emoji Studio categories (rich pools so Shuffle yields fresh mixes)
  const EMOJI_STUDIO_CATEGORIES = {
    "For You": [],
    Love: ["❤️", "🥹", "💌", "🌹", "💞", "🫶", "🤍", "💍", "🥂", "✨", "💘", "🕊️", "🥰", "💓", "🌷", "💫"],
    Celebration: ["🎂", "🎉", "🥳", "🎈", "🎊", "🥂", "🏆", "🌟", "🎁", "🪔", "🎆", "👏", "✨", "🍰", "💐", "🪩"],
    Funny: ["😂", "🤣", "🙃", "😜", "😏", "👀", "☕", "💅", "🤪", "🫠", "😅", "🙈", "🍿", "💀", "😌", "🎭"],
    Cute: ["🧸", "🌷", "🍓", "🥹", "💗", "🦋", "☁️", "🌸", "🎀", "🐝", "🌈", "🫶", "🐣", "🧁", "💌", "✨"],
    Aesthetic: ["☁️", "🪞", "🦋", "🤍", "🕊️", "🌿", "✨", "🕯️", "🎧", "📷", "🌙", "☕", "🌾", "🫧", "🎞️", "🐚"],
    Travel: ["✈️", "🌍", "📸", "🌴", "🧭", "🌅", "🧳", "🗺️", "🌊", "⛰️", "🚗", "🚂", "☀️", "🏖️", "🌅", "🎒"],
    Trending: ["🫶", "🪩", "✨", "🔥", "⚡", "💅", "🎧", "📸", "🤍", "🥹", "🚀", "👑", "🦋", "🌈", "💫", "🎯"],
  };

  // Generation-based emoji personalities (dynamic cultural palettes by topic & tone)
  const GENERATION_EMOJI_PERSONALITIES = {
    "Gen Z": {
      core: ["🫀", "❤️‍🔥", "🥀", "🧿", "🪩", "🫦", "🎀", "💋", "🪐", "🫶🏻", "🧚🏻‍♀️", "🪷", "🫧", "🕯️", "🦢", "🍒", "🍵", "📸"],
      romantic: ["🫀", "❤️‍🔥", "🥀", "💋", "🫦", "🫶🏻", "🕯️", "🦢", "🫧", "💌", "🍒", "✨"],
      travel: ["🪐", "🦋", "📸", "🌅", "🫧", "🌊", "✈️", "🐚", "🎧", "🌴", "🪷", "✨"],
      celebration: ["🪩", "🥂", "🎂", "🎀", "✨", "🕯️", "🫶🏻", "📸", "🎉", "🧚🏻‍♀️", "💐", "🥳"],
      friendship: ["🫶🏻", "🎀", "🫧", "🪩", "📸", "🍵", "🧚🏻‍♀️", "🍒", "✨", "👯", "💗", "🦋"],
      funny: ["💀", "😭", "🫠", "🫦", "🪩", "💅", "👀", "🍒", "🤡", "🙃", "🍿", "✨"],
      aesthetic: ["🪷", "🫧", "🕯️", "🧿", "🪐", "🦢", "🎀", "🧚🏻‍♀️", "🪩", "🪞", "🍵", "🤍"],
      savage: ["❤️‍🔥", "🫦", "🪩", "💅", "🖤", "💋", "⚡", "🧿", "🔥", "🥂", "👀", "✨"],
    },
    "Gen Alpha": {
      core: ["💀", "😭", "🗿", "🤡", "🫠", "🥶", "🔥", "👹", "🧏‍♂️", "✨", "🐺", "💅", "⚡", "🚀", "💯", "👑"],
      romantic: ["😭", "🫶", "🔥", "✨", "💀", "💗", "💯", "🥂", "🥹", "⚡", "🌷", "❤️"],
      travel: ["🚀", "🌍", "📸", "⚡", "🥶", "🔥", "🌊", "🌴", "🧭", "✨", "🌅", "🗿"],
      celebration: ["🔥", "🥶", "🎉", "💅", "✨", "🚀", "🏆", "💯", "🥳", "⚡", "🎂", "👑"],
      friendship: ["💀", "😭", "🤝", "🔥", "💅", "✨", "💯", "🫶", "😂", "⚡", "🐺", "🥳"],
      funny: ["💀", "😭", "🗿", "🤡", "🫠", "👹", "🐺", "👀", "🤪", "🍿", "⚡", "😂"],
      aesthetic: ["✨", "🥶", "🔥", "⚡", "🪞", "🎧", "🚀", "🪩", "💫", "🌊", "🌙", "💅"],
      savage: ["🗿", "🥶", "🔥", "🐺", "🧏‍♂️", "💅", "💀", "⚡", "👑", "👹", "💯", "😎"],
    },
    "90s": {
      core: ["🥰", "💕", "🌷", "🦋", "✨", "☕", "🌻", "💌", "🎶", "🌸", "💖", "🌈", "📷", "💿"],
      romantic: ["🥰", "💕", "💌", "💖", "🌹", "✨", "🌷", "🥂", "🥹", "💞", "🎶", "🌸"],
      travel: ["📷", "🌻", "✈️", "🌈", "🎶", "🌊", "☕", "🦋", "💿", "✨", "🌴", "🌅"],
      celebration: ["🎂", "🎉", "💕", "✨", "🌸", "🥂", "💖", "🎈", "🎶", "🥰", "🥳", "💐"],
      friendship: ["🥰", "💕", "🌸", "🦋", "💌", "🫶", "☕", "💖", "🌻", "🎶", "👯", "✨"],
      funny: ["😂", "🙃", "☕", "😜", "✨", "✌️", "🎶", "🌈", "💅", "😌", "📷", "🌻"],
      aesthetic: ["🌷", "🦋", "☕", "🌻", "🌸", "✨", "📷", "🎶", "🤍", "☁️", "💌", "🌈"],
      savage: ["💅", "😎", "☕", "✨", "🔥", "💖", "👑", "🖤", "🙃", "🎶", "⚡", "✌️"],
    },
    "2000s / Y2K": {
      core: ["💖", "✨", "🦋", "📱", "💋", "🪩", "🎀", "💕", "🌟", "💿", "🍒", "🫧", "🛍️", "💫"],
      romantic: ["💖", "💕", "💋", "🎀", "🦋", "💌", "✨", "🫶", "🍒", "🌟", "💞", "🥂"],
      travel: ["📸", "🦋", "✨", "🌴", "💖", "🪩", "🕶️", "🌅", "🫧", "💫", "✈️", "🌺"],
      celebration: ["🎂", "🪩", "💖", "✨", "🥂", "🎀", "🌟", "🎉", "🥳", "💋", "💐", "💎"],
      friendship: ["💖", "🦋", "🎀", "📱", "💕", "✨", "🍒", "🫶", "👯", "🌟", "💿", "🫧"],
      funny: ["😜", "💅", "😂", "👀", "💖", "🙃", "📱", "✨", "💋", "🎭", "🫠", "☕"],
      aesthetic: ["🦋", "🫧", "💖", "✨", "🪞", "💿", "🎀", "💫", "🌙", "💎", "🕊️", "🌸"],
      savage: ["💋", "💅", "💖", "🔥", "🪩", "😎", "⚡", "👑", "🖤", "✨", "💎", "👀"],
    },
    "80s Retro": {
      core: ["🌹", "💖", "🎶", "🌈", "⭐", "💃", "🕺", "🎸", "🪩", "🌺", "🥂", "🎂", "🌴", "📼"],
      romantic: ["🌹", "💖", "🎶", "💃", "🕺", "🥂", "✨", "🌺", "💌", "⭐", "💞", "🌅"],
      travel: ["🌴", "🌈", "⭐", "🌺", "📸", "☀️", "🎶", "🚗", "🌊", "🕺", "✈️", "🌅"],
      celebration: ["🎂", "🪩", "💃", "🕺", "🎶", "⭐", "🌈", "🥂", "🎉", "💖", "🎸", "🎈"],
      friendship: ["🎶", "🌈", "⭐", "💃", "🕺", "💖", "🌺", "☕", "📷", "✨", "🎸", "🫶"],
      funny: ["🕺", "💃", "😂", "🎸", "🌈", "😜", "📼", "⭐", "🪩", "🙃", "🎶", "🍿"],
      aesthetic: ["🌹", "🌺", "🌈", "⭐", "🎶", "✨", "🪩", "📼", "🌅", "🌴", "💖", "🕯️"],
      savage: ["🎸", "🪩", "🔥", "💃", "🕺", "⭐", "😎", "⚡", "🌹", "👑", "🎶", "🖤"],
    },
    "No Preference": {
      core: ["✨", "💙", "🌟", "🫶", "📸", "☀️", "🤍", "🎉", "🌷", "💫", "🌿", "🥂"],
      romantic: ["❤️", "🥹", "💌", "🌹", "✨", "💞", "🥂", "🤍", "🫶", "🌷", "💫", "🕯️"],
      travel: ["✈️", "🌍", "📸", "🌴", "🌅", "🧭", "🌊", "☀️", "✨", "🧳", "🗺️", "⛰️"],
      celebration: ["🎂", "🎉", "🥳", "🥂", "🎈", "🌟", "🏆", "🎊", "✨", "💐", "🎁", "👏"],
      friendship: ["🫶", "💗", "👯", "✨", "🫂", "🌟", "☕", "📸", "💛", "🌷", "🥂", "😊"],
      funny: ["😂", "🙃", "😜", "☕", "✨", "💅", "🤣", "👀", "😌", "🎭", "🍿", "😄"],
      aesthetic: ["☁️", "🪞", "🦋", "🤍", "✨", "🕊️", "🌿", "🕯️", "🎧", "📷", "🌙", "🫧"],
      savage: ["😎", "💅", "🔥", "🖤", "⚡", "👑", "✨", "🥂", "👀", "💯", "😈", "🌟"],
    },
  };

  const RELATIONSHIP_CONTEXT = {
    General: { noun: "someone special", address: "you", possessive: "your", vibe: "warm" },
    Friend: { noun: "my friend", address: "friend", possessive: "your", vibe: "warm" },
    "Best Friend": { noun: "my best friend", address: "bestie", possessive: "your", vibe: "loyal" },
    Sister: { noun: "my sister", address: "sis", possessive: "your", vibe: "close" },
    Brother: { noun: "my brother", address: "bro", possessive: "your", vibe: "playful" },
    Partner: { noun: "my favorite person", address: "love", possessive: "your", vibe: "affectionate" },
    Parent: { noun: "Mom & Dad", address: "you", possessive: "your", vibe: "grateful" },
    Mother: { noun: "Mom", address: "Mom", possessive: "your", vibe: "grateful" },
    Father: { noun: "Dad", address: "Dad", possessive: "your", vibe: "respectful" },
    Husband: { noun: "my husband", address: "love", possessive: "your", vibe: "devoted" },
    Wife: { noun: "my wife", address: "love", possessive: "your", vibe: "adoring" },
    Colleague: { noun: "an amazing colleague", address: "friend", possessive: "your", vibe: "collegial" },
    Teacher: { noun: "an inspiring teacher", address: "mentor", possessive: "your", vibe: "respectful" },
    "Family Member": { noun: "our family", address: "dear", possessive: "your", vibe: "heartfelt" },
  };

  return {
    POPULAR_TOPICS,
    STAGE_CONTENT_TYPES,
    CONTENT_GROUPS,
    GENERATIONS,
    FIVE_GENERATIONS,
    TONES,
    PLATFORMS,
    LENGTHS,
    EMOJI_PREFERENCES,
    RELATIONSHIPS,
    EXPLORE_CATEGORIES,
    TOPIC_EMOJIS,
    TONE_EMOJIS,
    EMOJI_STUDIO_CATEGORIES,
    GENERATION_EMOJI_PERSONALITIES,
    RELATIONSHIP_CONTEXT,
  };
})();
