// JavaScript for Advent Calendar

// --- Config Data ---
const adventData = [
    {
        day: 1,
        dateStr: "2025-12-24", // YYYY-MM-DD
        title: "Día 1: Primer Regalito",
        message: "Mi Gabi hermosa preciosa bonita, amor de mi vida y luz de mi ser. Este es el primer regalito para ti en este día, es un pequeño pin que espero que te guste mucho. Una vez me dijiste que te gustaba mientras los mirabamos lol. Te amo decembrinamente. ABRE EL BONUS TAMBIÉN",
        link: "", // No button link needed if we have embed
        embedCode: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/2upHYVNdcEuk7pnTPsPfDN?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
        icon: "🎄",
        linkText: ""
    },
    {
        day: 2,
        dateStr: "2025-12-25",
        title: "Dia 2: Un buen día para comer una rica Galak",
        message: "Feliz navidad oficialmente mi amorcito hermosaa, para hoy tenemos una rica galak y otros chocolaticos que tambien sé que te gustan, solo no te los comas todos hoy 😨 ",
        link: "https://giphy.com/gifs/cat-christmas-cute-3oriO6qJiXajN0TyDu",
        icon: "🎅",
        linkText: "Ver GIF Tierno"
    },
    {
        day: 3,
        dateStr: "2025-12-26",
        title: "Día 3: Recordatorio de tu infinita belleza",
        message: "¿Sabías que me encantas? Solo quería recordártelo hoy, pero quiero que sepas que siempre mientras esté vivo lo haré, mi preciosita. ❤️",
        link: "", // No button link needed if we have embed
        embedCode: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/2BWao7MNRld2ucMxswvxaU?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
        icon: "🥰",
        linkText: ""
    },
    {
        day: 4,
        dateStr: "2025-12-27",
        title: "Día 4: Una Sonrisa",
        message: "Un video MUY bueno, pero tambien muy random quizás jojojo, que me dió muchísima risa, espero que a ti tambien, te amo mucho, disfrutalo mientras comes Takis",
        link: "", // No button link needed if we have embed
        embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/gcORebuL2v4?si=2FAP7GugKo3yyIiy&amp;start=472" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        icon: "🔥",
        linkText: "Ver Video exótico"
    },
    {
        day: 5,
        dateStr: "2025-12-28",
        title: "Día 5: Día de los Inocentes",
        message: "Para este día quiero que cierres los ojos y recuerdes que el año pasado salimos con el Kevin y fue muy chistoso y random, te acuerdas?, Arcoiris 🌈 en el asfalto day",
        link: "https://youtu.be/dQw4w9WgXcQ?si=6JMH6otvgAN60oiA",
        icon: "🤡",
        linkText: "Video de ese día"
    },
    {
        day: 6,
        dateStr: "2025-12-29",
        title: "Día 6: Casi casi...",
        message: "Ya casi se acaba el año. Que locura estar contigo mi vida, gracias y mil gracias por todo, te amo tanto. Aquí, nuestra primera canción...",
        link: "", // No button link needed if we have embed
        embedCode: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/5rGphVLnbPdyBQ5X3rjb2X?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
        icon: "✨",
        linkText: "Nuestra primera canción ..."
    },
    {
        day: 7,
        dateStr: "2025-12-30",
        title: "Día 7: Penúltimo Día",
        message: "Mañana se acaba el año monamur, es hora de recordar las cosas lindas que vivimos juntos este año, que la verdad fueron muchas, amo que seas mi mujer y yo poder ser tu hombre, recuerdalo mientras te comes unos deliciosos marshmallows",
        link: "", // No button link needed if we have embed
        embedCode: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/4J2HQow52pFt9olOHnYTbk?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
        icon: "🍡",
        linkText: ""
    },
    {
        day: 8,
        dateStr: "2025-12-31",
        title: "Día 8: ¡Feliz Año Nuevo!",
        message: "Mi vida, hoy como último día del año quiero decirte mis últimas palabras (del año ajsnjasn). Quiero empezar por agradecer cada vez que me diste felicidad y amor, pienso en ti de cada forma posible, cada escenario fantástico me lo imagino contigo, y pasar otro año entero contigo es como un sueño del que jamás quiero despertar, tú eres mi paraíso, tú eres todo lo que algún día pude desear para mi vida, me imagino un futuro lleno de cosas por delante junto a ti, y eso es todo lo que necesito, te amo, te amo, te amo",
        link: "", // No button link needed if we have embed
        embedCode: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/426kUsOMW5p2VWEVNu5BxF?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
        icon: "🎆",
        linkText: ""
    },
    {
        day: 9,
        dateStr: "2026-01-01",
        title: "🎉 ¡YA ES 2026! 🎉",
        message: "Primer día de otro año juntos amor, espero que en este año lleguen cosas maravillosas para ambos, te deseo todo lo mejor mi vida hermosa, gracias por amarme de la forma en la que me amas, quiero seguir sintiendo tu amor el resto del año y el resto de mi vida, me hacer sentir vivo.",
        link: "",
        embedCode: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/7ijipCHwLo0ZoABNxm2qp6?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
        icon: "✨",
        linkText: ""
    }
];

const bonusData = {
    title: "🎁 BONUS 🎁",
    message: "Esta es un muy pequeño detalle y es una pequeña invitación a un café o a una cena, cuando quieras, puede ser hoy mismo porque te amo",
    link: "", // No button link needed if we have embed
    embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/1S4WRaSyfZM?si=iMJ7GH3OdW8tyUaz" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
    icon: "💝",
    linkText: "Video navideño"
};

// --- Time & Logic ---

function getColombiaTime() {
    return new Date().toLocaleString("en-US", { timeZone: "America/Bogota" });
}

function initCalendar() {
    const grid = document.getElementById('calendar-grid');
    const nowStr = getColombiaTime();
    const now = new Date(nowStr);

    // Normalize today to Midnight for date comparison
    const todayStr = now.toISOString().split('T')[0];

    // We need to parse strict dates because 'new Date("2025-12-25")' is UTC, 
    // but 'now' is constructed from locale string which might be local time values.
    // Safe approach: Parse dateStr as local time parts.

    adventData.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.id = `day-${item.day}`;

        // Parse item date
        // targetDate is Midnight Colombia time of that day
        const targetDate = new Date(item.dateStr + "T00:00:00");
        // We will adjust the targetDate to be treated as Colombia Time.
        // Actually, easiest comparison:
        // Current Colombia Time vs Target Date String

        // Simple string comparison for "Is it unlocked yet?" (Day level)
        // Ensure accurate comparison:
        // Get YYYY-MM-DD of 'now' (Colombia)
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const colombiaDateYMD = `${year}-${month}-${day}`;

        const isUnlocked = colombiaDateYMD >= item.dateStr;

        if (!isUnlocked) {
            card.classList.add('locked');
            card.onclick = () => alert("¡No hagas trampa! 🤫 Espera a que la cuenta termine.");
            card.innerHTML = `
                <div class="day-number">${item.day}</div>
                <div class="locked-icon">🔒</div>
                <div class="day-label" id="timer-${item.day}">Calculando...</div>
            `;

            // Start Countdown for this specific card
            startCountdown(item.dateStr, `timer-${item.day}`);

        } else {
            card.classList.add('unlocked');
            card.onclick = () => openModal(index);
            card.innerHTML = `
                <div class="day-number">${item.day}</div>
                <div class="day-label">¡Abrir!</div>
            `;
        }
        grid.appendChild(card);
    });

    document.querySelector('.bonus-container').classList.remove('hidden');
}

function startCountdown(dateTargetStr, elementId) {
    // Target is 00:00:00 Colombia Time on that date
    // We treat the date string as ISO, but we really want it relative to Colombia.
    // Let's assume the browser is running anywhere, so we must calculate difference carefully.

    const updateTimer = () => {
        const el = document.getElementById(elementId);
        if (!el) return;

        const now = new Date();
        // Convert now to Colombia Time millis
        // Offset of Colombia is UTC-5
        // current UTC time
        const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
        const colombiaTime = utcTime + (-5 * 3600000);

        // Target time construction
        // Create a date object for the target string at 00:00:00 UTC - 5 hours?
        // Actually easiest is:
        const targetDate = new Date(dateTargetStr + "T00:00:00-05:00");
        const targetTime = targetDate.getTime();

        const diff = targetTime - colombiaTime;

        if (diff <= 0) {
            el.innerText = "¡Ya casi!";
            // Optional: Reload page automatically to unlock?
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000); // Add seconds for more life

        if (days > 0) {
            el.innerText = `${days}d ${hours}h`;
        } else {
            el.innerText = `${hours}h ${minutes}m ${seconds}s`;
        }
    };

    updateTimer(); // Initial call
    setInterval(updateTimer, 1000);
}

// --- Modal Logic ---
const modal = document.getElementById('christmas-modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalLink = document.getElementById('modal-link');
const modalDecor = document.getElementById('modal-decor');
// We need a container for custom embeds
const modalBody = document.getElementById('modal-body');

// Check if embed container exists, if not create it dynamically or just append
let embedContainer = document.getElementById('modal-embed-container');
if (!embedContainer) {
    embedContainer = document.createElement('div');
    embedContainer.id = 'modal-embed-container';
    embedContainer.style.marginTop = '1rem';
    // Insert after message
    modalMessage.parentNode.insertBefore(embedContainer, modalLink);
}

function openModal(index) {
    let data;
    if (index === 'bonus') {
        data = bonusData;
    } else {
        data = adventData[index];
    }

    modalTitle.innerText = data.title;
    modalMessage.innerText = data.message;
    modalDecor.innerText = data.icon;

    // Reset contents
    modalLink.classList.add('hidden');
    embedContainer.innerHTML = '';

    if (data.embedCode) {
        embedContainer.innerHTML = data.embedCode;
    }

    if (data.link) {
        modalLink.href = data.link;
        modalLink.innerText = data.linkText || "Ver Sorpresa";
        modalLink.classList.remove('hidden');
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('visible');
    }, 10);

    createConfetti();
}

function closeModal() {
    modal.classList.remove('visible');
    // Stop iframes/videos when closing
    setTimeout(() => {
        modal.classList.add('hidden');
        embedContainer.innerHTML = '';
    }, 300);
}

window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}

// --- Snow Effect ---
function createSnow() {
    const snowContainer = document.getElementById('snow-container');
    const snowflakeCount = 50;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerText = '❄';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';

        snowContainer.appendChild(snowflake);
    }
}

function createConfetti() {
    console.log("Confetti burst! 🎉");
}

document.addEventListener("DOMContentLoaded", () => {
    initCalendar();
    createSnow();
});
