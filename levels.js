// 10 Hand-Crafted Ultra-Long Level Designs (3800px - 5000px) with 10 Unique Visual Themes

const GAME_LEVELS = [
    // Level 1: Gün Batımı Sahili (Sunset Beach Vibe) - 2 Orchids
    {
        id: 1,
        title: "Bölüm 1: Gün Batımı Sahili 🌅",
        desc: "Sıcak palmiye rüzgarları eşliğinde ilk 2 orkideyi topla! (İki kere zıplamak için Boşluk tuşuna 2 kez bas!)",
        width: 3800,
        bgTheme: 'sunset_beach',
        orchidsRequired: 2,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 3650, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 900, h: 80 },
            { x: 450, y: 350, w: 180, h: 20 },
            { x: 750, y: 260, w: 180, h: 20 },
            { x: 1050, y: 460, w: 900, h: 80 },
            { x: 1300, y: 340, w: 200, h: 20 },
            { x: 1600, y: 230, w: 200, h: 20 },
            { x: 2100, y: 460, w: 900, h: 80 },
            { x: 2350, y: 330, w: 180, h: 20 },
            { x: 2700, y: 240, w: 200, h: 20 },
            { x: 3100, y: 460, w: 700, h: 80 }
        ],
        spikes: [
            { x: 900, y: 520, w: 150, h: 20 },
            { x: 1950, y: 520, w: 150, h: 20 },
            { x: 3000, y: 520, w: 100, h: 20 }
        ],
        orchids: [
            { x: 800, y: 210 },
            { x: 2750, y: 190 }
        ],
        enemies: [
            { type: 'cloud', x: 1200, y: 420, rangeX: [1100, 1450], speed: 1.6 },
            { type: 'cloud', x: 2300, y: 420, rangeX: [2150, 2500], speed: 1.8 }
        ],
        letters: [{ x: 1350, y: 290 }]
    },

    // Level 2: Büyülü Gece Ormanı (Enchanted Forest Vibe) - 2 Orchids
    {
        id: 2,
        title: "Bölüm 2: Büyülü Gece Ormanı 🌲✨",
        desc: "Ateş böceklerinin ışığında yüksek ahşap köprülerden geç!",
        width: 4000,
        bgTheme: 'enchanted_forest',
        orchidsRequired: 2,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 3850, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 700, h: 80 },
            { x: 800, y: 360, w: 200, h: 20 },
            { x: 1100, y: 260, w: 200, h: 20 },
            { x: 1400, y: 460, w: 800, h: 80 },
            { x: 1650, y: 340, w: 200, h: 20 },
            { x: 2000, y: 240, w: 200, h: 20 },
            { x: 2350, y: 460, w: 800, h: 80 },
            { x: 2600, y: 330, w: 200, h: 20 },
            { x: 2950, y: 230, w: 220, h: 20 },
            { x: 3300, y: 460, w: 700, h: 80 }
        ],
        spikes: [
            { x: 700, y: 520, w: 700, h: 20 },
            { x: 2200, y: 520, w: 150, h: 20 },
            { x: 3150, y: 520, w: 150, h: 20 }
        ],
        orchids: [
            { x: 1150, y: 210 },
            { x: 3000, y: 180 }
        ],
        enemies: [
            { type: 'slime', x: 1600, y: 430, rangeX: [1450, 1850], speed: 1.8 },
            { type: 'cloud', x: 2500, y: 420, rangeX: [2400, 2800], speed: 2 }
        ],
        letters: [{ x: 1700, y: 290 }]
    },

    // Level 3: Pamuk Şeker Bulutlar (Pink Cloud Vibe) - 3 Orchids
    {
        id: 3,
        title: "Bölüm 3: Pamuk Şeker Bulutlar ☁️💕",
        desc: "Pembe pamuk bulutların üzerinden süzülerek ilerle!",
        width: 4200,
        bgTheme: 'pink_clouds',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4050, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 800, h: 80 },
            { x: 900, y: 360, w: 200, h: 20 },
            { x: 1200, y: 260, w: 200, h: 20 },
            { x: 1500, y: 170, w: 220, h: 20 },
            { x: 1850, y: 320, w: 200, h: 20 },
            { x: 2200, y: 460, w: 800, h: 80 },
            { x: 2500, y: 340, w: 200, h: 20 },
            { x: 2850, y: 230, w: 220, h: 20 },
            { x: 3200, y: 460, w: 1000, h: 80 }
        ],
        spikes: [
            { x: 800, y: 520, w: 1400, h: 20 },
            { x: 3000, y: 520, w: 200, h: 20 }
        ],
        orchids: [
            { x: 1250, y: 210 },
            { x: 1560, y: 120 },
            { x: 2900, y: 180 }
        ],
        enemies: [
            { type: 'cloud', x: 2350, y: 420, rangeX: [2250, 2600], speed: 2 },
            { type: 'slime', x: 3400, y: 430, rangeX: [3250, 3650], speed: 2 }
        ],
        letters: [{ x: 1880, y: 275 }]
    },

    // Level 4: Gece Yarısı Yıldızları (Midnight Starry Vibe) - 3 Orchids
    {
        id: 4,
        title: "Bölüm 4: Gece Yarısı Yıldızları ⭐🌌",
        desc: "Kayan yıldızlar altında kristal platformlarda zıpla!",
        width: 4400,
        bgTheme: 'starry_midnight',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4200, y: 200 },
        platforms: [
            { x: 0, y: 460, w: 600, h: 80 },
            { x: 700, y: 370, w: 180, h: 20 },
            { x: 980, y: 280, w: 180, h: 20 },
            { x: 1260, y: 190, w: 220, h: 20 },
            { x: 1600, y: 320, w: 200, h: 20 },
            { x: 1900, y: 460, w: 700, h: 80 },
            { x: 2200, y: 340, w: 200, h: 20 },
            { x: 2550, y: 250, w: 220, h: 20 },
            { x: 2900, y: 360, w: 200, h: 20 },
            { x: 3200, y: 460, w: 600, h: 80 },
            { x: 3500, y: 340, w: 200, h: 20 },
            { x: 3800, y: 240, w: 600, h: 20 }
        ],
        spikes: [
            { x: 600, y: 520, w: 1300, h: 20 },
            { x: 2600, y: 520, w: 600, h: 20 }
        ],
        orchids: [
            { x: 1030, y: 230 },
            { x: 1310, y: 140 },
            { x: 2600, y: 200 }
        ],
        enemies: [
            { type: 'cloud', x: 2050, y: 420, rangeX: [1950, 2300], speed: 2.2 },
            { type: 'spike', x: 3350, y: 420, rangeX: [3250, 3550], speed: 0.5 }
        ],
        letters: [{ x: 1650, y: 275 }]
    },

    // Level 5: Kiraz Çiçeği Bahçesi (Sakura Garden Vibe) - 3 Orchids
    {
        id: 5,
        title: "Bölüm 5: Kiraz Çiçeği Bahçesi 🌸🏯",
        desc: "Uçuşan sakura yaprakları eşliğinde büyüleyici bahçeyi keşfet!",
        width: 4500,
        bgTheme: 'sakura_garden',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4350, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 800, h: 80 },
            { x: 950, y: 360, w: 200, h: 20 },
            { x: 1250, y: 260, w: 220, h: 20 },
            { x: 1600, y: 460, w: 800, h: 80 },
            { x: 1900, y: 330, w: 200, h: 20 },
            { x: 2250, y: 240, w: 220, h: 20 },
            { x: 2600, y: 460, w: 800, h: 80 },
            { x: 2900, y: 340, w: 200, h: 20 },
            { x: 3250, y: 240, w: 220, h: 20 },
            { x: 3600, y: 460, w: 900, h: 80 }
        ],
        spikes: [
            { x: 800, y: 520, w: 800, h: 20 },
            { x: 2400, y: 520, w: 200, h: 20 },
            { x: 3400, y: 520, w: 200, h: 20 }
        ],
        orchids: [
            { x: 1300, y: 210 },
            { x: 2300, y: 190 },
            { x: 3300, y: 190 }
        ],
        enemies: [
            { type: 'slime', x: 1750, y: 430, rangeX: [1650, 2050], speed: 2 },
            { type: 'slime', x: 2750, y: 430, rangeX: [2650, 3050], speed: 2 }
        ],
        letters: [{ x: 1950, y: 285 }]
    },

    // Level 6: Parlayan Kristal Mağara (Crystal Cave Vibe) - 3 Orchids
    {
        id: 6,
        title: "Bölüm 6: Parlayan Kristal Mağara 💎🔮",
        desc: "Siyan ve eflatun neon kristallerin ışıltısını takip et!",
        width: 4600,
        bgTheme: 'crystal_cave',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4450, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 700, h: 80 },
            { x: 800, y: 360, w: 200, h: 20 },
            { x: 1100, y: 260, w: 200, h: 20 },
            { x: 1400, y: 170, w: 220, h: 20 },
            { x: 1750, y: 320, w: 200, h: 20 },
            { x: 2100, y: 460, w: 800, h: 80 },
            { x: 2400, y: 340, w: 200, h: 20 },
            { x: 2750, y: 230, w: 220, h: 20 },
            { x: 3100, y: 460, w: 700, h: 80 },
            { x: 3450, y: 330, w: 220, h: 20 },
            { x: 3800, y: 460, w: 800, h: 80 }
        ],
        spikes: [
            { x: 700, y: 520, w: 1400, h: 20 },
            { x: 2900, y: 520, w: 200, h: 20 }
        ],
        orchids: [
            { x: 1150, y: 210 },
            { x: 1450, y: 120 },
            { x: 2800, y: 180 }
        ],
        enemies: [
            { type: 'spike', x: 2250, y: 420, rangeX: [2150, 2450], speed: 0.5 },
            { type: 'cloud', x: 3250, y: 420, rangeX: [3150, 3500], speed: 2.2 }
        ],
        letters: [{ x: 1800, y: 275 }]
    },

    // Level 7: Altın Gece Şehri (Golden City Vibe) - 3 Orchids
    {
        id: 7,
        title: "Bölüm 7: Altın Gece Şehri 🌆 lantern",
        desc: "Sıcak şehir fenerleri ve çatı bahçelerinde ilerle!",
        width: 4800,
        bgTheme: 'golden_city',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4650, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 800, h: 80 },
            { x: 900, y: 360, w: 200, h: 20 },
            { x: 1200, y: 260, w: 220, h: 20 },
            { x: 1550, y: 460, w: 800, h: 80 },
            { x: 1850, y: 340, w: 200, h: 20 },
            { x: 2200, y: 240, w: 220, h: 20 },
            { x: 2550, y: 460, w: 800, h: 80 },
            { x: 2850, y: 330, w: 200, h: 20 },
            { x: 3200, y: 230, w: 220, h: 20 },
            { x: 3550, y: 460, w: 600, h: 80 },
            { x: 3900, y: 330, w: 220, h: 20 },
            { x: 4250, y: 460, w: 550, h: 80 }
        ],
        spikes: [
            { x: 800, y: 520, w: 750, h: 20 },
            { x: 2350, y: 520, w: 200, h: 20 },
            { x: 3350, y: 520, w: 200, h: 20 }
        ],
        orchids: [
            { x: 1250, y: 210 },
            { x: 2250, y: 190 },
            { x: 3250, y: 180 }
        ],
        enemies: [
            { type: 'cloud', x: 1700, y: 420, rangeX: [1600, 1950], speed: 2.2 },
            { type: 'slime', x: 2700, y: 430, rangeX: [2600, 2950], speed: 2 }
        ],
        letters: [{ x: 1900, y: 295 }]
    },

    // Level 8: Kuzey Işıkları (Aurora Borealis Vibe) - 3 Orchids
    {
        id: 8,
        title: "Bölüm 8: Kuzey Işıkları (Aurora) 🌌❄️",
        desc: "Gökyüzünde süzülen aurora dalgaları altında son engelleri aş!",
        width: 4800,
        bgTheme: 'aurora_borealis',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4650, y: 200 },
        platforms: [
            { x: 0, y: 460, w: 700, h: 80 },
            { x: 800, y: 370, w: 200, h: 20 },
            { x: 1100, y: 270, w: 220, h: 20 },
            { x: 1450, y: 180, w: 220, h: 20 },
            { x: 1800, y: 320, w: 200, h: 20 },
            { x: 2150, y: 460, w: 800, h: 80 },
            { x: 2450, y: 340, w: 200, h: 20 },
            { x: 2800, y: 240, w: 220, h: 20 },
            { x: 3150, y: 360, w: 200, h: 20 },
            { x: 3500, y: 460, w: 600, h: 80 },
            { x: 3850, y: 330, w: 200, h: 20 },
            { x: 4200, y: 240, w: 600, h: 20 }
        ],
        spikes: [
            { x: 700, y: 520, w: 1450, h: 20 },
            { x: 2950, y: 520, w: 550, h: 20 }
        ],
        orchids: [
            { x: 1150, y: 220 },
            { x: 1500, y: 130 },
            { x: 2850, y: 190 }
        ],
        enemies: [
            { type: 'cloud', x: 2300, y: 420, rangeX: [2200, 2550], speed: 2.5 }
        ],
        letters: [{ x: 1850, y: 275 }]
    },

    // Level 9: Romantik Gün Batımı Şatosu (Sunset Castle Vibe) - 3 Orchids
    {
        id: 9,
        title: "Bölüm 9: Romantik Gün Batımı Şatosu 🏰🌅",
        desc: "Şato kulelerinin üzerinde sevgiline giden yola çık!",
        width: 5000,
        bgTheme: 'sunset_castle',
        orchidsRequired: 3,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4850, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 800, h: 80 },
            { x: 900, y: 360, w: 220, h: 20 },
            { x: 1250, y: 260, w: 220, h: 20 },
            { x: 1600, y: 170, w: 240, h: 20 },
            { x: 1950, y: 330, w: 220, h: 20 },
            { x: 2300, y: 460, w: 800, h: 80 },
            { x: 2600, y: 340, w: 220, h: 20 },
            { x: 2950, y: 240, w: 240, h: 20 },
            { x: 3300, y: 460, w: 800, h: 80 },
            { x: 3600, y: 340, w: 220, h: 20 },
            { x: 3950, y: 230, w: 240, h: 20 },
            { x: 4300, y: 460, w: 700, h: 80 }
        ],
        spikes: [
            { x: 800, y: 520, w: 1500, h: 20 },
            { x: 3100, y: 520, w: 200, h: 20 },
            { x: 4100, y: 520, w: 200, h: 20 }
        ],
        orchids: [
            { x: 1300, y: 210 },
            { x: 1690, y: 120 },
            { x: 3000, y: 190 }
        ],
        enemies: [
            { type: 'slime', x: 2450, y: 430, rangeX: [2350, 2750], speed: 2.2 },
            { type: 'cloud', x: 3450, y: 420, rangeX: [3350, 3750], speed: 2.2 }
        ],
        letters: [{ x: 2000, y: 285 }]
    },

    // Level 10: Sonsuz Aşk Bahçesi (Grand Finale Vibe) - 4 Orchids (Total 29 Orchids!)
    {
        id: 10,
        title: "Bölüm 10: Sonsuz Aşk Bahçesi 🌸✨💖",
        desc: "Görkemli yolculuğun sonunda son 4 orkideyi de topla ve sevgiline kavuş!",
        width: 5000,
        bgTheme: 'eternal_garden',
        orchidsRequired: 4,
        playerStart: { x: 100, y: 400 },
        boyfriendPos: { x: 4850, y: 400 },
        platforms: [
            { x: 0, y: 460, w: 5000, h: 80 }, // Continuous floor!
            { x: 750, y: 340, w: 240, h: 20 },
            { x: 1350, y: 380, w: 180, h: 20 }, // Stepping platform
            { x: 1650, y: 310, w: 260, h: 20 },
            { x: 2350, y: 380, w: 180, h: 20 }, // Stepping platform
            { x: 2650, y: 340, w: 260, h: 20 },
            { x: 3350, y: 380, w: 180, h: 20 }, // Stepping platform
            { x: 3650, y: 310, w: 280, h: 20 }
        ],
        spikes: [], // Stress-free peaceful grand finale!
        orchids: [
            { x: 860, y: 285 },  // 26th orchid
            { x: 1770, y: 255 }, // 27th orchid
            { x: 2770, y: 285 }, // 28th orchid
            { x: 3780, y: 255 }  // 29th orchid!
        ],
        enemies: [], // Peaceful celebration atmosphere!
        letters: [{ x: 1390, y: 335 }]
    }
];
