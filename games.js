export const games = [
    {
        id: "mobile-legends",
        name: "Mobile Legends",
        category: "mobile",
        type: "DIAMOND TOP UP",
        description: "Battle your way to victory.",
        image: "assets/images/mobile-legends.png",
        initial: "ML",
        tag: "POPULAR"
    },
    {
        id: "free-fire",
        name: "Free Fire",
        category: "mobile",
        type: "DIAMOND TOP UP",
        description: "Drop in. Fight. Survive.",
        image: "assets/images/free-fire.png",
        initial: "FF",
        tag: "POPULAR"
    },
    {
        id: "pubg-mobile",
        name: "PUBG Mobile",
        category: "mobile",
        type: "UC TOP UP",
        description: "Survive and dominate.",
        image: "assets/images/pubg-mobile.jpg",
        initial: "PUBG",
        tag: "TRENDING"
    },
    {
        id: "genshin-impact",
        name: "Genshin Impact",
        category: "mobile",
        type: "GENESIS CRYSTAL",
        description: "Explore a world of adventure.",
        image: "assets/images/genshin-impact.jpg",
        initial: "GI",
        tag: "ADVENTURE"
    },
    {
        id: "valorant",
        name: "Valorant",
        category: "pc",
        type: "VALORANT POINTS",
        description: "Precision is everything.",
        image: "assets/images/valorant.png",
        initial: "V",
        tag: "PC GAMING"
    },
    {
        id: "roblox",
        name: "Roblox",
        category: "mobile",
        type: "ROBUX TOP UP",
        description: "Create your own universe.",
        image: "assets/images/roblox.png",
        initial: "R",
        tag: "POPULAR"
    }
];

export const packages = {
    "mobile-legends": [
        ["86 Diamonds", 20000],
        ["172 Diamonds", 39000],
        ["257 Diamonds", 58000],
        ["344 Diamonds", 77000],
        ["706 Diamonds", 155000],
        ["1412 Diamonds", 305000]
    ],

    "free-fire": [
        ["70 Diamonds", 10000],
        ["140 Diamonds", 20000],
        ["355 Diamonds", 50000],
        ["720 Diamonds", 99000],
        ["1450 Diamonds", 199000]
    ],

    "pubg-mobile": [
        ["60 UC", 15000],
        ["325 UC", 75000],
        ["660 UC", 149000],
        ["1800 UC", 379000]
    ],

    "genshin-impact": [
        ["60 Crystal", 16000],
        ["300 + 30 Crystal", 79000],
        ["980 + 110 Crystal", 249000]
    ],

    "valorant": [
        ["125 VP", 15000],
        ["420 VP", 50000],
        ["700 VP", 80000],
        ["1375 VP", 150000]
    ],

    "roblox": [
        ["80 Robux", 16000],
        ["160 Robux", 32000],
        ["400 Robux", 79000],
        ["800 Robux", 149000]
    ]
};
