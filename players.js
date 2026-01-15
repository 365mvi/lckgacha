const teamLogos = {
    "BBQ": "images/logos/bbq.webp",
    "BFX": "images/logos/bfx.svg",
    "BRO": "images/logos/bro.svg",
    "CJE": "images/logos/cje.svg",
    "DK": "images/logos/dk.svg",
    "DNS": "images/logos/dns.svg",
    "DRX": "images/logos/drx.svg",
    "EEW": "images/logos/eew.webp",
    "GEN": "images/logos/gen.webp",
    "GRF": "images/logos/grf.webp",
    "HLE": "images/logos/hle.svg",
    "JAG": "images/logos/jag.svg",
    "KT": "images/logos/kt.svg",
    "MVP": "images/logos/mvp.webp",
    "NS": "images/logos/ns.svg",
    "SBK": "images/logos/sbk.webp",
    "SP": "images/logos/sp.webp",
    "T1": "images/logos/t1.svg"
};

const playersByGrade = {
    "legend": {
        "top": [
            { "name": "Shy", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "MaRin", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Smeb", "year": "LCK", "team": "LCK", "img": "images/players/" }
        ],
        "jgl": [
            { "name": "CloudTemplar", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Bengi", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Peanut", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Ambition", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Score", "year": "LCK", "team": "LCK", "img": "images/players/" }
        ],
        "mid": [
            { "name": "Kuro", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "PawN", "year": "LCK", "team": "LCK", "img": "images/players/" }
        ],
        "adc": [
            { "name": "Bang", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "PraY", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Deft", "year": "LCK", "team": "LCK", "img": "images/players/" }
        ],
        "sup": [
            { "name": "MadLife", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Wolf", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "Mata", "year": "LCK", "team": "LCK", "img": "images/players/" },
            { "name": "TusiN", "year": "LCK", "team": "LCK", "img": "images/players/" }
        ]
    },
    "special": {
        "top": [
            { "name": "Impact", "year": "13", "team": "T1", "img": "images/players/" },
            { "name": "Looper", "year": "14", "team": "GEN", "img": "images/players/" },
            { "name": "MaRin", "year": "15", "team": "T1", "img": "images/players/" },
            { "name": "Duke", "year": "16", "team": "T1", "img": "images/players/" },
            { "name": "CuVee", "year": "17", "team": "GEN", "img": "images/players/" },
            { "name": "Huni", "year": "17", "team": "T1", "img": "images/players/" },
            { "name": "TheShy", "year": "18", "team": "LOL", "img": "images/players/" },
            { "name": "Duke", "year": "18", "team": "LOL", "img": "images/players/" },
            { "name": "GimGoon", "year": "19", "team": "LOL", "img": "images/players/" },
            { "name": "Nuguri", "year": "20", "team": "DK", "img": "images/players/" },
            { "name": "Kingen", "year": "22", "team": "DRX", "img": "images/players/" },
            { "name": "Zeus", "year": "23", "team": "T1", "img": "images/players/" },
            { "name": "Zeus", "year": "24", "team": "T1", "img": "images/players/" },
            { "name": "Kiin", "year": "24", "team": "GEN", "img": "images/players/" },
            { "name": "Doran", "year": "25", "team": "T1", "img": "images/players/" },
            { "name": "Kiin", "year": "25", "team": "GEN", "img": "images/players/" }
        ],
        "jgl": [
            { "name": "Bengi", "year": "13", "team": "T1", "img": "images/players/" },
            { "name": "Dandy", "year": "14", "team": "GEN", "img": "images/players/" },
            { "name": "Bengi", "year": "15", "team": "T1", "img": "images/players/" },
            { "name": "Bengi", "year": "16", "team": "T1", "img": "images/players/" },
            { "name": "Blank", "year": "16", "team": "T1", "img": "images/players/" },
            { "name": "Ambition", "year": "17", "team": "GEN", "img": "images/players/" },
            { "name": "Haru", "year": "17", "team": "GEN", "img": "images/players/" },
            { "name": "Peanut", "year": "17", "team": "T1", "img": "images/players/" },
            { "name": "Blank", "year": "17", "team": "T1", "img": "images/players/" },
            { "name": "Canyon", "year": "20", "team": "DK", "img": "images/players/" },
            { "name": "Pyosik", "year": "22", "team": "DRX", "img": "images/players/" },
            { "name": "Juhan", "year": "22", "team": "DRX", "img": "images/players/" },
            { "name": "Oner", "year": "23", "team": "T1", "img": "images/players/" },
            { "name": "Kanavi", "year": "23", "team": "LOL", "img": "images/players/" },
            { "name": "Oner", "year": "24", "team": "T1", "img": "images/players/" },
            { "name": "Canyon", "year": "24", "team": "GEN", "img": "images/players/" },
            { "name": "Oner", "year": "25", "team": "T1", "img": "images/players/" },
            { "name": "Canyon", "year": "25", "team": "GEN", "img": "images/players/" }
        ],
        "mid": [
            { "name": "Faker", "year": "13", "team": "T1", "img": "images/players/" },
            { "name": "PawN", "year": "14", "team": "GEN", "img": "images/players/" },
            { "name": "Faker", "year": "15", "team": "T1", "img": "images/players/" },
            { "name": "Easyhoon", "year": "15", "team": "T1", "img": "images/players/" },
            { "name": "Pawn", "year": "15", "team": "LOL", "img": "images/players/" },
            { "name": "Faker", "year": "16", "team": "T1", "img": "images/players/" },
            { "name": "Crown", "year": "17", "team": "GEN", "img": "images/players/" },
            { "name": "Faker", "year": "17", "team": "T1", "img": "images/players/" },
            { "name": "Rooike", "year": "18", "team": "LOL", "img": "images/players/" },
            { "name": "DoinB", "year": "19", "team": "LOL", "img": "images/players/" },
            { "name": "ShowMaker", "year": "20", "team": "DK", "img": "images/players/" },
            { "name": "Scout", "year": "21", "team": "LOL", "img": "images/players/" },
            { "name": "Zeka", "year": "22", "team": "DRX", "img": "images/players/" },
            { "name": "Faker", "year": "23", "team": "T1", "img": "images/players/" },
            { "name": "Faker", "year": "24", "team": "T1", "img": "images/players/" },
            { "name": "Chovy", "year": "24", "team": "GEN", "img": "images/players/" },
            { "name": "Faker", "year": "25", "team": "T1", "img": "images/players/" },
            { "name": "Chovy", "year": "25", "team": "GEN", "img": "images/players/" }
        ],
        "adc": [
            { "name": "Piglet", "year": "13", "team": "T1", "img": "images/players/" },
            { "name": "Imp", "year": "14", "team": "GEN", "img": "images/players/" },
            { "name": "Bang", "year": "15", "team": "T1", "img": "images/players/" },
            { "name": "Deft", "year": "15", "team": "LOL", "img": "images/players/" },
            { "name": "Bang", "year": "16", "team": "T1", "img": "images/players/" },
            { "name": "Ruler", "year": "17", "team": "GEN", "img": "images/players/" },
            { "name": "Bang", "year": "17", "team": "T1", "img": "images/players/" },
            { "name": "Ghost", "year": "20", "team": "DK", "img": "images/players/" },
            { "name": "Viper", "year": "21", "team": "LOL", "img": "images/players/" },
            { "name": "Deft", "year": "22", "team": "DRX", "img": "images/players/" },
            { "name": "Gumayusi", "year": "23", "team": "T1", "img": "images/players/" },
            { "name": "Ruler", "year": "23", "team": "LOL", "img": "images/players/" },
            { "name": "Gumayusi", "year": "24", "team": "T1", "img": "images/players/" },
            { "name": "Peyz", "year": "24", "team": "GEN", "img": "images/players/" },
            { "name": "Gumayusi", "year": "25", "team": "T1", "img": "images/players/" },
            { "name": "Ruler", "year": "25", "team": "GEN", "img": "images/players/" }
        ],
        "sup": [
            { "name": "PoohManDu", "year": "13", "team": "T1", "img": "images/players/" },
            { "name": "Mata", "year": "14", "team": "GEN", "img": "images/players/" },
            { "name": "Wolf", "year": "15", "team": "T1", "img": "images/players/" },
            { "name": "Wolf", "year": "16", "team": "T1", "img": "images/players/" },
            { "name": "CoreJJ", "year": "17", "team": "GEN", "img": "images/players/" },
            { "name": "Wolf", "year": "17", "team": "T1", "img": "images/players/" },
            { "name": "BeryL", "year": "20", "team": "DK", "img": "images/players/" },
            { "name": "BeryL", "year": "22", "team": "DRX", "img": "images/players/" },
            { "name": "Keria", "year": "23", "team": "T1", "img": "images/players/" },
            { "name": "Keria", "year": "24", "team": "T1", "img": "images/players/" },
            { "name": "Lehands", "year": "24", "team": "GEN", "img": "images/players/" },
            { "name": "Keria", "year": "25", "team": "T1", "img": "images/players/" },
            { "name": "Duro", "year": "25", "team": "GEN", "img": "images/players/" }
        ]
    },
    "normal": {
        "top": [
            { "name": "Kiin", "year": "26", "team": "GEN", "img": "images/players/kiin.webp" },
            { "name": "Zeus", "year": "26", "team": "HLE", "img": "images/players/zeus.png" },
            { "name": "PerfecT", "year": "26", "team": "KT", "img": "images/players/perfect.webp" },
            { "name": "Doran", "year": "26", "team": "T1", "img": "images/players/" },
            { "name": "Siwoo", "year": "26", "team": "DK", "img": "images/players/" },
            { "name": "Clear", "year": "26", "team": "BFX", "img": "images/players/" },
            { "name": "Kingen", "year": "26", "team": "NS", "img": "images/players/" },
            { "name": "Casting", "year": "26", "team": "BRO", "img": "images/players/" },
            { "name": "Rich", "year": "26", "team": "DRX", "img": "images/players/" },
            { "name": "DuDu", "year": "26", "team": "DNS", "img": "images/players/" }
        ],
        "jgl": [
            { "name": "Canyon", "year": "26", "team": "GEN", "img": "images/players/canyon.webp" },
            { "name": "Kanavi", "year": "26", "team": "HLE", "img": "images/players/kanavi.png" },
            { "name": "Cuzz", "year": "26", "team": "KT", "img": "images/players/" },
            { "name": "Oner", "year": "26", "team": "T1", "img": "images/players/" },
            { "name": "Lucid", "year": "26", "team": "DK", "img": "images/players/" },
            { "name": "Raptor", "year": "26", "team": "BFX", "img": "images/players/" },
            { "name": "Sponge", "year": "26", "team": "NS", "img": "images/players/" },
            { "name": "GIDEON", "year": "26", "team": "BRO", "img": "images/players/" },
            { "name": "Vincenzo", "year": "26", "team": "DRX", "img": "images/players/" },
            { "name": "Willer", "year": "26", "team": "DRX", "img": "images/players/" },
            { "name": "Pyosik", "year": "26", "team": "DNS", "img": "images/players/" }
        ],
        "mid": [
            { "name": "Chovy", "year": "26", "team": "GEN", "img": "images/players/chovy.webp" },
            { "name": "Zeka", "year": "26", "team": "HLE", "img": "images/players/zeka.png" },
            { "name": "Bdd", "year": "26", "team": "KT", "img": "images/players/bdd.webp" },
            { "name": "Faker", "year": "26", "team": "T1", "img": "images/players/" },
            { "name": "ShowMaker", "year": "26", "team": "DK", "img": "images/players/" },
            { "name": "VicLa", "year": "26", "team": "BFX", "img": "images/players/" },
            { "name": "Daystar", "year": "26", "team": "BFX", "img": "images/players/" },
            { "name": "Scout", "year": "26", "team": "NS", "img": "images/players/" },
            { "name": "Calix", "year": "26", "team": "NS", "img": "images/players/" },
            { "name": "Fisher", "year": "26", "team": "BRO", "img": "images/players/" },
            { "name": "Roamer", "year": "26", "team": "BRO", "img": "images/players/" },
            { "name": "Ucal", "year": "26", "team": "DRX", "img": "images/players/" },
            { "name": "Clozer", "year": "26", "team": "DNS", "img": "images/players/" }
        ],
        "adc": [
            { "name": "Ruler", "year": "26", "team": "GEN", "img": "images/players/ruler.webp" },
            { "name": "Gumayusi", "year": "26", "team": "HLE", "img": "images/players/gumayusi.png" },
            { "name": "Aiming", "year": "26", "team": "KT", "img": "images/players/" },
            { "name": "Peyz", "year": "26", "team": "T1", "img": "images/players/" },
            { "name": "Smash", "year": "26", "team": "DK", "img": "images/players/" },
            { "name": "Diable", "year": "26", "team": "BFX", "img": "images/players/" },
            { "name": "Taeyoon", "year": "26", "team": "NS", "img": "images/players/" },
            { "name": "Teddy", "year": "26", "team": "BRO", "img": "images/players/" },
            { "name": "Jiwoo", "year": "26", "team": "DRX", "img": "images/players/" },
            { "name": "deokdam", "year": "26", "team": "DNS", "img": "images/players/" }
        ],
        "sup": [
            { "name": "Duro", "year": "26", "team": "GEN", "img": "images/players/duro.webp" },
            { "name": "Delight", "year": "26", "team": "HLE", "img": "images/players/delight.png" },
            { "name": "Ghost", "year": "26", "team": "KT", "img": "images/players/" },
            { "name": "Pollu", "year": "26", "team": "KT", "img": "images/players/" },
            { "name": "Keria", "year": "26", "team": "T1", "img": "images/players/" },
            { "name": "Career", "year": "26", "team": "DK", "img": "images/players/" },
            { "name": "Kellin", "year": "26", "team": "BFX", "img": "images/players/" },
            { "name": "Lehends", "year": "26", "team": "NS", "img": "images/players/" },
            { "name": "Namgung", "year": "26", "team": "BRO", "img": "images/players/" },
            { "name": "Andil", "year": "26", "team": "DRX", "img": "images/players/" },
            { "name": "Life", "year": "26", "team": "DNS", "img": "images/players/" },
            { "name": "Peter", "year": "26", "team": "DNS", "img": "images/players/" }
        ]
    }
};