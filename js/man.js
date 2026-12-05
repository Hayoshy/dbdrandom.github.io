// --- БАЗЫ ДАННЫХ ---
// --- БАЗЫ ДАННЫХ ---
const killersList = [
    {name: "Охотник",
        icon: "img/man/Trapper.png",
        selected: true,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {name: "Деревенщина",
        icon: "img/man/Hillbilly.png",
        selected: true,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {name: "Призрак",
        icon: "img/man/Wraith.png",
        selected: true,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {name: "Медсестра",
        icon: "img/man/Nurse.png",
        selected: true,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {name: "Охотница",
        icon: "img/man/Huntress.png",
        selected: true,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Майкл Майерс",
        icon: "img/man/Shape.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Каннибал",
        icon: "img/man/Cannibal.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Художница",
        icon: "img/man/Artist.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Чаки",
        icon: "img/man/Yerkes.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Мор",
        icon: "img/man/Blight.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Кукловод",
        icon: "img/man/MasterMind.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Темный Владыка",
        icon: "img/man/Dracula.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Ведьма",
        icon: "img/man/Hag.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Трюкач",
        icon: "img/man/Trickster.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Лич",
        icon: "img/man/Lich.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Близнецы",
        icon: "img/man/Twins.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Неведомое",
        icon: "img/man/Unknown.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Доктор",
        icon: "img/man/Doctor.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Немезис",
        icon: "img/man/Nemesis.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Кошмар",
        icon: "img/man/Nightmare.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Свинья",
        icon: "img/man/Pig.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Егерь",
        icon: "img/man/Houdmaster.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Клоун",
        icon: "img/man/Clown.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Дух",
        icon: "img/man/Spirit.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Гуль",
        icon: "img/man/Ghoul.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Легион",
        icon: "img/man/Legion.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Онрё",
        icon: "img/man/Onryo.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Аниматроник",
        icon: "img/man/Animatronic.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Чума",
        icon: "img/man/Plague.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Красу",
        icon: "img/man/Krasue.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Грязь",
        icon: "img/man/Dredge.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Гоустфейс",
        icon: "img/man/Ghostface.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Первый",
        icon: "img/man/First.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Демогоргон",
        icon: "img/man/Demogorgon.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Рыцарь",
        icon: "img/man/Knight.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Слэшер",
        icon: "img/man/Slasher.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Торговка Черепами",
        icon: "img/man/SkullMerchant.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Стрелок",
        icon: "img/man/Deathslinger.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Они",
        icon: "img/man/Oni.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Сингрулярность",
        icon: "img/man/Singularity.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Палач",
        icon: "img/man/Executioner.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Ксеноморф",
        icon: "img/man/Xenomorph.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Правосудие",
        icon: "img/man/Judgment.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
    {
        name: "Ужасающий",
        icon: "img/man/Terrifier.png",
        selected: false,
        addons: [
            { name: "", icon: "img/addons/killers/.png" },
        ]
    },
];

// Сохраняем начальные значения `selected`, чтобы кнопка "Сбросить" оставляла только тех, у кого selected: true
const initialSelectedStates = killersList.map

const killerPerksList = [
    { name: "Стойкий", icon: "img/perks_man/Enduring.png" },
    { name: "Детище Света", icon: "img/perks_man/Lightborn.png" },
    { name: "Умелец", icon: "img/perks_man/Tinkerer.png" },
    { name: "Ищейка", icon: "img/perks_man/Bloodhound.png" },
    { name: "Хищник", icon: "img/perks_man/Predator.png" },
    { name: "Детище Тьмы", icon: "img/perks_man/Shadowborn.png" },
    { name: "Нетерпимость", icon: "img/perks_man/Agitation.png" },
    { name: "Зверская Сила", icon: "img/perks_man/BrutalStrength.png" },
    { name: "Пугающее присутствие", icon: "img/perks_man/InnervingPresence.png" },
    { name: "Танатофобия", icon: "img/perks_man/Thanatophobia.png" },
    { name: "Зов Медсестры", icon: "img/perks_man/ANursesCalling.png" },
    { name: "Стридор", icon: "img/perks_man/Stridor.png" },
    { name: "Порча: Игра Для Двоих", icon: "img/perks_man/HexTwoCanPlay.png" },
    { name: "Друзья До Гроба", icon: "img/perks_man/FriendsTilTheEnd.png" },
    { name: "Батарейки В Комплекте", icon: "img/perks_man/BatteriesIncluded.png" },
    { name: "Драконья хватка", icon: "img/perks_man/DragonsGrip.png" },
    { name: "Порча: Не-смерть", icon: "img/perks_man/HexUndying.png" },
    { name: "Порча: Благоволение Крови", icon: "img/perks_man/HexBloodFavor.png" },
    { name: "Лучшая Анатомия", icon: "img/perks_man/SuperiorAnatomy.png" },
    { name: "Развитая Внимательность", icon: "img/perks_man/AwakenedAwareness.png" },
    { name: "Последний Этап", icon: "img/perks_man/Terminus.png" },
    { name: "Порча: Горькая Участь", icon: "img/perks_man/HexWretchedFate.png" },
    { name: "Алчность", icon: "img/perks_man/HumanGreed.png" },
    { name: "Владычество", icon: "img/perks_man/Dominance.png" },
    { name: "Порча: Пожирание Надежды", icon: "img/perks_man/HexDevourHope.png" },
    { name: "Порча: Погибель", icon: "img/perks_man/HexRuin.png" },
    { name: "Порча: Третья Печать", icon: "img/perks_man/HexTheThirdSeal.png" },
    { name: "Фанатение", icon: "img/perks_man/Starstruck.png" },
    { name: "Порча: Контроль Толпы", icon: "img/perks_man/HexCrowdControl.png" },
    { name: "Выхода нет", icon: "img/perks_man/NoWayOut.png" },
    { name: "Барбекю И Чили", icon: "img/perks_man/BarbecueIChili.png" },
    { name: "Нокаут", icon: "img/perks_man/KnockOut.png" },
    { name: "Гибель Франклина", icon: "img/perks_man/FranklinsDemise.png" },
    { name: "Связь С Плетением", icon: "img/perks_man/WeaveAttunement.png" },
    { name: "Безжизненное Касание", icon: "img/perks_man/LanguidTouch.png" },
    { name: "Темное Высокомерие", icon: "img/perks_man/DarkArrogance.png" },
    { name: "Скопидом", icon: "img/perks_man/Hoarder.png" },
    { name: "Притеснение", icon: "img/perks_man/Oppression.png" },
    { name: "Добивание", icon: "img/perks_man/CoupDeGrace.png" },
    { name: "Свободное", icon: "img/perks_man/Unbound.png" },
    { name: "Непредвиденное", icon: "img/perks_man/Unforeseen.png" },
    { name: "Незавершенное", icon: "img/perks_man/Undone.png" },
    { name: "Невыносимое Присутствие", icon: "img/perks_man/OverwhelmingPresence.png" },
    { name: "Слежка И Наказание", icon: "img/perks_man/MonitorIAbuse.png" },
    { name: "Перегрузка", icon: "img/perks_man/Overcharge.png" },
    { name: "Хищный Зверь", icon: "img/perks_man/BeastOfPrey.png" },
    { name: "Колыбельная Охотницы", icon: "img/perks_man/HexHuntressLullaby.png" },
    { name: "Территориальный Императив", icon: "img/perks_man/TerritorialImperative.png" },
    { name: "Преследователь-убийца", icon: "img/perks_man/LethalPursuer.png" },
    { name: "Истерия", icon: "img/perks_man/Hysteria.png" },
    { name: "Подрыв", icon: "img/perks_man/Eruption.png" },
    { name: "Кровавый Смотритель", icon: "img/perks_man/BloodWarden.png" },
    { name: "Яркое Пламя", icon: "img/perks_man/FireUp.png" },
    { name: "Помни Меня", icon: "img/perks_man/RememberMe.png" },
    { name: "Секущий Крюк: Секрет Палача", icon: "img/perks_man/ScourgeHookHangmansTrick.png" },
    { name: "Наблюдение", icon: "img/perks_man/Surveillance.png" },
    { name: "Выбор За Тобой", icon: "img/perks_man/MakeYourChoice.png" },
    { name: "Оглушительный Гром", icon: "img/perks_man/AllShakingThunder.png" },
    { name: "Секущий Крюк: Щербатый Комас", icon: "img/perks_man/ScourgeHookJaggedCompas.png" },
    { name: "Без Пощады", icon: "img/perks_man/NoQuarter.png" },
    { name: "Клоунофобия", icon: "img/perks_man/Coulrophobia.png" },
    { name: "Чертик Из Табакерки", icon: "img/perks_man/PopGoesTheWeasel.png" },
    { name: "Розыгрыш", icon: "img/perks_man/Bamboozle.png" },
    { name: "Ярость Духа", icon: "img/perks_man/SpiritFury.png" },
    { name: "Порча: Проклятая Земля", icon: "img/perks_man/HexHauntedGround.png" },
    { name: "Ненависть", icon: "img/perks_man/Rancor.png" },
    { name: "Порча: Только Отчаяние", icon: "img/perks_man/HexNothingButMisery.png" },
    { name: "Переплетенные Навсегда", icon: "img/perks_man/ForeverEntwined.png" },
    { name: "Все Несвободны", icon: "img/perks_man/NoneAreFree.png" },
    { name: "Разлад", icon: "img/perks_man/Discordance.png" },
    { name: "Безумное Упорство", icon: "img/perks_man/MadGrit.png" },
    { name: "Железная Дева", icon: "img/perks_man/IronMaiden.png" },
    { name: "Мрачные Объятья", icon: "img/perks_man/GrimEmbrace.png" },
    { name: "Секущий Крюк: Резонанс Боли", icon: "img/perks_man/ScourgeHookPainResonance.png" },
    { name: "Порча: Пентименто", icon: "img/perks_man/HexPentimento.png" },
    { name: "Секущий Крюк «Пучина Ярости»", icon: "img/perks_man/ScourgeHookFloodsOfRage.png" },
    { name: "Соленое Море", icon: "img/perks_man/CallOfBrine.png" },
    { name: "Безжалостный Шторм", icon: "img/perks_man/MercilessStorm.png" },
    { name: "Требуются Работники", icon: "img/perks_man/HelpWanted.png" },
    { name: "Фантомный Страх", icon: "img/perks_man/PhantomFear.png" },
    { name: "Неполадки", icon: "img/perks_man/Haywire.png" },
    { name: "Вмешательство Скверны", icon: "img/perks_man/CorruptIntervention.png" },
    { name: "Заразительный Ужас", icon: "img/perks_man/InfectionsFright.png" },
    { name: "Темная Преданность", icon: "img/perks_man/DarkDevotion.png" },
    { name: "Голод", icon: "img/perks_man/Ravenous.png" },
    { name: "Блуждающий Взгляд", icon: "img/perks_man/WanderingEye.png" },
    { name: "Порча: Предвестие Рока", icon: "img/perks_man/HexOvertureOfDoom.png" },
    { name: "Растворение", icon: "img/perks_man/Dissolution.png" },
    { name: "Явление мрака", icon: "img/perks_man/DarknessRevealed.png" },
    { name: "Тлетворное касание", icon: "img/perks_man/SepticTouch.png" },
    { name: "Чуткий Слух", icon: "img/perks_man/ImAllEars.png" },
    { name: "Пугающая Тряска", icon: "img/perks_man/ThrillingTremors.png" },
    { name: "Скрытная Погоня", icon: "img/perks_man/FurtiveChase.png" },
    { name: "Перевести Часы Назад", icon: "img/perks_man/TurnBackTheClock.png" },
    { name: "Секретный Проект", icon: "img/perks_man/SecretProject.png" },
    { name: "Порча: Разум Улья", icon: "img/perks_man/HexHiveMing.png" },
    { name: "Выброс", icon: "img/perks_man/Surge.png" },
    { name: "Разрушитель Разума", icon: "img/perks_man/Mindbreaker.png" },
    { name: "Жестокая Изоляция", icon: "img/perks_man/CruelLimits.png" },
    { name: "Им Не Укрыться", icon: "img/perks_man/NowhereToHide.png" },
    { name: "Порча: Лик Мрака", icon: "img/perks_man/HexFaceTheDarkness.png" },
    { name: "Свирепая Гордыня", icon: "img/perks_man/Hubris.png" },
    { name: "Порча: Смертельный Испуг", icon: "img/perks_man/HexScaredToDeath.png" },
    { name: "Безмолвная Тень", icon: "img/perks_man/SilentShadow.png" },
    { name: "Неистовство", icon: "img/perks_man/Rampage.png" },
    { name: "Догонялки", icon: "img/perks_man/GameAfoot.png" },
    { name: "Бац!", icon: "img/perks_man/Thwack!.png" },
    { name: "Рычаг Влияния", icon: "img/perks_man/Leverage.png" },
    { name: "Знаток Техники", icon: "img/perks_man/Gearhead.png" },
    { name: "Аварийная Кнопка", icon: "img/perks_man/DeadMansSwitch.png" },
    { name: "Порча: Кара", icon: "img/perks_man/HexRetribution.png" },
    { name: "Тактика Зансин", icon: "img/perks_man/ZanshinTactics.png" },
    { name: "Отзвук Крови", icon: "img/perks_man/BloodEcho.png" },
    { name: "Возмездие", icon: "img/perks_man/Nemesis.png" },
    { name: "Генетические Ограничения", icon: "img/perks_man/GeneticLimits.png" },
    { name: "Вынужденная Нерешительность", icon: "img/perks_man/ForcedHesitation.png" },
    { name: "Машинное Обучение", icon: "img/perks_man/MachineLearning.png" },
    { name: "Принудительная Мера", icon: "img/perks_man/ForcedPenance.png" },
    { name: "Тропа Терзаний", icon: "img/perks_man/TrailOfTorment.png" },
    { name: "Смертельные Узы", icon: "img/perks_man/Deatbound.png" },
    { name: "Совершенное Оружие", icon: "img/perks_man/UltimateWeapon.png" },
    { name: "Быстрая Жестокость", icon: "img/perks_man/RapidBrutality.png" },
    { name: "Инстинкт Чужого", icon: "img/perks_man/AlienInstinct.png" }
];

let isSpinning = false;

// --- ЛОГИКА ПУЛА И МОДАЛЬНОГО ОКНА ---

// Обновляет текст счетчика "Пул: Х/У"
function updatePoolCounter() {
    const selectedCount = killersList.filter(k => k.selected).length;
    const counterElement = document.getElementById("pool-counter-text");
    if (counterElement) {
        counterElement.innerText = `Пул: ${selectedCount}/${killersList.length}`;
    }
}

// Отрисовывает сетку маньяков в модальном окне
function renderModal() {
    const grid = document.getElementById("modal-char-grid");
    if (!grid) return;
    grid.innerHTML = "";
    
    killersList.forEach((killer, index) => {
        const charDiv = document.createElement("div");
        charDiv.className = `char-option ${killer.selected ? '' : 'disabled'}`;
        charDiv.onclick = () => toggleKiller(index, charDiv);
        
        charDiv.innerHTML = `
            <div class="icon-frame">
                <img src="${killer.icon}" alt="${killer.name}">
            </div>
            <span class="label">${killer.name}</span>
        `;
        grid.appendChild(charDiv);
    });
}

// Переключение маньяка в пуле при клике на его портрет
function toggleKiller(index, element) {
    killersList[index].selected = !killersList[index].selected;
    
    if (killersList[index].selected) {
        element.classList.remove("disabled");
    } else {
        element.classList.add("disabled");
    }
    updatePoolCounter();
}

function openPoolModal() {
    document.getElementById("poolModal").style.display = "flex";
    renderModal();
}

function closePoolModal() {
    document.getElementById("poolModal").style.display = "none";
}

// --- КНОПКИ ВЫБРАТЬ ВСЕХ И СБРОСИТЬ ---

// Выбрать абсолютно всех маньяков
function selectAllKillers() {
    killersList.forEach(killer => {
        killer.selected = true;
    });
    renderModal();
    updatePoolCounter();
}

// Сброс выбора к исходным значениям (тех, у кого по умолчанию selected: true)
function resetKillersPool() {
    killersList.forEach((killer, index) => {
        killer.selected = initialSelectedStates[index];
    });
    renderModal();
    updatePoolCounter();
}

// Инициализация событий
document.addEventListener("DOMContentLoaded", () => {
    updatePoolCounter();

    const selectAllBtn = document.getElementById("selectAllBtn");
    const resetPoolBtn = document.getElementById("resetPoolBtn");

    if (selectAllBtn) {
        selectAllBtn.addEventListener("click", selectAllKillers);
    }

    if (resetPoolBtn) {
        resetPoolBtn.addEventListener("click", resetKillersPool);
    }
});

// --- ЛОГИКА РУЛЕТКИ ---
function spinKillerRoulette() {
    if (isSpinning) return;
    
    const activePool = killersList.filter(k => k.selected);
    
    if (activePool.length === 0) {
        alert("Вы не выбрали маньяков в пуле!");
        return;
    }

    isSpinning = true;
    let spinCount = 0;
    const maxSpins = 25;
    const spinIntervalTime = 150;
    
    const spinInterval = setInterval(() => {
        const randomKiller = activePool[Math.floor(Math.random() * activePool.length)];
        document.getElementById("killer-img").src = randomKiller.icon;
        document.getElementById("killer-name").innerText = randomKiller.name;

        if (randomKiller.addons && randomKiller.addons.length >= 2) {
            let shuffledAddons = [...randomKiller.addons].sort(() => 0.5 - Math.random());
            document.getElementById("addon0-img").src = shuffledAddons[0].icon;
            document.getElementById("addon0-name").innerText = shuffledAddons[0].name;
            document.getElementById("addon1-img").src = shuffledAddons[1].icon;
            document.getElementById("addon1-name").innerText = shuffledAddons[1].name;
        }

        let shuffledPerks = [...killerPerksList].sort(() => 0.5 - Math.random());
        for (let j = 0; j < 4; j++) {
            document.getElementById(`perk-img-${j}`).src = shuffledPerks[j].icon;
            document.getElementById(`perk-name-${j}`).innerText = shuffledPerks[j].name;
        }

        spinCount++;
        if (spinCount >= maxSpins) {
            clearInterval(spinInterval);
            isSpinning = false;
        }
    }, spinIntervalTime);
}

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