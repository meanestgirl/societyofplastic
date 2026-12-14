/* ==========================================================================
   BAGIAN B: DATA KUIS, KARAKTER, GOSIP, & KAMUS FILTER
   ========================================================================== */
const DATA_KARAKTER = {
  R: {
    kode: "R",
    nama: "Regina",
    slot: "regina",
    julukan: "Queen Bee of the Center Table.",
    roast: "Congrats, you run the center table. Everyone pretends not to stare. They are staring.",
    deskripsi: "Magnetic, polished, and born knowing how to own a room. People move when you walk by. Obviously.",
    penguat: "Your crown looks best when your girls sit with you because they want to, not because they have to.",
    lagu: [
      "01. On Wednesdays We Wear Pink (Intro)",
      "02. You Can't Sit With Us",
      "03. The Limit Does Not Exist",
      "04. Get In, Loser",
      "05. Queen Bee, Party of One"
    ],
    aturan: [
      "On Wednesdays we wear pink. No exceptions.",
      "If someone shows up in the same outfit, smile first, then whisper.",
      "Never admit you care first."
    ],
    gosip: [
      "Rumor has it she once declined a party invite because the invitation wasn’t bright enough.",
      "She knows every school secret but pretends to forget your name.",
      "Her lip gloss costs more than a week of lunch money."
    ]
  },
  G: {
    kode: "G",
    nama: "Gretchen",
    slot: "gretchen",
    julukan: "Chief of Hot Gossip.",
    roast: "You know everything first, and you still ask, ‘Can I sit here?’ Babe. Your hair is big because it’s full of secrets.",
    deskripsi: "Loyal, observant, and always updated before the bell rings. You’re the glue of every conversation.",
    penguat: "You deserve to be chosen without trying to make fetch happen for everyone.",
    lagu: [
      "01. Don't Tell Anyone, Okay?",
      "02. My Hair Is Full of Secrets",
      "03. Can I Sit Here? (Please)",
      "04. I Heard It First",
      "05. Ride or Die (Until My Flip Phone Dies)"
    ],
    aturan: [
      "Every rumor must start with ‘Don’t tell anyone, okay?’",
      "Always carry a spare comb and the latest drama notes.",
      "Catch the queen’s eyebrow signals within half a second."
    ],
    gosip: [
      "Rumor has it she keeps a hidden notebook of who’s fighting with whom since freshman year.",
      "She once blurted a secret right in front of the person it was about.",
      "Her phone never stays quiet for more than three minutes."
    ]
  },
  K: {
    kode: "K",
    nama: "Karen",
    slot: "karen",
    julukan: "Sunshine in a Pink Skirt.",
    roast: "Nobody knows what’s in your head, including you. Somehow that’s your whole charm.",
    deskripsi: "Sweet, funny, never boring, and able to turn any tense moment light in a second. Is butter a carb? Iconic question.",
    penguat: "Your honest kindness makes people feel at home without pretending.",
    lagu: [
      "01. Is Butter a Carb?",
      "02. It's Not Rain, It's My Spirit",
      "03. Glitter on My Cheeks, Nothing in My Head",
      "04. Selfie Now, Think Later",
      "05. Stop Trying to Make Fetch Happen"
    ],
    aturan: [
      "When confused, smile sweetly and act like everything is hilarious.",
      "Weather forecasts are done by touching the tips of your hair.",
      "No grudges. You’ll forget by tomorrow anyway."
    ],
    gosip: [
      "Rumor has it she once searched for her phone while calling it with that same phone.",
      "She thought a pop quiz was a surprise birthday party.",
      "She has strawberry candy in every pocket."
    ]
  },
  C: {
    kode: "C",
    nama: "Cady",
    slot: "cady",
    julukan: "The New Girl Who Learned Fast.",
    roast: "You came in as the new girl and left a little bit plastic. Careful with pink.",
    deskripsi: "Curious, smart, and flexible. You can fit in at any table in school.",
    penguat: "You don’t have to change who you are to be accepted at any table.",
    lagu: [
      "01. First Day, Lunch in the Bathroom",
      "02. Math Club Blues",
      "03. Dumbing It Down",
      "04. Pink Takes Over My Closet",
      "05. Back to Being Me"
    ],
    aturan: [
      "Study how a new table talks before you comment.",
      "Never pretend you can’t do math just to get attention.",
      "Remember who sat with you on day one."
    ],
    gosip: [
      "Rumor has it she knows calculus but pretends to be confused by fractions.",
      "She once got lost in the teachers’ lounge looking for the bathroom.",
      "Her closet went from plain tees to head-to-toe pink in two weeks."
    ]
  },
};

const DATA_KUIS_1 = [
  {
    id: "q1",
    pengirim: "Regina_xoxo",
    avatarSlot: "regina",
    buzz: false,
    teks: "Hot gossip about a girl in your class just dropped. Are you pretending you didn’t hear, or did you already forward it to 12 people?",
    opsi: [
      { teks: "Spread it with extra sparkle, obviously.", skor: { R: 3, K: 1 } },
      { teks: "Call my bestie: “Don’t tell anyone, okay?”", skor: { G: 3, K: 1 } },
      { teks: "Listen, but low-key wonder if it’s even true.", skor: { C: 4 } },
      { teks: "Make a joke about it, but don’t pass it on.", skor: { K: 2, G: 2 } }
    ]
  },
  {
    id: "q2",
    pengirim: "Gretchen<3",
    avatarSlot: "gretchen",
    buzz: true,
    teks: "Surprise party Friday night and you have NOTHING ready. Emergency plan?",
    opsi: [
      { teks: "Arrive last so every head turns.", skor: { R: 3 } },
      { teks: "Ask who’s going and what everyone’s wearing first.", skor: { G: 2, C: 1, K: 1 } },
      { teks: "Go with zero plan. It’ll be fun!", skor: { K: 4 } },
      { teks: "Skip it. Throw my own party or study.", skor: { R: 2, C: 2 } },
      { teks: "Cancel everything and watch Clueless in bed.", skor: { C: 2, K: 1 } }
    ]
  },
  {
    id: "q3",
    pengirim: "Karen_NotDumb",
    avatarSlot: "karen",
    buzz: false,
    teks: "Someone shows up in the exact same outfit as you. Reaction?",
    opsi: [
      { teks: "Sweetly inform her that I wore it first.", skor: { R: 3, G: 1 } },
      { teks: "Panic and find a reason to change.", skor: { G: 3 } },
      { teks: "Laugh loudly and ask for a photo together!", skor: { K: 4 } },
      { teks: "Coincidence. Moving on with my day.", skor: { C: 4, G: 1 } }
    ]
  },
  {
    id: "q4",
    pengirim: "Cady_Heron",
    avatarSlot: "cady",
    buzz: false,
    teks: "Group project time. Which role do you take?",
    opsi: [
      { teks: "The delegator, and I keep the best part.", skor: { R: 3 } },
      { teks: "Do everything myself so the grade is safe.", skor: { C: 4 } },
      { teks: "Design, concept, and presentation. Obviously.", skor: { R: 1, K: 2, G: 1 } },
      { teks: "Tag along asking, “What page are we on?”", skor: { K: 3, G: 1 } },
      { teks: "Hide in the bathroom until it’s over.", skor: { C: 2, G: 1 } }
    ]
  },
  {
    id: "q5",
    pengirim: "Regina_xoxo",
    avatarSlot: "regina",
    buzz: true,
    teks: "Lunch bell. Where’s your seat in the cafeteria?",
    opsi: [
      { teks: "Center table, so everyone can see me.", skor: { R: 3, G: 1 } },
      { teks: "As close to the most popular table as possible.", skor: { G: 2, R: 2 } },
      { teks: "The corner, with the weird-taste crew.", skor: { C: 2, G: 1, K: 1 } },
      { teks: "I hop between tables, no permanent seat.", skor: { C: 3, K: 1 } }
    ]
  },
  {
    id: "q6",
    pengirim: "Gretchen<3",
    avatarSlot: "gretchen",
    buzz: false,
    teks: "Your friend is sobbing in the bathroom. What do you do?",
    opsi: [
      { teks: "Hand over tissues first, listen later.", skor: { C: 4 } },
      { teks: "Big hug: “Everything will be okay.”", skor: { K: 3, C: 1 } },
      { teks: "Call in more girls so she isn’t alone.", skor: { G: 2, K: 2 } },
      { teks: "Say she’s being dramatic, but stay anyway.", skor: { R: 2, G: 2 } },
      { teks: "Skip it entirely and get froyo.", skor: { K: 2, C: 1 } }
    ]
  },
  {
    id: "q7",
    pengirim: "Karen_NotDumb",
    avatarSlot: "karen",
    buzz: false,
    teks: "It’s Wednesday morning. What do you wear to school?",
    opsi: [
      { teks: "Pink. Zero negotiations.", skor: { R: 3, K: 1 } },
      { teks: "Whatever my girls agreed on last night.", skor: { G: 3, K: 1 } },
      { teks: "Something unique I made or customized myself.", skor: { K: 2, G: 2 } },
      { teks: "A neat uniform, ready on time.", skor: { C: 4 } }
    ]
  },
  {
    id: "q8",
    pengirim: "Cady_Heron",
    avatarSlot: "cady",
    buzz: true,
    teks: "If you could have one superpower at school, what would it be?",
    opsi: [
      { teks: "Everyone obeys me, no arguments.", skor: { R: 3 } },
      { teks: "Know every secret each table is hiding.", skor: { G: 4 } },
      { teks: "Super-sense for tomorrow’s weather.", skor: { K: 4 } },
      { teks: "Understand how every clique thinks.", skor: { C: 4 } }
    ]
  }
];

const DATA_KUIS_2 = [
  {
    teks: "Someone wore the same color as you on a Wednesday. You…",
    opsi: [
      { teks: "Find a jacket and change immediately.", poin: 0 },
      { teks: "Pretend not to see her and walk fast.", poin: 1 },
      { teks: "Casually say I wore it first.", poin: 3 },
      { teks: "Smile sweetly, then drop a tiny insult.", poin: 4 }
    ]
  },
  {
    teks: "It’s your friend’s birthday and you totally forgot.",
    opsi: [
      { teks: "Send a long message and apologize.", poin: 0 },
      { teks: "Stay quiet and hope she forgot too.", poin: 1 },
      { teks: "Say confidently that the “surprise” is tomorrow.", poin: 3 },
      { teks: "Throw an even bigger party, with me as host.", poin: 4 }
    ]
  },
  {
    teks: "Two amazing parties, same night.",
    opsi: [
      { teks: "Neither. Staying in bed.", poin: 0 },
      { teks: "Whichever one my crush is at.", poin: 1 },
      { teks: "The most popular one.", poin: 3 },
      { teks: "Both, and I leave last.", poin: 4 }
    ]
  },
  {
    teks: "Someone whispers that your outfit is tacky today.",
    opsi: [
      { teks: "Cry quietly in a bathroom stall.", poin: 0 },
      { teks: "Stay quiet but hold the grudge for a week.", poin: 2 },
      { teks: "Laugh it off and clap back.", poin: 3 },
      { teks: "Turn it into next week’s trend.", poin: 4 }
    ]
  },
  {
    teks: "Who gets to sit at your table at lunch?",
    opsi: [
      { teks: "Anyone, as long as it’s fun.", poin: 1 },
      { teks: "People I currently need.", poin: 2 },
      { teks: "Just me, for peace.", poin: 3 },
      { teks: "Only girls who pass the outfit-and-aura check.", poin: 4 }
    ]
  }
];

const HASIL_KUIS_2 = [
  {
    min: 0, max: 4, level: 1, julukan: "Loyal Audience",
    teks: "You enjoy the cafeteria from a distance. Safe and loved, but not in the gossip.",
    penguat: "Your calm keeps you out of exhausting drama."
  },
  {
    min: 5, max: 8, level: 2, julukan: "Wannabe",
    teks: "You memorized every center-table rule. Sadly nobody asked you to.",
    penguat: "Reading the room will land you in the right circle, in time."
  },
  {
    min: 9, max: 12, level: 3, julukan: "Official Member",
    teks: "You have your own seat. Nobody dares say you’re just following.",
    penguat: "You know when to shine and when to keep it classy."
  },
  {
    min: 13, max: 16, level: 4, julukan: "Vice Queen",
    teks: "So close to the crown you’re still straightening the clip.",
    penguat: "Your charisma is solid. Stop comparing yourself to anyone."
  },
  {
    min: 17, max: 20, level: 5, julukan: "Queen Bee",
    teks: "Everyone pretends not to look. Congrats, you’re the center of the solar system.",
    penguat: "Use your power to lift your girls up."
  }
];

const DATA_MEJA_KUIS_3 = {
  A: {
    kode: "A", nama: "The Jocks", stikerSlot: "stikerAtlet", x: 22.2, y: 46.5,
    deskripsi: "You know every score, and exactly who hasn’t paid for the team shirts.",
    penguat: "Your team spirit and energy bring any squad to life."
  },
  O: {
    kode: "O", nama: "The Brainiacs", stikerSlot: "stikerOtak", x: 78, y: 47.6,
    deskripsi: "You calculate everything, including the statistical odds of being invited to a weekend party.",
    penguat: "Your brains and curiosity are the coolest weapons, and they never expire."
  },
  S: {
    kode: "S", nama: "The Art Freaks", stikerSlot: "stikerSeni", x: 22, y: 76.5,
    deskripsi: "Your bedroom wall is covered in sketches. Nobody gets it, and that’s exactly the point.",
    penguat: "Your imagination adds colour to a world that’s way too uniform."
  },
  P: {
    kode: "P", nama: "Cool Kids Corner", stikerSlot: "stikerPojokan", x: 77.7, y: 77.6,
    deskripsi: "You know every secret hangout spot at school, and you’d never tell. Cool Kids Corner suits you.",
    penguat: "Your unique taste and chill attitude give you a mysterious charm."
  },
  G: {
    kode: "G", nama: "The Plastics", stikerSlot: "stikerGlam", x: 50, y: 55.3,
    deskripsi: "You wake up before the sun for perfectly glossy hair.",
    penguat: "Your eye for detail and your confidence always steal the spotlight."
  },
  B: {
    kode: "B", nama: "The Floaters", stikerSlot: "stikerBerpindah", x: 49.8, y: 79.6,
    deskripsi: "You’re welcome anywhere and have no fixed table. That’s not a problem, that’s a superpower.",
    penguat: "Your ability to connect with all kinds of friends is a rare and valuable talent."
  }
};

const DATA_KUIS_3 = [
  {
    teks: "The lunch bell rings. Where do you most love to hang out?",
    opsi: [
      { teks: "The field, watching practice.", meja: "A", skor: { A: 3, B: 1 } },
      { teks: "The cool, quiet library.", meja: "O", skor: { O: 3 } },
      { teks: "The art room full of paint and posters.", meja: "S", skor: { S: 3, P: 1 } },
      { teks: "A secret spot the teachers don’t know about.", meja: "P", skor: { P: 3, S: 1 } },
      { teks: "In front of the bathroom mirror, fixing your lip gloss.", meja: "G", skor: { G: 3 } }
    ]
  },
  {
    teks: "What hobby or achievement are you proudest of?",
    opsi: [
      { teks: "Sports and winning tournaments.", skor: { A: 3 } },
      { teks: "Science Olympiad or debate.", skor: { O: 3 } },
      { teks: "Drawing, painting, or making collages.", skor: { S: 3 } },
      { teks: "Music and an indie playlist.", skor: { P: 2, S: 1, B: 1 } },
      { teks: "Fashion and putting outfits together.", skor: { G: 3 } }
    ]
  },
  {
    teks: "You’re suddenly asked to perform at the school talent show. Your move?",
    opsi: [
      { teks: "Ready, and totally confident.", skor: { A: 2, O: 1 } },
      { teks: "Panic first, then win anyway.", skor: { O: 2, B: 1 } },
      { teks: "Go flamboyant in my own style.", skor: { S: 2, P: 1 } },
      { teks: "Wear the flashiest, sparkliest costume.", skor: { G: 2, S: 1 } },
      { teks: "Ask every group what they want me to perform first.", skor: { B: 3 } }
    ]
  },
  {
    teks: "What’s the most-played CD in your Discman?",
    opsi: [
      { teks: "Upbeat top 40 pop.", skor: { G: 3, A: 1 } },
      { teks: "Classic movie soundtracks or instrumentals.", skor: { O: 2, B: 1 } },
      { teks: "A weird band few people know.", skor: { S: 2, P: 2 } },
      { teks: "The biggest hit everyone knows by heart.", skor: { B: 2, G: 1, A: 1 } },
      { teks: "Songs or lyrics you wrote yourself.", skor: { S: 3 } }
    ]
  },
  {
    teks: "A new girl joins your class today. You immediately…",
    opsi: [
      { teks: "Invite her to sit at your table.", skor: { B: 3 } },
      { teks: "Give her a school tour so she won’t get lost.", skor: { O: 2, A: 1 } },
      { teks: "Pretend to be busy but secretly watch her.", skor: { P: 2, S: 1 } },
      { teks: "Judge her outfit and shoes from head to toe.", skor: { G: 3 } },
      { teks: "Invite her to join an after-school club.", skor: { A: 3 } }
    ]
  }
];


const GOSIP_POJOK = [
  "Somebody is typing about you… and deleting it.",
  "Someone just viewed your profile. Pretend you didn’t notice.",
  "3 new rumors. Two are about you. That’s so fetch.",
  "Regina_xoxo is typing… then she stopped."
];

const GOSIP_KERTAS_TERBANG = [
  "She faked sick to skip cafeteria duty. Fetch.",
  "She wore pink on a Thursday and blamed the calendar.",
  "She practiced her smile in the mirror for 20 minutes.",
  "She says she hates gossip but sits closest to it.",
  "Her flip phone is 90% selfies that all look the same.",
  "She walked into the wrong class and stayed until the bell.",
  "Her lip gloss was gone in three days. Nerves.",
  "She says she’s good at math. She counts on her fingers.",
  "She waved back at someone who wasn’t waving at her.",
  "She hides holographic stickers in a secret notebook. Grool."
];

const KATA_TERLARANG = [
  "fuck", "shit", "bitch", "slut", "whore", "retard", "kys",
  "anjing", "anjir", "babi", "bangsat", "bajingan", "brengsek", "sialan", "kontol", "memek", "ngentot", "jancok",
  "goblok", "tolol", "bodoh", "bego", "idiot", "jelek", "gendut", "kurus kering", "pesek", "keriting",
  "cacat", "kafir", "haram", "suku", "ras", "agama", "miskin", "kampungan", "sampah", "jablay", "lonte", "pelacur",
  "bunuh", "mampus", "tai", "ugly", "fat", "stupid", "dumb", "loser", "nigger", "nigga", "faggot", "fag", "tranny", "retarded", "kill yourself", "fvck", "fck", "dick", "pussy", "cunt"
];

/* Tolak kata kasar (termasuk yang disamarkan angka/huruf berulang), link, akun, dan nomor telepon. */
function bbCekTeks(...bagian) {
  const asli = bagian.join(" ");
  if (/https?:|www\.|\.(com|net|org|id|co|me|io)\b|@\w|\b(?:ig|wa|tiktok|line|telegram|snap)\s*[:=]\s*\w|(\d[\s.\-]*){8,}/i.test(asli)) {
    return "Please don’t post links, handles, or phone numbers.";
  }
  const norm = " " + asli.toLowerCase()
    .replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s")
    .replace(/[^a-z]+/g, " ").replace(/(.)\1+/g, "$1") + " ";
  return KATA_TERLARANG.some(k => norm.includes(" " + k.replace(/(.)\1+/g, "$1") + " "))
    ? "That word isn’t allowed. Sweet compliments and teasing only." : "";
}
