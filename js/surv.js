// Список доступных выживших
const survivors = [
    { name: "Дуайт Фэйрфилд", icon: "img/survivors/dwight.png" },
    { name: "Мэг Томас", icon: "img/survivors/MagThomas.png" },
    { name: "Клодетт Морель", icon: "img/survivors/ClaudetMorrel.png" },
    { name: "Джейк Парк", icon: "img/survivors/JakePark.png" },
    { name: "Нея Карлссон", icon: "img/survivors/NeyaKarlasson.png" },
    { name: "Дэвид Кинг", icon: "img/survivors/DavidKing.png" },
    { name: "Уильям «Билл» Овербек", icon: "img/survivors/WilliamBillOverbeck.png" },
    { name: "Микаэла Рид", icon: "img/survivors/MikaelaReid.png" },
    { name: "Ли Юнчин", icon: "img/survivors/YunJinLee.png" },
    { name: "Юи Кимура", icon: "img/survivors/YuiKimura.png" },
    { name: "Стив Харрингтон", icon: "img/survivors/SteveHarrington.png" },
    { name: "Эшли Джей Уильямс", icon: "img/survivors/AshleyJWilliams.png" },
    { name: "Джефф Йохансен", icon: "img/survivors/JeffJohansen.png" },
    { name: "Адам Фрэнсис", icon: "img/survivors/AdamFrancis.png" },
    { name: "Детектив Тэпп", icon: "img/survivors/DetectiveDavidTapp.png" },
    { name: "Квентин Смит", icon: "img/survivors/QuentinSmith.png" },
    { name: "Дастин Хендерсон", icon: "img/survivors/DustinHenderson.png" },
    { name: "Тори Кейн", icon: "img/survivors/TaurieCain.png" },
    { name: "Эллен Рипли", icon: "img/survivors/EllenRipley.png" },
    { name: "Николас Кейдж", icon: "img/survivors/NicolasCage.png" },
    { name: "Габриэль Сома", icon: "img/survivors/GabrielSoma.png" },
    { name: "Ребекка Чемберс", icon: "img/survivors/RebeccaChambers.png" },
    { name: "Ада Вонг", icon: "img/survivors/AdaWong.png" },
    { name: "Хэдди Каур", icon: "img/survivors/HaddieKaur.png" },
    { name: "Ёити Асакава", icon: "img/survivors/YoichiAsakawa.png" },
    { name: "Нэнси Уиллер", icon: "img/survivors/NancyWheeler.png" },
    { name: "Джилл Валентайн", icon: "img/survivors/JillValentine.png" },
    { name: "Леон Скотт Кеннеди", icon: "img/survivors/LeonSKennedy.png" },
    { name: "Талита Лира", icon: "img/survivors/ThalitaLyra.png" },
    { name: "Ренато Лира", icon: "img/survivors/RenatoLyra.png" },
    { name: "Орела Роуз", icon: "img/survivors/OrelaRose.png" },
    { name: "Мишонн Граймс", icon: "img/survivors/MichonneGrimes.png" },
    { name: "Одиннадцать", icon: "img/survivors/Eleven.png" },
    { name: "Сейбл Уорд", icon: "img/survivors/SableWard.png" },
    { name: "Рик Граймс", icon: "img/survivors/RickGrimes.png" },
    { name: "Ви Бунясак", icon: "img/survivors/VeeBoonyasak.png" },
    { name: "Хонас Васкес", icon: "img/survivors/JonahVasquez.png" },
    { name: "Алан Уэйк", icon: "img/survivors/AlanWake.png" },
    { name: "Квон Тхэён", icon: "img/survivors/KwonTaeYoung.png" },
    { name: "Тревор Бельмонт", icon: "img/survivors/TrevorBelmont.png" },
    { name: "Лара Крофт", icon: "img/survivors/LaraCroft.png" },
    { name: "Аэстри Язар", icon: "img/survivors/TheTroupe.png" },
    { name: "Феликс Рихтер", icon: "img/survivors/FelixRichter.png" },
    { name: "Эйс Висконти", icon: "img/survivors/AceVisconti.png" },
    { name: "Фенг Мин", icon: "img/survivors/FengMin.png" },
    { name: "Кейт Денсон", icon: "img/survivors/KateDenson.png" },
    { name: "Джейн Ромеро", icon: "img/survivors/JaneRomero.png" },
    { name: "Элоди Ракото", icon: "img/survivors/ElodieRakoto.png" },
    { name: "Зарина Кассир", icon: "img/survivors/ZarinaKassir.png" },
    { name: "Шерил Мейсон", icon: "img/survivors/CherylMason.png" },
    { name: "Шейн Уиигваас", icon: "img/survivors/ShaneWiigwaas.png" },
    { name: "Аврора Стардоттир", icon: "img/survivors/AuroraStardotter.png" },
    { name: "Лори Строуд", icon: "img/survivors/LaurieStrode.png" },
    // Легендарные личности
    { name: "Алукард", icon: "img/survivors/leg/Alucard.png" },
    { name: "Рихтер Бельмонт", icon: "img/survivors/leg/RichterBelmont.png" },
    { name: "Сома Круз", icon: "img/survivors/leg/SomaCruz.png" },
    { name: "Клэр Редфилд", icon: "img/survivors/leg/ClaireRedfield.png" },
    { name: "A2", icon: "img/survivors/leg/A2.png" },
    { name: "2B", icon: "img/survivors/leg/2B.png" },
    { name: "Крис Редфилд", icon: "img/survivors/leg/ChrisRedfield.png" },
];

// Текущие выбранные персонажи для 4 слотов (по умолчанию первые 4)
let selectedSurvivors = [
    survivors[0],
    survivors[1],
    survivors[2],
    survivors[3]
];

// Предметы и привязанные к ним аддоны согласно Dead By Daylight
const items = [
    //Toolboxes
    { 
        name: "Изношенные инструменты", 
        icon: "img/items/toolboxes/worn-out_tools.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    { 
        name: "Ящик с инструментами", 
        icon: "img/items/toolboxes/toolbox.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    { 
        name: "Инструменты механика", 
        icon: "img/items/toolboxes/toolboxmechanics.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    { 
        name: "Вместительный ящик с инструментами", 
        icon: "img/items/toolboxes/toolboxcommodious.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    { 
        name: "Инструменты инжинера", 
        icon: "img/items/toolboxes/toolboxengineers.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    { 
        name: "Инструменты Алекса", 
        icon: "img/items/toolboxes/toolboxalexs.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    { 
        name: "Маскарадный ящик с инструментами", 
        icon: "img/items/toolboxes/toolbox_anniversary.png",
        addons: [
            { name: "Разводной ключ", icon: "img/addons/toolbox/grip_wrench.png" },
            { name: "Scraps", icon: "img/addons/toolbox/scraps.png" },
            { name: "Instructions", icon: "img/addons/toolbox/instructions.png" },
            { name: "Сleanrag", icon: "img/addons/toolbox/cleanrag.png" },
            { name: "Spool of wire", icon: "img/addons/toolbox/spoolofwire.png" },
            { name: "Spring clamp", icon: "img/addons/toolbox/springclamp.png" },
            { name: "Socket swivels", icon: "img/addons/toolbox/socketswivels.png" },
            { name: "Protective gloves", icon: "img/addons/toolbox/protectivegloves.png" },
            { name: "Cutting wire", icon: "img/addons/toolbox/cuttingwire.png" },
            { name: "Metalsaw", icon: "img/addons/toolbox/metalsaw.png" },
            { name: "Brand new part", icon: "img/addons/toolbox/bnp.png" }
        ]
    },
    //Medkits
    { 
        name: "Аптечка первой помощи", 
        icon: "img/items/medkits/emergency_med-kit.png",
        addons: [
            { name: "Bandage", icon: "img/addons/medkit/bandage.png" },
            { name: "Sponge", icon: "img/addons/medkit/sponge.png" },
            { name: "Rubber gloves", icon: "img/addons/medkit/rubber_gloves.png" },
            { name: "Butterfly tape", icon: "img/addons/medkit/butterflytape.png" },
            { name: "Self adherent wrap", icon: "img/addons/medkit/selfadherentwrap.png" },
            { name: "Need and thread", icon: "img/addons/medkit/needandthread.png" },
            { name: "Scissors", icon: "img/addons/medkit/scissors.png" },
            { name: "Surgical suture", icon: "img/addons/medkit/surgicalsuture.png" },
            { name: "Gause roll", icon: "img/addons/medkit/gauseroll.png" },
            { name: "Styptic Agent", icon: "img/addons/medkit/stypticagent.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Gel dressings", icon: "img/addons/medkit/geldressings.png" },
            { name: "Addon syringe", icon: "img/addons/medkit/addonsyringe.png" }
        ]
    },
    { 
        name: "Аптечка", 
        icon: "img/items/medkits/firstAidKit.png",
        addons: [
            { name: "Bandage", icon: "img/addons/medkit/bandage.png" },
            { name: "Sponge", icon: "img/addons/medkit/sponge.png" },
            { name: "Rubber gloves", icon: "img/addons/medkit/rubber_gloves.png" },
            { name: "Butterfly tape", icon: "img/addons/medkit/butterflytape.png" },
            { name: "Self adherent wrap", icon: "img/addons/medkit/selfadherentwrap.png" },
            { name: "Need and thread", icon: "img/addons/medkit/needandthread.png" },
            { name: "Scissors", icon: "img/addons/medkit/scissors.png" },
            { name: "Surgical suture", icon: "img/addons/medkit/surgicalsuture.png" },
            { name: "Gause roll", icon: "img/addons/medkit/gauseroll.png" },
            { name: "Styptic Agent", icon: "img/addons/medkit/stypticagent.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Gel dressings", icon: "img/addons/medkit/geldressings.png" },
            { name: "Addon syringe", icon: "img/addons/medkit/addonsyringe.png" }
        ]
    },
    { 
        name: "Маскарадная аптечка", 
        icon: "img/items/medkits/medkit_anniversary.png",
        addons: [
            { name: "Bandage", icon: "img/addons/medkit/bandage.png" },
            { name: "Sponge", icon: "img/addons/medkit/sponge.png" },
            { name: "Rubber gloves", icon: "img/addons/medkit/rubber_gloves.png" },
            { name: "Butterfly tape", icon: "img/addons/medkit/butterflytape.png" },
            { name: "Self adherent wrap", icon: "img/addons/medkit/selfadherentwrap.png" },
            { name: "Need and thread", icon: "img/addons/medkit/needandthread.png" },
            { name: "Scissors", icon: "img/addons/medkit/scissors.png" },
            { name: "Surgical suture", icon: "img/addons/medkit/surgicalsuture.png" },
            { name: "Gause roll", icon: "img/addons/medkit/gauseroll.png" },
            { name: "Styptic Agent", icon: "img/addons/medkit/stypticagent.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Gel dressings", icon: "img/addons/medkit/geldressings.png" },
            { name: "Addon syringe", icon: "img/addons/medkit/addonsyringe.png" }
        ]
    },
    { 
        name: "Аптечка Лесничего", 
        icon: "img/items/medkits/rangersAidKit.png",
        addons: [
            { name: "Bandage", icon: "img/addons/medkit/bandage.png" },
            { name: "Sponge", icon: "img/addons/medkit/sponge.png" },
            { name: "Rubber gloves", icon: "img/addons/medkit/rubber_gloves.png" },
            { name: "Butterfly tape", icon: "img/addons/medkit/butterflytape.png" },
            { name: "Self adherent wrap", icon: "img/addons/medkit/selfadherentwrap.png" },
            { name: "Need and thread", icon: "img/addons/medkit/needandthread.png" },
            { name: "Scissors", icon: "img/addons/medkit/scissors.png" },
            { name: "Surgical suture", icon: "img/addons/medkit/surgicalsuture.png" },
            { name: "Gause roll", icon: "img/addons/medkit/gauseroll.png" },
            { name: "Styptic Agent", icon: "img/addons/medkit/stypticagent.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Gel dressings", icon: "img/addons/medkit/geldressings.png" },
            { name: "Addon syringe", icon: "img/addons/medkit/addonsyringe.png" }
        ]
    },
    { 
        name: "Походная аптечка", 
        icon: "img/items/medkits/rundownAidKit.png",
        addons: [
            { name: "Bandage", icon: "img/addons/medkit/bandage.png" },
            { name: "Sponge", icon: "img/addons/medkit/sponge.png" },
            { name: "Rubber gloves", icon: "img/addons/medkit/rubber_gloves.png" },
            { name: "Butterfly tape", icon: "img/addons/medkit/butterflytape.png" },
            { name: "Self adherent wrap", icon: "img/addons/medkit/selfadherentwrap.png" },
            { name: "Need and thread", icon: "img/addons/medkit/needandthread.png" },
            { name: "Scissors", icon: "img/addons/medkit/scissors.png" },
            { name: "Surgical suture", icon: "img/addons/medkit/surgicalsuture.png" },
            { name: "Gause roll", icon: "img/addons/medkit/gauseroll.png" },
            { name: "Styptic Agent", icon: "img/addons/medkit/stypticagent.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Abdominal dressing", icon: "img/addons/medkit/abdominaldressing.png" },
            { name: "Gel dressings", icon: "img/addons/medkit/geldressings.png" },
            { name: "Addon syringe", icon: "img/addons/medkit/addonsyringe.png" }
        ]
    },
    // Flashlights
    { 
        name: "Фонарик", 
        icon: "img/items/flashlights/flashlight.png",
        addons: [
            { name: "Focus lens", icon: "img/addons/flashlight/focuslens.png" },
            { name: "Heavy duty battery", icon: "img/addons/flashlight/heavydutybattery.png" },
            { name: "Battery", icon: "img/addons/flashlight/battery.png" },
            { name: "High end sapphire lens", icon: "img/addons/flashlight/highendsapphireLens.png" },
            { name: "Intense halogen", icon: "img/addons/flashlight/intensehalogen.png" },
            { name: "Long life battery", icon: "img/addons/flashlight/longlifebattery.png" },
            { name: "Odd bulb", icon: "img/addons/flashlight/oddbulb.png" },
            { name: "Power bulb", icon: "img/addons/flashlight/powerbulb.png" },
            { name: "Rubber grip", icon: "img/addons/flashlight/rubbergrip.png" },
            { name: "Threaded filament", icon: "img/addons/flashlight/threadedfilament.png" },
            { name: "Tiroptic", icon: "img/addons/flashlight/tiroptic.png" },
            { name: "Wide lens", icon: "img/addons/flashlight/widelens.png" },
            { name: "Leather grip", icon: "img/addons/flashlight/leathergrip.png" },
        ]
    },
    { 
        name: "Маскарадный фонарик", 
        icon: "img/items/flashlights/flashlight_anniversary.png",
        addons: [
            { name: "Focus lens", icon: "img/addons/flashlight/focuslens.png" },
            { name: "Heavy duty battery", icon: "img/addons/flashlight/heavydutybattery.png" },
            { name: "Battery", icon: "img/addons/flashlight/battery.png" },
            { name: "High end sapphire lens", icon: "img/addons/flashlight/highendsapphireLens.png" },
            { name: "Intense halogen", icon: "img/addons/flashlight/intensehalogen.png" },
            { name: "Long life battery", icon: "img/addons/flashlight/longlifebattery.png" },
            { name: "Odd bulb", icon: "img/addons/flashlight/oddbulb.png" },
            { name: "Power bulb", icon: "img/addons/flashlight/powerbulb.png" },
            { name: "Rubber grip", icon: "img/addons/flashlight/rubbergrip.png" },
            { name: "Threaded filament", icon: "img/addons/flashlight/threadedfilament.png" },
            { name: "Tiroptic", icon: "img/addons/flashlight/tiroptic.png" },
            { name: "Wide lens", icon: "img/addons/flashlight/widelens.png" },
            { name: "Leather grip", icon: "img/addons/flashlight/leathergrip.png" },
        ]
    },
    { 
        name: "Спортивный фонарик", 
        icon: "img/items/flashlights/flashlightsport.png",
        addons: [
            { name: "Focus lens", icon: "img/addons/flashlight/focuslens.png" },
            { name: "Heavy duty battery", icon: "img/addons/flashlight/heavydutybattery.png" },
            { name: "Battery", icon: "img/addons/flashlight/battery.png" },
            { name: "High end sapphire lens", icon: "img/addons/flashlight/highendsapphireLens.png" },
            { name: "Intense halogen", icon: "img/addons/flashlight/intensehalogen.png" },
            { name: "Long life battery", icon: "img/addons/flashlight/longlifebattery.png" },
            { name: "Odd bulb", icon: "img/addons/flashlight/oddbulb.png" },
            { name: "Power bulb", icon: "img/addons/flashlight/powerbulb.png" },
            { name: "Rubber grip", icon: "img/addons/flashlight/rubbergrip.png" },
            { name: "Threaded filament", icon: "img/addons/flashlight/threadedfilament.png" },
            { name: "Tiroptic", icon: "img/addons/flashlight/tiroptic.png" },
            { name: "Wide lens", icon: "img/addons/flashlight/widelens.png" },
            { name: "Leather grip", icon: "img/addons/flashlight/leathergrip.png" },
        ]
    },
    { 
        name: "Тяжелый фонарь", 
        icon: "img/items/flashlights/flashlightutility.png",
        addons: [
            { name: "Focus lens", icon: "img/addons/flashlight/focuslens.png" },
            { name: "Heavy duty battery", icon: "img/addons/flashlight/heavydutybattery.png" },
            { name: "Battery", icon: "img/addons/flashlight/battery.png" },
            { name: "High end sapphire lens", icon: "img/addons/flashlight/highendsapphireLens.png" },
            { name: "Intense halogen", icon: "img/addons/flashlight/intensehalogen.png" },
            { name: "Long life battery", icon: "img/addons/flashlight/longlifebattery.png" },
            { name: "Odd bulb", icon: "img/addons/flashlight/oddbulb.png" },
            { name: "Power bulb", icon: "img/addons/flashlight/powerbulb.png" },
            { name: "Rubber grip", icon: "img/addons/flashlight/rubbergrip.png" },
            { name: "Threaded filament", icon: "img/addons/flashlight/threadedfilament.png" },
            { name: "Tiroptic", icon: "img/addons/flashlight/tiroptic.png" },
            { name: "Wide lens", icon: "img/addons/flashlight/widelens.png" },
            { name: "Leather grip", icon: "img/addons/flashlight/leathergrip.png" },
        ]
    },
    // Maps
    { 
        name: "Карта с подписями", 
        icon: "img/items/maps/rainbowmap.png",
        addons: [
            { name: "Battered tape", icon: "img/addons/map/batteredtape.png" },
            { name: "Crimson stamp", icon: "img/addons/map/crimsonstamp.png" },
            { name: "Glowing ink", icon: "img/addons/map/glowingink.png" },
            { name: "Gnarled compass", icon: "img/addons/map/gnarledcompass.png" },
            { name: "Sharpened flint", icon: "img/addons/map/sharpenedflint.png" },
        ]
    },
    { 
        name: "Небрежная карта", 
        icon: "img/items/maps/map.png",
        addons: [
            { name: "Battered tape", icon: "img/addons/map/batteredtape.png" },
            { name: "Crimson stamp", icon: "img/addons/map/crimsonstamp.png" },
            { name: "Glowing ink", icon: "img/addons/map/glowingink.png" },
            { name: "Gnarled compass", icon: "img/addons/map/gnarledcompass.png" },
            { name: "Sharpened flint", icon: "img/addons/map/sharpenedflint.png" },
        ]
    },
    { 
        name: "Загадочная карта", 
        icon: "img/items/maps/crypticmap.png",
        addons: [
            { name: "Battered tape", icon: "img/addons/map/batteredtape.png" },
            { name: "Crimson stamp", icon: "img/addons/map/crimsonstamp.png" },
            { name: "Glowing ink", icon: "img/addons/map/glowingink.png" },
            { name: "Gnarled compass", icon: "img/addons/map/gnarledcompass.png" },
            { name: "Sharpened flint", icon: "img/addons/map/sharpenedflint.png" },
        ]
    },
    // Keys
    { 
        name: "Сломанный ключ", 
        icon: "img/items/keys/brokenkey.png",
        addons: [
            { name: "Blood amber", icon: "img/addons/key/bloodamber.png" },
            { name: "Braided bauble", icon: "img/addons/key/braidedbauble.png" },
            { name: "Friends hip charm", icon: "img/addons/key/friendshipcharm.png" },
            { name: "Shrill shistle", icon: "img/addons/key/shrillshistle.png" },
            { name: "Unique ring", icon: "img/addons/key/uniquering.png" },
        ]
    },
    { 
        name: "Ключ Скелета", 
        icon: "img/items/keys/key.png",
        addons: [
            { name: "Blood amber", icon: "img/addons/key/bloodamber.png" },
            { name: "Braided bauble", icon: "img/addons/key/braidedbauble.png" },
            { name: "Friends hip charm", icon: "img/addons/key/friendshipcharm.png" },
            { name: "Shrill shistle", icon: "img/addons/key/shrillshistle.png" },
            { name: "Unique ring", icon: "img/addons/key/uniquering.png" },
        ]
    },
    { 
        name: "Потертый ключ", 
        icon: "img/items/keys/dullkey.png",
        addons: [
            { name: "Blood amber", icon: "img/addons/key/bloodamber.png" },
            { name: "Braided bauble", icon: "img/addons/key/braidedbauble.png" },
            { name: "Friends hip charm", icon: "img/addons/key/friendshipcharm.png" },
            { name: "Shrill shistle", icon: "img/addons/key/shrillshistle.png" },
            { name: "Unique ring", icon: "img/addons/key/uniquering.png" },
        ]
    },
    // Fogs
    { 
        name: "Флакон подмастерья с туманом", 
        icon: "img/items/fogs/apprenticesfogvial.png",
        addons: [
            { name: "Mushroom formula", icon: "img/addons/fog/mushroomformula.png" },
            { name: "Oily sap", icon: "img/addons/fog/oilysap.png" },
            { name: "Potent extract", icon: "img/addons/fog/potentextract.png" },
            { name: "Reactive compound", icon: "img/addons/fog/reactivecompound.png" },
            { name: "Volcanic stone", icon: "img/addons/fog/volcanicstone.png" },
        ]
    },
    { 
        name: "Флакон мастерового с туманом", 
        icon: "img/items/fogs/artisansfogvial.png",
        addons: [
            { name: "Mushroom formula", icon: "img/addons/fog/mushroomformula.png" },
            { name: "Oily sap", icon: "img/addons/fog/oilysap.png" },
            { name: "Potent extract", icon: "img/addons/fog/potentextract.png" },
            { name: "Reactive compound", icon: "img/addons/fog/reactivecompound.png" },
            { name: "Volcanic stone", icon: "img/addons/fog/volcanicstone.png" },
        ]
    },
    { 
        name: "Флакон Виго с туманом", 
        icon: "img/items/fogs/vigosfogvial.png",
        addons: [
            { name: "Mushroom formula", icon: "img/addons/fog/mushroomformula.png" },
            { name: "Oily sap", icon: "img/addons/fog/oilysap.png" },
            { name: "Potent extract", icon: "img/addons/fog/potentextract.png" },
            { name: "Reactive compound", icon: "img/addons/fog/reactivecompound.png" },
            { name: "Volcanic stone", icon: "img/addons/fog/volcanicstone.png" },
        ]
    },
];
// Список перков
const perks = [
    { name: "Прояви себя", icon: "img/perks_surv/ProveThyself.png" },
    { name: "Лидер", icon: "img/perks_surv/Leader.png" },
    { name: "Связь", icon: "img/perks_surv/Bond.png" },
    { name: "Адреналин", icon: "img/perks_surv/adrenaline.png" },
    { name: "Быстрый и тихий", icon: "img/perks_surv/QuickAndQuiet.png" },
    { name: "Спринтер", icon: "img/perks_surv/sprint.png" },
    { name: "Сам себе доктор", icon: "img/perks_surv/selfcare.png" },
    { name: "Состродание", icon: "img/perks_surv/Empathy.png" },
    { name: "Познания в ботанике", icon: "img/perks_surv/BotanyKnowledge.png" },
    { name: "Спокойствие духа", icon: "img/perks_surv/CalmSpirit.png" },
    { name: "Железная воля", icon: "img/perks_surv/ironwill.png" },
    { name: "Крушитель", icon: "img/perks_surv/Saboteur.png" },
    { name: "Ловкое приземление", icon: "img/perks_surv/BalancedLanding.png" },
    { name: "Городской бег", icon: "img/perks_surv/UrbanEvasion.png" },
    { name: "Уроки улиц", icon: "img/perks_surv/Streetwise.png" },
    { name: "Одолженное время", icon: "img/perks_surv/borrowedtime.png" },
    { name: "Несокрушимый", icon: "img/perks_surv/unbreakable.png" },
    { name: "Оставленный позади", icon: "img/perks_surv/LeftBehind.png" },
    { name: "Туз в рукаве", icon: "img/perks_surv/AceInTheHole.png" },
    { name: "Игра в открытую", icon: "img/perks_surv/OpenHanded.png" },
    { name: "Повысить ставки", icon: "img/perks_surv/UpTheAnte.png" },
    { name: "Техник", icon: "img/perks_surv/Technician.png" },
    { name: "Гибкость", icon: "img/perks_surv/Lithe.png" },
    { name: "Тревога", icon: "img/perks_surv/Alert.png" },
    { name: "Крепкий орешек", icon: "img/perks_surv/deadhard.png" },
    { name: "Без сожаления", icon: "img/perks_surv/NoMither.png" },
    { name: "Мы будем жить вечно", icon: "img/perks_surv/WereGonnaLiveForever.png" },
    { name: "Уникальная возможность", icon: "img/perks_surv/WindowsOfOpportunity.png" },
    { name: "Через край", icon: "img/perks_surv/BoilOver.png" },
    { name: "Потанцуй со мной", icon: "img/perks_surv/DanceWithMe.png" },
    { name: "Солидарность", icon: "img/perks_surv/Solidarity.png" },
    { name: "Равновесие", icon: "img/perks_surv/Poised.png" },
    { name: "Напролом", icon: "img/perks_surv/HeadOn.png" },
    { name: "Визионер", icon: "img/perks_surv/Visionary.png" },
    { name: "Отчаянные меры", icon: "img/perks_surv/DesperateMeasures.png" },
    { name: "Строим на века", icon: "img/perks_surv/BuiltToLast.png" },
    { name: "Противодействие", icon: "img/perks_surv/Counterforce.png" },
    { name: "Поправка", icon: "img/perks_surv/Resurgence.png" },
    { name: "Фугасная мина", icon: "img/perks_surv/BlastMine.png" },
    { name: "Стиснув зубы", icon: "img/perks_surv/BiteTheBullet.png" },
    { name: "Световая граната", icon: "img/perks_surv/Flashbang.png" },
    { name: "Дух новичка", icon: "img/perks_surv/RookieSpirit.png" },
    { name: "Преодоление", icon: "img/perks_surv/Overcome.png" },
    { name: "Корректировка", icon: "img/perks_surv/CorrectiveAction.png" },
    { name: "Дар: Экспонента", icon: "img/perks_surv/BoonExponential.png" },
    { name: "На волю", icon: "img/perks_surv/CutLoose.png" },
    { name: "Дружеское состязание", icon: "img/perks_surv/FriendlyCompetition.png" },
    { name: "КР: Быстрая пара", icon: "img/perks_surv/TeamworkPowerOfTwo.png" },
    { name: "Воин света", icon: "img/perks_surv/ChampionOfLight.png" },
    { name: "Дар: Освещение", icon: "img/perks_surv/Illumination.png" },
    { name: "Дедлайн", icon: "img/perks_surv/Deadline.png" },
    { name: "Чары: Пауки-прядильщики", icon: "img/perks_surv/InvocationWeavingSpiders.png" },
    { name: "Сила во мраке", icon: "img/perks_surv/StrengthInShadows.png" },
    { name: "Дерзость", icon: "img/perks_surv/Wicked.png" },
    { name: "Жизнь в дороге", icon: "img/perks_surv/RoadLife.png" },
    { name: "Раз, два, три, четыре!", icon: "img/perks_surv/OneTwoThreeFour.png" },
    { name: "Записки о призраке", icon: "img/perks_surv/GhostNotes.png" },
    { name: "Полный газ!", icon: "img/perks_surv/WideOpenThrottle.png" },
    { name: "Оказание помощи", icon: "img/perks_surv/LendaHand.png" },
    { name: "Перекрестный допрос", icon: "img/perks_surv/CrossExamination.png" },
    { name: "Состояние потока", icon: "img/perks_surv/FlowState.png" },
    { name: "Место для нас", icon: "img/perks_surv/aPlaceForUs.png" },
    { name: "На пять шагов впереди", icon: "img/perks_surv/FiveMovesAhead.png" },
    { name: "Восприятие экстрасенса", icon: "img/perks_surv/ExtrasensoryPerception.png" },
    { name: "Мы тебя видим", icon: "img/perks_surv/WeSeeYou.png" },
    { name: "КР: Приглушение", icon: "img/perks_surv/TeamworkSoftSpoken.png" },
    { name: "Бада-бада-бум", icon: "img/perks_surv/BadaBadaBoom.png" },
    { name: "Изменение плана", icon: "img/perks_surv/ChangeOfPlan.png" },
    { name: "КР: Полная схема", icon: "img/perks_surv/TeamworkFullCircuit.png" },
    { name: "Убежденность", icon: "img/perks_surv/Conviction.png" },
    { name: "Последний рубеж", icon: "img/perks_surv/LastStand.png" },
    { name: "КР: Скромная победа", icon: "img/perks_surv/TeamworkToughenUp.png" },
    { name: "Апокалиптическая смекалка", icon: "img/perks_surv/ApocalypticIngenuity.png" },
    { name: "Эй, я здесь!", icon: "img/perks_surv/ComeAndGetMe.png" },
    { name: "КР: Собраться с силами", icon: "img/perks_surv/TeamworkThrowDown.png" },
    { name: "Не навреди", icon: "img/perks_surv/DoNoHarm.png" },
    { name: "Врачебный долг", icon: "img/perks_surv/DutyOfCare.png" },
    { name: "Быстрое реагирование", icon: "img/perks_surv/RapidResponse.png" },
    { name: "Чары: Предательские вороны", icon: "img/perks_surv/InvocationTreacherousCrows.png" },
    { name: "С чистого листа", icon: "img/perks_surv/CleanBreak.png" },
    { name: "Бремя на себя", icon: "img/perks_surv/ShoulderTheBurden.png" },
    { name: "Глаза Бельмонта", icon: "img/perks_surv/EyesOfBelmont.png" },
    { name: "Ликование", icon: "img/perks_surv/Exultation.png" },
    { name: "Момент славы", icon: "img/perks_surv/MomentOfGlory.png" },
    { name: "Сноровка", icon: "img/perks_surv/Finesse.png" },
    { name: "Закалка", icon: "img/perks_surv/Hardened.png" },
    { name: "Специалист", icon: "img/perks_surv/Specialist.png" },
    { name: "Зеркальная иллюзия", icon: "img/perks_surv/MirroredIllusion.png" },
    { name: "Вдохновение барда", icon: "img/perks_surv/BardicInspiration.png" },
    { name: "Замри и увидишь", icon: "img/perks_surv/StillSight.png" },
    { name: "Счастливая звезда", icon: "img/perks_surv/LuckyStar.png" },
    { name: "Химическая ловушка", icon: "img/perks_surv/ChemicalTrap.png" },
    { name: "Легкоступ", icon: "img/perks_surv/LightFooted.png" },
    { name: "Драматургия", icon: "img/perks_surv/Dramaturgy.png" },
    { name: "Партнер по сцене", icon: "img/perks_surv/ScenePartner.png" },
    { name: "Вот это поворот", icon: "img/perks_surv/PlotTwist.png" },
    { name: "Ремонтник", icon: "img/perks_surv/troubleshooter.png" },
    { name: "Призвание", icon: "img/perks_surv/madeForThis.png" },
    { name: "Утилизатор", icon: "img/perks_surv/scavenger.png" },
    { name: "Запасной игрок", icon: "img/perks_surv/BackgroundPlayer.png" },
    { name: "Выше головы", icon: "img/perks_surv/BloodRush.png" },
    { name: "КР: Общая скрытность", icon: "img/perks_surv/TeamworkCollectiveStealth.png" },
    { name: "Поетнциальная энергия", icon: "img/perks_surv/PotentialEnergy.png" },
    { name: "Умудренный туманом", icon: "img/perks_surv/Fogwise.png" },
    { name: "Быстрый гамбит", icon: "img/perks_surv/Fogwise.png" },
    { name: "Как новенький", icon: "img/perks_surv/BetterThanNew.png" },
    { name: "Ободрение", icon: "img/perks_surv/Reassurance.png" },
    { name: "Полная сосредоточенность", icon: "img/perks_surv/Hyperfocus.png" },
    { name: "Жучок", icon: "img/perks_surv/Wiretap.png" },
    { name: "Поспешное лечение", icon: "img/perks_surv/ReactiveHealing.png" },
    { name: "Ниже травы", icon: "img/perks_surv/LowProfile.png" },
    { name: "Собранность", icon: "img/perks_surv/InnerFocus.png" },
    { name: "Остаточное проявление", icon: "img/perks_surv/ResidualManifest.png" },
    { name: "Усердие", icon: "img/perks_surv/Overzealous.png" },
    { name: "Родительская забота", icon: "img/perks_surv/ParentalGuidance.png" },
    { name: "Эмпатическая связь", icon: "img/perks_surv/EmpathicConnection.png" },
    { name: "Дар: Теория мрака", icon: "img/perks_surv/DarkTheory.png" },
    { name: "Ясновидение", icon: "img/perks_surv/Clairvoyance.png" },
    { name: "Дар: Круг исцеления", icon: "img/perks_surv/BoonCircleOfHealing.png" },
    { name: "Дар: Уход в тень", icon: "img/perks_surv/BoonShadowStep.png" },
    { name: "За чужой счет", icon: "img/perks_surv/FastTrack.png" },
    { name: "Ударный забег", icon: "img/perks_surv/SmashHit.png" },
    { name: "Самосохранение", icon: "img/perks_surv/SelfPreservation.png" },
    { name: "Изучение", icon: "img/perks_surv/Appraisal.png" },
    { name: "Уловка", icon: "img/perks_surv/Deception.png" },
    { name: "Отчаянная борьба", icon: "img/perks_surv/PowerStruggle.png" },
    { name: "Оберег души", icon: "img/perks_surv/SoulGuard.png" },
    { name: "Кровавый договор", icon: "img/perks_surv/BloodPact.png" },
    { name: "Скрытый союз", icon: "img/perks_surv/RepressedAlliance.png" },
    { name: "Без огласки", icon: "img/perks_surv/OffTheRecord.png" },
    { name: "Обман во благо", icon: "img/perks_surv/RedHerring.png" },
    { name: "Ради людей", icon: "img/perks_surv/ForThePeople.png" },
    { name: "Везение", icon: "img/perks_surv/LuckyBreak.png" },
    { name: "Любыми средствами", icon: "img/perks_surv/AnyMeansNecessary.png" },
    { name: "Форсаж", icon: "img/perks_surv/Breakout.png" },
    { name: "Нянька", icon: "img/perks_surv/babySitter.png" },
    { name: "Товарищество", icon: "img/perks_surv/Camaraderie.png" },
    { name: "Второе дыхание", icon: "img/perks_surv/secondWind.png" },
    { name: "Лучше вместе", icon: "img/perks_surv/betterTogether.png" },
    { name: "Фиксация", icon: "img/perks_surv/Fixated.png" },
    { name: "Внутренняя сила", icon: "img/perks_surv/innerStrength.png" },
    { name: "Раскачка", icon: "img/perks_surv/FlipFlop.png" },
    { name: "Пристегнись", icon: "img/perks_surv/BuckleUp.png" },
    { name: "Проверка на прочность", icon: "img/perks_surv/MettleOfMan.png" },
    { name: "Поломка", icon: "img/perks_surv/Breakdown.png" },
    { name: "Уход за больным", icon: "img/perks_surv/Aftercare.png" },
    { name: "Искажение", icon: "img/perks_surv/Distortion.png" },
    { name: "Диверсия", icon: "img/perks_surv/Diversion.png" },
    { name: "Освобождение", icon: "img/perks_surv/Deliverance.png" },
    { name: "Самоучка", icon: "img/perks_surv/Autodidact.png" },
    { name: "Выдержка", icon: "img/perks_surv/Tenacity.png" },
    { name: "Детективное чутье", icon: "img/perks_surv/DetectivesHunch.png" },
    { name: "Выслеживаение подозреваемого", icon: "img/perks_surv/StakeOut.png" },
    { name: "Аптекарь", icon: "img/perks_surv/Pharmacy.png" },
    { name: "Бессонница", icon: "img/perks_surv/Vigil.png" },
    { name: "Проснись", icon: "img/perks_surv/WakeUp.png" },
    { name: "Воля к жизни", icon: "img/perks_surv/decisivestrike.png" }
];

const leftSide = document.getElementById("leftSide");
const rightSide = document.getElementById("rightSide");
const spinBtn = document.getElementById("spinBtn");

// Переменные модального окна
const modal = document.getElementById("charModal");
const closeModalBtn = document.getElementById("closeModal");
const charGrid = document.getElementById("charGrid");
let currentEditingRowIndex = null;
let isSpinning = false;

function getRandomItems(array, count) {
    if (!array || array.length === 0) return [];
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// 1. ИНИЦИАЛИЗАЦИЯ ИНТЕРФЕЙСА
function initLayout() {
    leftSide.innerHTML = "";
    rightSide.innerHTML = "";

    for (let i = 0; i < 4; i++) {
        // Левая колонка (Персонаж с событием клика + Предмет)
        const leftRow = document.createElement("div");
        leftRow.className = "surv-item-row";
        leftRow.innerHTML = `
            <div class="card-box surv-card survivor-clickable" onclick="openCharPicker(${i})">
                <div class="icon-frame surv-frame">
                    <img id="surv-img-${i}" src="${selectedSurvivors[i].icon}" alt="${selectedSurvivors[i].name}" onerror="this.src='img/placeholder.png'">
                </div>
                <span class="label" id="surv-name-${i}">${selectedSurvivors[i].name}</span>
            </div>
            <div class="card-box item-card">
                <div class="item-addons-group">
                    <div class="icon-frame item-frame">
                        <img id="item-img-${i}" src="" onerror="this.src='img/placeholder.png'">
                    </div>
                    <div class="addons-stack">
                        <div class="icon-frame addon-frame">
                            <img id="addon0-img-${i}" src="" onerror="this.src='img/placeholder.png'">
                        </div>
                        <div class="icon-frame addon-frame">
                            <img id="addon1-img-${i}" src="" onerror="this.src='img/placeholder.png'">
                        </div>
                    </div>
                </div>
                <span class="label" id="item-name-${i}"></span>
            </div>
        `;
        leftSide.appendChild(leftRow);

        // Правая колонка (4 перка)
        const rightRow = document.createElement("div");
        rightRow.className = "perks-row";
        let perksHTML = "";
        for (let j = 0; j < 4; j++) {
            perksHTML += `
                <div class="card-box perk-card">
                    <div class="icon-frame perk-frame">
                        <img id="perk-img-${i}-${j}" src="" onerror="this.src='img/placeholder.png'">
                    </div>
                    <span class="label" id="perk-name-${i}-${j}"></span>
                </div>
            `;
        }
        rightRow.innerHTML = perksHTML;
        rightSide.appendChild(rightRow);
    }

    // Случайный выбор билда (предметы, аддоны, перки)
    updateRouletteStatic();
}

// 2. ПРОКРУТКА (Предметы, привязанные Аддоны и Перки)
function updateRouletteStatic() {
    for (let i = 0; i < 4; i++) {
        // Выбираем случайный предмет
        const randItem = items[Math.floor(Math.random() * items.length)];
        
        // Выбираем 2 случайных аддона СТРОГО из списка аддонов этого предмета
        const randAddons = getRandomItems(randItem.addons, 2);

        // Выбираем 4 случайных перка
        const randPerks = getRandomItems(perks, 4);

        // Обновляем Предмет
        document.getElementById(`item-img-${i}`).src = randItem.icon;
        document.getElementById(`item-name-${i}`).innerText = randItem.name;

        // Обновляем Аддоны (проверяем их наличие)
        if (randAddons[0]) {
            document.getElementById(`addon0-img-${i}`).src = randAddons[0].icon;
        }
        if (randAddons[1]) {
            document.getElementById(`addon1-img-${i}`).src = randAddons[1].icon;
        }

        // Обновляем Перки
        for (let j = 0; j < 4; j++) {
            document.getElementById(`perk-img-${i}-${j}`).src = randPerks[j].icon;
            document.getElementById(`perk-name-${i}-${j}`).innerText = randPerks[j].name;
        }
    }
}

// 2. АНИМАЦИЯ ПРОКРУТКИ (Предметы, Аддоны и Перки; персонажи не крутятся)
function spinRoulette() {
    if (isSpinning) return;
    isSpinning = true;

    let spinCount = 0;
    const maxSpins = 25; // Количество шагов анимации
    const spinIntervalTime = 150; // Скорость смены кадров в мс

    const spinInterval = setInterval(() => {
        for (let i = 0; i < 4; i++) {
            // Случайный предмет
            const randItem = items[Math.floor(Math.random() * items.length)];
            const randAddons = getRandomItems(randItem.addons, 2);
            
            document.getElementById(`item-img-${i}`).src = randItem.icon;
            document.getElementById(`item-name-${i}`).innerText = randItem.name;

            if (randAddons[0]) {
                document.getElementById(`addon0-img-${i}`).src = randAddons[0].icon;
            }
            if (randAddons[1]) {
                document.getElementById(`addon1-img-${i}`).src = randAddons[1].icon;
            }

            // Случайные перки
            const randPerks = getRandomItems(perks, 4);
            for (let j = 0; j < 4; j++) {
                document.getElementById(`perk-img-${i}-${j}`).src = randPerks[j].icon;
                document.getElementById(`perk-name-${i}-${j}`).innerText = randPerks[j].name;
            }
        }

        spinCount++;
        if (spinCount >= maxSpins) {
            clearInterval(spinInterval);
            isSpinning = false;
        }
    }, spinIntervalTime);
}

// 3. ВЫБОР ПЕРСОНАЖА (Модальное окно)
function openCharPicker(rowIndex) {
    currentEditingRowIndex = rowIndex;
    charGrid.innerHTML = "";

    survivors.forEach(surv => {
        const charOption = document.createElement("div");
        charOption.className = "char-option";
        charOption.innerHTML = `
            <div class="icon-frame">
                <img src="${surv.icon}" alt="${surv.name}" onerror="this.src='img/placeholder.png'">
            </div>
            <span class="label">${surv.name}</span>
        `;
        charOption.addEventListener("click", () => selectCharacter(surv));
        charGrid.appendChild(charOption);
    });

    modal.style.display = "flex";
}

function selectCharacter(surv) {
    if (currentEditingRowIndex !== null) {
        selectedSurvivors[currentEditingRowIndex] = surv;
        document.getElementById(`surv-img-${currentEditingRowIndex}`).src = surv.icon;
        document.getElementById(`surv-name-${currentEditingRowIndex}`).innerText = surv.name;
    }
    closeModal();
}

function closeModal() {
    modal.style.display = "none";
    currentEditingRowIndex = null;
}

// Слушатели событий
spinBtn.addEventListener("click", spinRoulette);
closeModalBtn.addEventListener("click", closeModal);
window.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener("DOMContentLoaded", initLayout);

// --- ЗАЩИТА ОТ КОПИРОВАНИЯ И ВЫДЕЛЕНИЯ ---
document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
});

document.addEventListener('dragstart', (event) => {
    event.preventDefault();
});

document.addEventListener('keydown', (event) => {
    if (
        (event.ctrlKey || event.metaKey) && 
        ['c', 'a', 'u', 's'].includes(event.key.toLowerCase())
    ) {
        event.preventDefault();
    }
});