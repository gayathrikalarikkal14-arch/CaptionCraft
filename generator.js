/**
 * CaptionCraft Generation Engine
 * Pure, DOM-free module focused on natural, human-sounding captions
 * with genuine length variety (ultra-short, short, medium, long) and
 * distinct generation personalities.
 */
window.CaptionCraftEngine = (() => {
  const Data = window.CaptionCraftData;

  function detectIntent(topic, contentType) {
    const combined = `${topic} ${contentType}`.toLowerCase();

    if (/birthday|bday|turning|cake day/.test(combined)) return "birthday";
    if (/anniversary|wedding|marriage|engaged|engagement/.test(combined)) return "anniversary";
    if (/graduat|degree|diploma|convocation/.test(combined)) return "graduation";
    if (/new job|promotion|career|hired|office/.test(combined)) return "newjob";
    if (/congrat|achieve|win|award|success|milestone|proud/.test(combined)) return "congrats";
    if (/festival|diwali|holi|eid|christmas|holiday|new year|navratri|thanksgiving/.test(combined)) return "festival";
    if (/thank|appreciat|grateful|gratitude|teacher|mentor/.test(combined)) return "thankyou";
    if (/good luck|best of luck|exam|interview|new chapter/.test(combined)) return "goodluck";
    if (/sibling|sister|brother|bro|sis/.test(combined)) return "sibling";
    if (/best friend|friend|friendship|bff/.test(combined)) return "friendship";
    if (/couple|romantic|love|partner|husband|wife|valentine|date night/.test(combined)) return "romance";
    if (/travel|trip|vacation|adventure|beach|mountain|flight|wander|sunset/.test(combined)) return "travel";
    if (/selfie|outfit|fashion|ootd|mirror|look/.test(combined)) return "selfie";
    if (/food|coffee|brunch|dinner|lunch|bake|tea/.test(combined)) return "food";
    if (/family|mom|mother|dad|father|parents|home/.test(combined)) return "family";
    if (/throwback|tbt|memory|memories|nostalg|childhood/.test(combined)) return "throwback";
    if (/compliment/.test(combined)) return "compliment";
    if (/motivat|inspir/.test(combined)) return "motivational";
    return "general";
  }

  function isSocialContentType(contentType) {
    const socialGroup = Data.CONTENT_GROUPS.find((g) => g.kind === "social");
    const lower = (contentType || "").toLowerCase();
    return (
      (socialGroup && socialGroup.items.some((item) => item.toLowerCase() === lower)) ||
      /caption|reel|tiktok|instagram|facebook|selfie|travel|food|outfit|throwback|photo/.test(lower)
    );
  }

  function resolveEmojiMoodKey(topic, contentType, tone) {
    const intent = detectIntent(topic, contentType);
    if (tone === "Funny" || tone === "Sarcastic") return "funny";
    if (tone === "Savage") return "savage";
    if (tone === "Romantic" || intent === "romance" || intent === "anniversary") return "romantic";
    if (intent === "travel") return "travel";
    if (["birthday", "graduation", "newjob", "congrats", "festival"].includes(intent)) return "celebration";
    if (["friendship", "sibling", "family", "thankyou", "compliment"].includes(intent)) return "friendship";
    if (tone === "Aesthetic" || intent === "selfie" || intent === "throwback") return "aesthetic";
    return "core";
  }

  function buildGenerationEmojiPool(topic, contentType, tone, generation) {
    const combined = `${topic} ${contentType}`.toLowerCase();
    const moodKey = resolveEmojiMoodKey(topic, contentType, tone);
    const personalities = Data.GENERATION_EMOJI_PERSONALITIES || {};
    const genProfile = personalities[generation] || personalities["No Preference"] || {};

    const moodList = genProfile[moodKey] || [];
    const coreList = genProfile.core || [];

    const topicList = [];
    Data.TOPIC_EMOJIS.forEach((entry) => {
      if (entry.keys.some((k) => combined.includes(k))) {
        topicList.push(...entry.emojis);
      }
    });

    const toneList = Data.TONE_EMOJIS[tone] || ["✨", "💙", "🌟"];
    return [...new Set([...moodList, ...topicList.slice(0, 4), ...coreList, ...toneList])];
  }

  function suggestEmojis(topic, contentType, tone, generation, preference, seed = 0) {
    if (preference === "No Emojis") {
      return { inline: "", palette: [] };
    }

    const effectiveGen = generation === "All Generations" ? "No Preference" : generation;
    const unique = buildGenerationEmojiPool(topic, contentType, tone, effectiveGen);

    // Do not force emojis onto every single caption; let real posts breathe
    if (preference === "Auto Suggest" || preference === "Automatically Suggested Emojis") {
      if (seed % 3 === 1) {
        return { inline: "", palette: unique.slice(0, 6) };
      }
    } else if (preference === "Few Emojis" && seed % 2 === 1) {
      return { inline: "", palette: unique.slice(0, 6) };
    }

    let count = 1;
    if (preference === "More Emojis") count = seed % 2 === 0 ? 3 : 2;
    else if (preference === "Auto Suggest" || preference === "Automatically Suggested Emojis") {
      count = tone === "Simple" || tone === "Professional" ? 1 : seed % 4 === 0 ? 2 : 1;
    }

    const offset = unique.length ? Math.abs(Number(seed)) % unique.length : 0;
    const rotated = unique.length ? [...unique.slice(offset), ...unique.slice(0, offset)] : [];
    const chosen = rotated.slice(0, count);
    return {
      inline: chosen.join(" "),
      palette: unique.slice(0, 6),
    };
  }

  function generateHashtags(topic, contentType, intent, generation, platform, tone) {
    const showHashtags = isSocialContentType(contentType) || platform === "Instagram" || platform === "TikTok";
    if (!showHashtags && platform === "Other / General") {
      return [];
    }
    if (platform === "Other / General" && !isSocialContentType(contentType)) {
      return [];
    }

    const cleanSlug = topic
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .trim()
      .split(/\s+/)
      .slice(0, 3)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join("");

    const intentTags = {
      birthday: ["#BirthdayVibes", "#CakeDay", "#HBD"],
      anniversary: ["#Anniversary", "#Us", "#LoveStory"],
      graduation: ["#GradDay", "#ClassOf2026", "#Graduated"],
      newjob: ["#NewJob", "#NextChapter", "#DayOne"],
      congrats: ["#Congrats", "#BigWin", "#Milestone"],
      festival: ["#FestiveSeason", "#Celebration", "#GoodVibes"],
      thankyou: ["#Thankful", "#Grateful", "#Appreciation"],
      goodluck: ["#GoodLuck", "#YouGotThis", "#RootingForYou"],
      sibling: ["#Siblings", "#Family", "#Besties"],
      friendship: ["#BestFriends", "#GoodTimes", "#MyPeople"],
      romance: ["#Us", "#DateNight", "#CoupleGoals"],
      travel: ["#TravelDiaries", "#OnTheRoad", "#Wanderlust"],
      selfie: ["#Selfie", "#GoldenHour", "#OOTD"],
      food: ["#Foodie", "#GoodEats", "#CoffeeTime"],
      family: ["#FamilyTime", "#Home", "#SundayVibes"],
      throwback: ["#Throwback", "#TBT", "#OldMemories"],
      compliment: ["#GoodEnergy", "#Glowing", "#Kindness"],
      motivational: ["#KeepGoing", "#DailyMood", "#Progress"],
      general: ["#LifeLately", "#GoodVibes", "#Moments"],
    };

    const genTag = {
      "80s Retro": "#RetroVibes",
      "90s": "#90sNostalgia",
      "2000s / Y2K": "#Y2K",
      "Gen Z": "#Dump",
      "Gen Alpha": "#Peak",
      "No Preference": "",
    };

    const tags = [];
    if (cleanSlug && cleanSlug.length > 2) tags.push(`#${cleanSlug}`);
    tags.push(...(intentTags[intent] || intentTags.general));
    if (genTag[generation]) tags.push(genTag[generation]);
    if (tone === "Aesthetic") tags.push("#Aesthetic");

    const maxTags = platform === "Facebook" ? 2 : 3;
    return [...new Set(tags)].slice(0, maxTags);
  }

  function getRecipientMeta(relationship) {
    return Data.RELATIONSHIP_CONTEXT[relationship] || Data.RELATIONSHIP_CONTEXT.General;
  }

  function cleanTopicLabel(rawTopic, contentType) {
    const trimmed = (rawTopic || "").trim();
    if (trimmed) return trimmed;
    return contentType || "today";
  }

  /**
   * Natural, human caption banks grouped by generation and length tier:
   *   ultraShort: 1–3 words
   *   short: 3–6 words
   *   medium: conversational everyday sentence
   *   long: warmer/expressive note (only when fitting)
   */
  const NATURAL_VOICES = {
    "80s Retro": {
      ultraShort: [
        "Pure magic.",
        "Timeless.",
        "Forever young.",
        "Pure gold.",
        "Classic.",
        "Still glowing.",
      ],
      short: [
        "Some things never get old.",
        "Made for the photo album.",
        "Just like the good old days.",
        "Always my favorite song.",
        "Warm nights and bright smiles.",
        "Nothing beats an original.",
        "Keep this feeling forever.",
        "Real love, no shortcuts.",
      ],
      medium: [
        "Feels like a Polaroid I’d keep on the fridge forever.",
        "Funny how the best moments never really go out of style.",
        "Still one of my favorite feelings in the whole world.",
        "You can’t fake warmth like this, and I love that.",
        "Here’s to slow evenings, loud laughs, and real company.",
        "Some memories stay bright no matter how many years pass.",
        "Putting {topic} right at the top of my favorite days.",
        "There’s something timeless about {topic} with {target}.",
      ],
      long: [
        "Years go by so fast, yet days like {topic} feel just as warm and golden as they ever did.",
        "If I could bottle the feeling of {topic} with {target} and replay it like a favorite record, I would.",
        "Nothing fancy about it — just real laughter, warm hearts, and a {topic} memory worth holding onto.",
      ],
      intents: {
        birthday: [
          "Happy birthday, {target}!",
          "Still glowing after all these years.",
          "Another classic year for {target}.",
          "Happy birthday to {target} — still the brightest person in the room.",
          "Cheers to {target} on your birthday, hope today feels timeless.",
          "Wishing {target} a birthday full of real laughs and great music.",
        ],
        anniversary: [
          "Forever us.",
          "Still choosing you.",
          "Years later, still my favorite.",
          "Happy anniversary — still dancing to our favorite song.",
          "Time flies when you’re with the right person. Happy anniversary.",
          "Still sweet, still steady, still my favorite love story.",
        ],
        friendship: [
          "Real ones stay.",
          "Friends like {target} never fade.",
          "Same laughs, every single year.",
          "Funny how {target} still feels like Saturday morning.",
          "Grateful for {target} — no matter how long it’s been, we pick right back up.",
        ],
        travel: [
          "Golden hour.",
          "Postcard view.",
          "Chasing the sun.",
          "Windows down, radio up, nowhere I’d rather be.",
          "Some views really do feel like an old summer movie.",
        ],
        romance: [
          "Always you.",
          "My favorite person.",
          "Still gives me butterflies.",
          "You still look at me the exact same way, and I love it.",
          "Every room feels warmer when {target} walks in.",
        ],
      },
    },

    "90s": {
      ultraShort: [
        "Feels like home.",
        "Worth keeping.",
        "Good times.",
        "Simply happy.",
        "Always this.",
        "Heart full.",
      ],
      short: [
        "Zero filter, just us.",
        "Still smiling about this.",
        "Didn’t want today to end.",
        "Just good people, honestly.",
        "My favorite kind of afternoon.",
        "Easy laughs, zero stress.",
        "Some days just stick.",
        "Right where I belong.",
      ],
      medium: [
        "Honestly, days like {topic} make everything else feel way less serious.",
        "Found myself smiling at nothing thinking about {topic} again.",
        "You don’t need big plans when {target} shows up.",
        "Still my favorite person to sit on the porch and talk with.",
        "This whole {topic} mood felt so simple and real.",
        "No rushing, no pretending — just enjoying {topic} while it’s here.",
        "Every time I look at this, I remember how hard we laughed.",
        "Glad I didn’t rush past {topic} today.",
      ],
      long: [
        "It’s always the quiet, unposed moments around {topic} that end up meaning the most years later.",
        "I hope {target} always knows how much easier and brighter life feels with you in it.",
        "Nothing extravagant, just good snacks, great company, and the kind of {topic} day you wish lasted longer.",
      ],
      intents: {
        birthday: [
          "Happy birthday, {target}!",
          "Cake day for {target}.",
          "Still the coolest person I know.",
          "Happy birthday to {target} — thanks for always keeping life fun.",
          "Wishing {target} a really sweet birthday and zero stress today.",
          "So glad we get to celebrate {target} today.",
        ],
        anniversary: [
          "Happy anniversary!",
          "Still my favorite teammate.",
          "Another good year together.",
          "Funny how ordinary days with you still feel like my favorite part of the week.",
          "Happy anniversary — thanks for all the laughs and patience.",
        ],
        friendship: [
          "Always got each other.",
          "My favorite human.",
          "Still laughing with {target}.",
          "You don’t need a huge crowd when you have {target}.",
          "Thanks for always picking up the phone, {target}.",
        ],
        travel: [
          "Window seat views.",
          "Out of town.",
          "No alarms today.",
          "Good playlist, open road, zero rush to get back.",
          "Left my phone in my bag for most of this trip and it felt great.",
        ],
        romance: [
          "Still you.",
          "My safe place.",
          "Crazy about you.",
          "Still the first person I want to tell every silly story to.",
          "Coffee, laughs, and doing ordinary life with {target}.",
        ],
      },
    },

    "2000s / Y2K": {
      ultraShort: [
        "Actually iconic.",
        "Obsessed.",
        "Main event.",
        "10 out of 10.",
        "So cute.",
        "Total mood.",
      ],
      short: [
        "Brb, saving this forever.",
        "Too cute not to post.",
        "Best day, hands down.",
        "Still not over this.",
        "Forever my #1.",
        "Zero regrets about this.",
        "Can we replay today?",
        "Living for this vibe.",
      ],
      medium: [
        "Okay wait, why did {topic} actually turn out so iconic?",
        "Not me checking my camera roll every five minutes after {topic}.",
        "Literally cannot stop smiling about {topic} right now.",
        "If {target} isn’t hyped about {topic}, I don’t know what to tell you.",
        "Officially putting {topic} in the hall of fame.",
        "Sorry in advance, I’m going to talk about {topic} all week.",
        "Everything about {topic} just hit different today.",
        "Cute outfits, good vibes, and {topic} stealing the whole show.",
      ],
      long: [
        "Honestly I had zero expectations going into {topic}, and now it’s easily my favorite memory of the month.",
        "Thankful for {target} always bringing major sparkle and turning normal days into something unforgettable.",
        "Taking way too many photos of {topic} because there’s no way I’m letting this moment fade.",
      ],
      intents: {
        birthday: [
          "HBD {target}!!",
          "Birthday queen vibes.",
          "Icon since day one.",
          "OMG happy birthday {target}, go have the best night ever!!",
          "To {target} on your birthday — stay fabulous and never change.",
          "Sending {target} the biggest birthday hug today!",
        ],
        anniversary: [
          "Couple goals, honestly.",
          "Happy anniversary!!",
          "Still obsessed with you.",
          "Another year together and somehow you two keep getting cuter.",
          "Forever my #1 on speed dial. Happy anniversary!",
        ],
        friendship: [
          "Besties forever.",
          "Top 1, always.",
          "My favorite chaotic duo.",
          "Nobody gets my sense of humor like {target} does.",
          "Life is genuinely way more fun with {target} around.",
        ],
        travel: [
          "Out of office!",
          "Catching flights.",
          "Vacation mode: ON.",
          "Digital cam in hand and zero plans to check emails.",
          "Sun-kissed and refusing to come home yet.",
        ],
        romance: [
          "Totally smitten.",
          "My favorite notification.",
          "Heart eyes, always.",
          "Still get butterflies when {target} walks in, not even kidding.",
          "Forever obsessed with {target}, sorry not sorry.",
        ],
      },
    },

    "Gen Z": {
      ultraShort: [
        "Just vibes.",
        "Life lately.",
        "Core memory.",
        "Zero skips.",
        "Honestly? 10/10.",
        "Unmatched.",
      ],
      short: [
        "No thoughts, just vibes.",
        "Too good to explain.",
        "My kind of chaos.",
        "Couldn’t ask for more.",
        "Not me smiling again.",
        "Living rent-free, honestly.",
        "Caught a good one.",
        "Soft launch of happiness.",
      ],
      medium: [
        "Not me falling in love with {topic} all over again.",
        "Some days just feel different, and {topic} was one of them.",
        "Respectfully, nothing on my feed is topping {topic} today.",
        "Low-key the calmest, happiest moment I’ve had in a minute.",
        "Plot twist: {topic} actually fixed half my mood.",
        "Me and {target} really turned {topic} into a whole event.",
        "Posting this late because I was too busy enjoying {topic}.",
        "High-key grateful for {target} right now, ngl.",
      ],
      long: [
        "Didn’t think {topic} would mean this much to me, yet here I am still smiling at the camera roll three days later.",
        "Proof that you don’t need a massive plan for a good day — just {topic}, decent weather, and {target} around.",
        "Honestly just appreciating where I am right now without trying to rush into whatever comes next.",
      ],
      intents: {
        birthday: [
          "Happy birthday {target}!",
          "National {target} day.",
          "Cake day energy.",
          "Honestly {target} deserves a whole week off for their birthday.",
          "Happy birthday to {target}, the reason half my camera roll exists.",
          "Hope your birthday feels cozy, loud, and zero stress, {target}.",
        ],
        anniversary: [
          "Still my favorite.",
          "Happy anniversary!",
          "Zero notes.",
          "Still rooting for us like it’s my comfort show.",
          "Another year of matching energy and choosing each other.",
        ],
        friendship: [
          "My favorite human.",
          "Same brain cell.",
          "Real one.",
          "Me and {target} turning a 10-minute errand into three hours.",
          "Life with {target} is basically therapy over iced coffee.",
        ],
        travel: [
          "Out of town.",
          "Offline for a bit.",
          "Views did the work.",
          "Camera roll: 90% skies, 10% iced coffee.",
          "Left my routine on read and booked the trip.",
        ],
        romance: [
          "Soft spot.",
          "Very much in love.",
          "My Roman Empire.",
          "Quietly obsessed with how peaceful life feels with {target}.",
          "Still smiling at my phone because of {target}.",
        ],
      },
    },

    "Gen Alpha": {
      ultraShort: [
        "Certified W.",
        "Peak vibes.",
        "Zero L’s.",
        "So real.",
        "Locked in.",
        "Unreal.",
      ],
      short: [
        "Bro this goes hard.",
        "Main quest complete.",
        "1000 aura right here.",
        "Actually legendary, ngl.",
        "Why is this so good.",
        "No skips detected.",
        "W moment, honestly.",
        "Instant mood boost.",
      ],
      medium: [
        "Bro we really turned {topic} into a certified W.",
        "Not gonna lie, {topic} just hit S-tier immediately.",
        "1000 aura unlocked just by showing up for {topic} with {target}.",
        "Zero L’s anywhere near {topic} today, actually unreal.",
        "Side quest turned into my favorite memory: {topic}.",
        "Why did {topic} end up being way funnier than expected?",
        "Energy check on {topic}: 10/10, no complaints.",
        "Shoutout to {target} for carrying the vibes during {topic}.",
      ],
      long: [
        "Thought {topic} would just be a normal afternoon and instead it turned into an instant core memory with {target}.",
        "Honestly if every week had moments like {topic}, nobody would ever complain about Mondays again.",
        "Big W having {target} in my corner for {topic} — always locked in and always fun.",
      ],
      intents: {
        birthday: [
          "Happy birthday {target}!",
          "Birthday level up!",
          "Certified W human.",
          "Birthday quest unlocked for {target}, have an epic day!",
          "Big birthday hype for {target} — 1000 aura all year!",
          "HBD {target}, honestly undefeated energy.",
        ],
        anniversary: [
          "Dream team.",
          "W couple.",
          "Still undefeated.",
          "Another year of unstoppable co-op energy, happy anniversary!",
          "Peak duo right here — happy anniversary!",
        ],
        friendship: [
          "Day-one squad.",
          "Best teammate.",
          "Unbeatable duo.",
          "Hanging with {target} turns any normal day into peak comedy.",
          "Big W having {target} as my best friend.",
        ],
        travel: [
          "New map unlocked.",
          "Adventure mode.",
          "Out exploring.",
          "Trading screens for real-life views today.",
          "Touchdown somewhere awesome, zero alarms set.",
        ],
        romance: [
          "Favorite person.",
          "Huge W.",
          "100% you.",
          "Every day with {target} feels like an automatic W.",
          "Honestly my favorite human to do life with.",
        ],
      },
    },

    "No Preference": {
      ultraShort: [
        "Pure magic.",
        "Forever us.",
        "Main character.",
        "Simple joys.",
        "Grateful.",
        "Just right.",
      ],
      short: [
        "Couldn’t ask for more.",
        "Life lately, honestly.",
        "This is where I belong.",
        "Good days look like this.",
        "Worth remembering.",
        "Little things mean everything.",
        "Nothing else needed.",
        "Happy heart today.",
      ],
      medium: [
        "Some days just feel lighter, and {topic} was one of them.",
        "Really grateful I didn’t rush past {topic} today.",
        "There’s something special about {topic} with {target}.",
        "Quietly holding onto how good {topic} felt.",
        "Always better when {target} is part of the day.",
        "No big speech needed — {topic} simply made me smile.",
        "Still thinking about how much fun {topic} was.",
        "Sharing a favorite moment from {topic} today.",
      ],
      long: [
        "Looking back at {topic}, it’s always the little laughs and unhurried conversations with {target} that stay with you.",
        "Wishing {target} every happiness today — thank you for bringing so much warmth into ordinary moments.",
        "Sometimes a simple moment like {topic} turns out to be the exact memory you needed.",
      ],
      intents: {
        birthday: [
          "Happy birthday, {target}!",
          "Cheers to you!",
          "Best wishes today.",
          "Wishing {target} a wonderful birthday and a bright year ahead.",
          "Happy birthday to {target} — hope today brings lots of smiles.",
          "So glad to celebrate {target} today!",
        ],
        anniversary: [
          "Happy anniversary!",
          "Forever grateful.",
          "Here’s to us.",
          "Happy anniversary — wishing you both many more joyful years together.",
          "Celebrating another year of love, patience, and shared laughs.",
        ],
        friendship: [
          "Grateful for you.",
          "Best company.",
          "Friends forever.",
          "Thank you for always showing up, {target}.",
          "Life is simply easier with {target} around.",
        ],
        travel: [
          "Collecting views.",
          "Out exploring.",
          "Calm mornings.",
          "Stepping away from the routine for a few days.",
          "Good company and open skies along the way.",
        ],
        romance: [
          "Always you.",
          "My favorite.",
          "Love this.",
          "Thank you for filling ordinary days with so much warmth, {target}.",
          "Every moment feels a little sweeter with {target}.",
        ],
      },
    },
  };

  // Extra tone-specific natural lines that inject real voice variety
  const TONE_FLAVORS = {
    Funny: [
      "Acting totally normal about {topic}, obviously.",
      "Zero thoughts, just vibes and snacks.",
      "Not sure what we were doing during {topic}, still worked.",
      "Spoiler: nobody stayed serious for five seconds.",
    ],
    Sarcastic: [
      "Shocked we pulled {topic} off looking this calm.",
      "Totally didn’t overthink {topic} at all.",
      "Smiling politely through the chaos.",
      "10/10 effort pretending this was effortless.",
    ],
    Savage: [
      "Unbothered.",
      "Say less.",
      "Energy speaks for itself.",
      "Not competing, just showing up.",
    ],
    Cute: [
      "My favorite little moment.",
      "Heart = full.",
      "Too sweet not to share.",
      "Smiling way too hard at this.",
    ],
    Aesthetic: [
      "Soft light, calm mind.",
      "Quiet hours.",
      "Golden light, slow pace.",
      "Less noise, more moments like this.",
    ],
    Emotional: [
      "Didn’t realize how much I needed {topic} until today.",
      "Forever grateful for {target}.",
      "Some moments stay with you quietly.",
      "Holding onto this feeling for a while.",
    ],
    Romantic: [
      "Still my favorite person.",
      "Always you, {target}.",
      "You make everything softer.",
      "Could spend every day like this with {target}.",
    ],
    Classy: [
      "Understated and sincere.",
      "Cheers to {topic}.",
      "Timeless company.",
      "Warm wishes always.",
    ],
    Professional: [
      "Proud to share this milestone.",
      "Grateful for everyone who supported {topic}.",
      "Excited for what comes next.",
      "Thankful for the teamwork behind {topic}.",
    ],
    Simple: [
      "Simple and good.",
      "Just happy.",
      "Good day.",
      "{topic}.",
    ],
  };

  const EXTRA_INTENT_HUMAN = {
    sibling: [
      "Built-in best friend.",
      "Same roots, endless jokes.",
      "Nobody annoys me faster than {target}, still my favorite.",
      "Forever on {target}’s team, even when we argue.",
    ],
    graduation: [
      "Did it!",
      "Degree secured.",
      "Finally done!",
      "So proud of {target} for crossing the finish line!",
    ],
    newjob: [
      "Day one!",
      "New chapter.",
      "Big news!",
      "Congrats on the new role, {target} — you earned it.",
    ],
    congrats: [
      "Well deserved!",
      "Big win!",
      "So proud of {target}!",
      "Huge congrats to {target}, couldn’t be happier for you.",
    ],
    festival: [
      "Warm lights, happy hearts.",
      "Best time of year.",
      "Wishing everyone peace, warmth, and great food today.",
      "Happy celebrations to you and yours!",
    ],
    thankyou: [
      "Thank you so much, {target}.",
      "Truly grateful.",
      "Means more than you know, {target}.",
      "Really appreciate you showing up like that, {target}.",
    ],
    goodluck: [
      "You’ve got this!",
      "Rooting for you, {target}.",
      "Good luck today!",
      "Deep breath — you’re way more ready than you think, {target}.",
    ],
    selfie: [
      "Good lighting.",
      "Just me.",
      "Felt cute.",
      "Quick check-in while the sun was cooperating.",
    ],
    food: [
      "Camera ate first.",
      "Worth the trip.",
      "Coffee fixed it.",
      "Came for one bite, stayed for the whole table.",
    ],
    family: [
      "Home.",
      "My people.",
      "Loud table, full hearts.",
      "Nothing beats Sunday time with {target}.",
    ],
    throwback: [
      "Take me back.",
      "Old favorite.",
      "Found this gem.",
      "Still love looking back at this day.",
    ],
  };

  function adjustForToneAndPlatform(text, tone, platform) {
    let out = text.trim();
    if (tone === "Professional") {
      out = out
        .replace(/\b(bro|ngl|brb|omg|chaotic|chaos)\b/gi, "")
        .replace(/\s{2,}/g, " ")
        .replace(/^[,.\s]+/, "")
        .trim();
      if (!out) out = "Grateful for this milestone.";
    }
    if (platform === "TikTok" && out.endsWith(".") && out.length < 36 && Math.random() < 0.25) {
      // Keep natural punch
      out = out.slice(0, -1);
    }
    return out;
  }

  /**
   * Build 20+ genuinely distinct, natural human captions with varied lengths.
   */
  function generate(options = {}) {
    const topic = cleanTopicLabel(options.topic, options.contentType);
    const contentType = options.contentType || "Instagram photo captions";
    const generation = options.generation || "No Preference";
    const tone = options.tone || "Cute";
    const platform = options.platform || "Instagram";
    const length = options.length || "Medium";
    const emojiPreference = options.emojiPreference || "Auto Suggest";
    const relationship = options.relationship || "General";
    const count = options.count || 20;
    const offset = options.offset || 0;
    const excludeSet = options.excludeTexts instanceof Set ? options.excludeTexts : new Set();

    const intent = detectIntent(topic, contentType);
    const recipient = getRecipientMeta(relationship);
    const voice = NATURAL_VOICES[generation] || NATURAL_VOICES["No Preference"];

    const targetLabel =
      relationship !== "General"
        ? recipient.noun
        : /for|to/i.test(topic) && topic.split(" ").length > 3
        ? "someone special"
        : "you";

    // Assemble a rich mixed pool weighted naturally by selected Length preference
    const intentLines = voice.intents[intent] || [];
    const extraIntent = EXTRA_INTENT_HUMAN[intent] || [];
    const toneLines = TONE_FLAVORS[tone] || [];

    const genToneOffset = Math.max(0, Data.GENERATIONS.findIndex((g) => g.id === generation));
    const rotatedToneLines = toneLines.length
      ? [...toneLines.slice(genToneOffset % toneLines.length), ...toneLines.slice(0, genToneOffset % toneLines.length)]
      : [];

    let rawOrderedPool = [];
    if (length === "Short") {
      rawOrderedPool = [
        ...voice.ultraShort,
        ...voice.short,
        ...intentLines.filter((s) => s.split(" ").length <= 7),
        ...extraIntent.filter((s) => s.split(" ").length <= 7),
        ...rotatedToneLines.filter((s) => s.split(" ").length <= 7),
        ...voice.medium.slice(0, 4),
      ];
    } else if (length === "Long") {
      rawOrderedPool = [
        ...voice.long,
        ...voice.medium,
        ...intentLines,
        ...extraIntent,
        ...rotatedToneLines,
        ...voice.short.slice(0, 4),
      ];
    } else {
      // Natural mix: interleave ultra-short, short, medium, intent, tone, and occasional longer note
      const maxLen = Math.max(
        voice.ultraShort.length,
        voice.short.length,
        voice.medium.length,
        intentLines.length,
        rotatedToneLines.length
      );
      for (let i = 0; i < maxLen; i++) {
        if (intentLines[i]) rawOrderedPool.push(intentLines[i]);
        if (voice.short[i]) rawOrderedPool.push(voice.short[i]);
        if (voice.medium[i]) rawOrderedPool.push(voice.medium[i]);
        if (i % 2 === 0 && voice.ultraShort[i % voice.ultraShort.length]) {
          rawOrderedPool.push(voice.ultraShort[i % voice.ultraShort.length]);
        }
        if (rotatedToneLines[i]) rawOrderedPool.push(rotatedToneLines[i]);
        if (extraIntent[i]) rawOrderedPool.push(extraIntent[i]);
        if (i < voice.long.length) rawOrderedPool.push(voice.long[i]);
      }
    }

    // Add topic-anchored natural phrases so every topic stays clearly represented
    const topicClean = topic.trim();
    const topicAnchors = [
      `${topicClean}, honestly.`,
      `Still thinking about ${topicClean}.`,
      `Nothing beats ${topicClean}.`,
      `${topicClean} hit different today.`,
      `All about ${topicClean} today.`,
      `Could get used to ${topicClean}.`,
    ];
    rawOrderedPool.push(...topicAnchors);

    // Deduplicate templates
    const templates = [...new Set(rawOrderedPool)];
    const hashtags = generateHashtags(topic, contentType, intent, generation, platform, tone);

    const results = [];
    const seenCoreTexts = new Set(excludeSet);

    const maxAttempts = templates.length * 3 + count;
    for (let i = 0; i < maxAttempts && results.length < count; i++) {
      const idx = i + offset;
      const tpl = templates[idx % templates.length];

      let body = tpl
        .replace(/\{target\}/g, targetLabel)
        .replace(/\{topic\}/g, topicClean);

      body = adjustForToneAndPlatform(body, tone, platform);

      // If second cycle (Generate More / Shuffle), vary slightly without sounding robotic
      const cycle = Math.floor(idx / Math.max(templates.length, 1));
      if (cycle > 0 && seenCoreTexts.has(body)) {
        if (relationship !== "General" && !body.toLowerCase().includes(recipient.address.toLowerCase())) {
          body = `${body.replace(/[.!]$/, "")}, ${recipient.address}.`;
        } else if (!body.toLowerCase().includes(topicClean.toLowerCase())) {
          body = `${topicClean} — ${body.charAt(0).toLowerCase()}${body.slice(1)}`;
        }
      }

      if (!body || seenCoreTexts.has(body)) continue;
      seenCoreTexts.add(body);

      const emojiData = suggestEmojis(topic, contentType, tone, generation, emojiPreference, idx);
      const textWithEmoji = emojiData.inline ? `${body} ${emojiData.inline}` : body;

      results.push({
        id: `cc-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        text: textWithEmoji,
        coreText: body,
        generation,
        tone,
        platform,
        length,
        contentType,
        relationship,
        topic,
        suggestedEmojis: emojiData.palette,
        hashtags,
      });
    }

    return results;
  }

  function generateAllGenerations(options = {}) {
    const perGen = options.perGenerationCount || 4;
    return Data.FIVE_GENERATIONS.map((genName, index) => {
      const items = generate({
        ...options,
        generation: genName,
        count: perGen,
        offset: (options.offset || 0) + index * 2,
      });
      return {
        generation: genName,
        items,
      };
    });
  }

  function generateMoreForGeneration(generationName, options = {}) {
    return generate({
      ...options,
      generation: generationName,
      count: options.count || 2,
      offset: options.offset || 4,
    });
  }

  function getEmojiStudioItems({
    topic = "",
    contentType = "",
    tone = "Cute",
    generation = "No Preference",
    shuffleSeed = 0,
    previousSet = [],
  } = {}) {
    let basePool = [];

    if (generation === "All Generations") {
      const merged = [];
      Data.FIVE_GENERATIONS.forEach((genName) => {
        merged.push(...buildGenerationEmojiPool(topic, contentType, tone, genName).slice(0, 5));
      });
      basePool = [...new Set(merged)];
    } else {
      basePool = buildGenerationEmojiPool(topic, contentType, tone, generation);
    }

    const desiredCount = Math.min(12, basePool.length);
    const prevKey = Array.isArray(previousSet) ? previousSet.join("") : "";

    function buildCandidate(seed) {
      const list = [...basePool];
      if (seed > 0) {
        let s = seed * 9301 + 49297;
        for (let i = list.length - 1; i > 0; i--) {
          s = (s * 9301 + 49297) % 233280;
          const j = s % (i + 1);
          [list[i], list[j]] = [list[j], list[i]];
        }
      }
      return list.slice(0, desiredCount);
    }

    let attemptSeed = shuffleSeed;
    let candidate = buildCandidate(attemptSeed);
    if (shuffleSeed > 0 && prevKey) {
      for (let tries = 0; tries < 6 && candidate.join("") === prevKey; tries++) {
        attemptSeed += 1;
        candidate = buildCandidate(attemptSeed);
      }
    }

    return candidate;
  }

  return {
    detectIntent,
    suggestEmojis,
    generateHashtags,
    generate,
    generateAllGenerations,
    generateMoreForGeneration,
    getEmojiStudioItems,
  };
})();
