/* --- Configuration --- */
const playlist = [
    // Original Songs
    { title: "Ben&Ben - Bibingka", file: "assets/bibingka.mp3" },
    { title: "ABS-CBN - Star ng Pasko", file: "assets/starngpasko.mp3" },
    
    // Corrections
    { title: "All Star Artists - Perfect Christmas", file: "assets/perfectchristmas.mp3" },
    { title: "Taylor Swift - Last Christmas", file: "assets/lastxmas.mp3" },
    { title: "Glee Cast - Mary's Boy Child", file: "assets/maryslittle.mp3" },

    // New Additions
    { title: "Keiko Necesario - Baby, Merry Christmas", file: "assets/babymerryxmas.mp3" },
    { title: "NOBITA - Tayong Dalawa Sa Pasko", file: "assets/tayongdalawa.mp3" }
];

/* --- FLIRTY & WITTY MESSAGE BANKS --- */

const redMessages = [
    "Send loc. I'm on my way to your heart. 📍",
    "Pagmamahal na lang kulang sa'yo. Apply na ba ako? 😉",
    "You melt my heart like snow in Pinas. (Wait, wala palang snow).",
    "Gusto mo gift? Tumingin ka sa salamin. Boom.",
    "My wish list? Just you. And maybe some lechon.",
    "Sana hindi lang holiday ang Merry, sana tayo rin. ❤️",
    "Warm hugs? I got you. Lifetime subscription 'to.",
    "Pasko na, tayo na lang kaya? Sayang outfit natin.",
    "You are loved more than you know. (Yes, ikaw nga!)",
    "Ang lamig no? Need mo ba ng human jacket? 🧥",
    "Spread love like mayonnaise on a sandwich.",
    "Cherish every moment... especially pag kasama ako.",
    "Naughty or Nice? Depende kung sino nagtatanong. 😏",
    "May your heart be full (and your stomach too).",
    "Sending you a kiss under the mistletoe. 😘",
    "Love language ko? Quality time... sa may aircon.",
    "You're the marshmallows to my hot cocoa.",
    "Sana masaya ka. If hindi, chat mo 'ko.",
    "Are you a Christmas star? Kasi you guide me pauwi.",
    "Sending virtual holding hands. 🤝"
];

const goldMessages = [
    "Mayaman ka na sa pagmamahal, pero sana sa bulsa din! 💰",
    "Manifesting: Ikaw ang premyo sa raffle.",
    "Valid for one (1) date with me. Non-refundable. 😉",
    "Sana manalo ka sa lotto. Balato ha!",
    "Investment tip: Invest in me. High returns 'to. 📈",
    "May your bank account be as extra as you are.",
    "Claiming financial freedom (and unli milk tea) for you!",
    "Wishing you prosperity... pambili ng skincare.",
    "Here's to making money moves! Boss baby!",
    "A promotion is coming. I feel it in my bones.",
    "May your wallet be heavy and your heart be light.",
    "New year, new opportunities to be rich. 💅",
    "Success looks good on you. Yieee.",
    "Don't forget the little people pag rich kid ka na.",
    "Your future is brighter than my phone brightness at 3am.",
    "Wishing you wealth... para ilibre mo ako.",
    "Hoping your 13th month pay lasts until Feb.",
    "Attracting abundance and good vibes only.",
    "You're a gem. Literally priceless.",
    "Fortune favors the bold (and the cute)."
];

const greenMessages = [
    "Peace of mind, or piece of me? 🤔",
    "Chill ka lang. You're doing great, sweetie.",
    "Breathe in. Breathe out. Now smile. 😊",
    "Wishing you serenity (and clear skin) this 2026.",
    "Prioritize your peace. Block mo na siya. JK.",
    "Health is wealth. Eat your veggies (sometimes). 🥦",
    "Take a break. You deserve a nap.",
    "May your sleep be long and your eyebags be gone.",
    "Good health and strong immunity para sa gala.",
    "Relax. The universe has your back.",
    "Sending healing vibes to your tired soul.",
    "Nurture yourself. You can't pour from an empty cup.",
    "Sana masarap tulog mo mamaya. Dream of me. 💤",
    "No stress allowed this zone. Good vibes lang.",
    "May your mind be clear like Boracay waters.",
    "Stay hydrated. You're too cute to be thirsty.",
    "Inner peace > Everything else.",
    "Enjoy the stillness. Wag puro cellphone.",
    "Wishing you energy to slay the day.",
    "Protect your energy. Mahal ang therapy."
];

// Random Tree Messages (General Humor/Vibes)
const treeMessages = [
    "Sana all may jowa this Christmas. 🥶",
    "All I want for Christmas is U... and maybe G-Cash.",
    "Main character energy ka today. ✨",
    "Santa said you're on the naughty list... 😉",
    "Cold weather = Cuddle weather. (If only) 🫢",
    "Lowkey, you're the best gift. No cap.",
    "Merry Christmas! Wag na marupok next year, please.",
    "Rizz level: Santa Claus.",
    "Diet starts tomorrow... or next year. 🍗",
    "Pasko na, single pa rin? Okay lang yan, ganda/pogi mo naman.",
    "Slay the holidays, bestie.",
    "Santa called, he wants his cookie back.",
    "Manifesting: Peace, Love, and a GPU.",
    "New Year, New Me? We know the truth. 😂",
    "Pagkain lang habol ko sa reunion, tbh.",
    "You light up the room like a parul. 💡",
    "Christmas calories don't count. Science 'yan.",
    "Baby it's cold outside... wear a jacket.",
    "Wish ko hindi tanungin 'kailan ka mag-aasawa'.",
    "Ang Pasko ay pag-ibig... at pera.",
    "You're the star of my Pasko. ⭐",
    "Don't let stress dim your sparkle.",
    "Dasurv mo ang masayang Pasko.",
    "Exchange gifts? Ako sa'yo, ikaw sa'kin. Deal?",
    "Hoping for a plot twist this holiday.",
    "Mag-ingay para sa 13th month pay!",
    "Keep calm and wait for Santa.",
    "Sana masarap ulam mo palagi.",
    "Ho Ho Ho! Merry Christmas!",
    "Love you more than hamonado.",
    "Wag kalimutan mag-thank you kay Lord.",
    "Enjoy the little things (like lumpia).",
    "Santa is watching, act natural.",
    "Merry Christmas ya filthy animal.",
    "Simulan na ang caroling!",
    "Refresh for more messages! (Magic 'to). ✨"
];


let currentSongIndex = 0;
let isPlaying = false;
let tapCount = 0;
let treeGrown = false;
const audioPlayer = new Audio();
const revealSound = new Audio('assets/reveal.mp3'); 

document.addEventListener('DOMContentLoaded', () => {
    createSnow();
    loadSong(currentSongIndex);
    
    const clickZone = document.getElementById('click-zone');
    if(clickZone) {
        clickZone.addEventListener('click', growTree);
    }
});

/* --- Tree Mechanics --- */
function growTree() {
    if (treeGrown) return;

    tapCount++;
    const tree = document.getElementById('tree');
    const instruction = document.getElementById('instruction');
    
    const scale = Math.min(tapCount / 8, 1);
    tree.style.transform = `scale(${scale})`;

    instruction.innerText = "Keep tapping! ❄️";

    if (tapCount >= 8) {
        treeGrown = true;
        instruction.innerText = "Open a gift or click the tree!";
        document.getElementById('presents').classList.remove('hidden');
        document.getElementById('click-zone').style.display = 'none';
        
        // Auto play music when tree is fully grown
        playMusic();
        
        // --- TRIGGER CONFETTI HERE ---
        launchConfetti();

        // Add click listener to the grown tree for random messages
        tree.addEventListener('click', () => {
            showModal("Random Vibe", treeMessages[Math.floor(Math.random() * treeMessages.length)]);
        });
    }
}

/* --- Confetti Effect Function --- */
function launchConfetti() {
    // Vibrant holiday colors
    const colors = ['#ff0000', '#00ff00', '#ffd700', '#ffffff', '#00ffff', '#ff00ff'];
    const particleCount = 150; // How many confetti pieces

    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.classList.add('confetti');
        
        // Randomize color
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Calculate random destination variables for CSS explosion
        // Spread widely across the screen
        const x = (Math.random() - 0.5) * window.innerWidth * 1.2; 
        // Mostly explode upwards and outwards
        const y = (Math.random() - 1.2) * window.innerHeight * 0.8; 
        const rot = Math.random() * 360 * 3; // Lots of rotation

        // Set CSS variables so keyframes can use them
        p.style.setProperty('--x', `${x}px`);
        p.style.setProperty('--y', `${y}px`);
        p.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(p);

        // Cleanup particles after animation ends
        setTimeout(() => {
            p.remove();
        }, 2600);
    }
}

/* --- Gift Logic --- */
function openGift(id) {
    let title = "";
    let msg = "";
    let messageArray = [];

    if (id === 1) {
        title = "Red Gift 🎁";
        messageArray = redMessages;
    } else if (id === 2) {
        title = "Gold Gift 💰";
        messageArray = goldMessages;
    } else if (id === 3) {
        title = "Green Gift 🌿";
        messageArray = greenMessages;
    }

    if (messageArray.length > 0) {
        msg = messageArray[Math.floor(Math.random() * messageArray.length)];
    }

    showModal(title, msg);
}

/* --- Modal & Audio Ducking Logic --- */
function showModal(title, msg) {
    revealSound.currentTime = 0;
    revealSound.play().catch(e => {});

    if(isPlaying) {
        audioPlayer.volume = 0.6;
    }

    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-msg').innerText = msg;
    document.getElementById('modal').classList.add('active');
}

function closeModal() {
    if(isPlaying) {
        audioPlayer.volume = 1.0;
    }
    document.getElementById('modal').classList.remove('active');
}

/* --- Music Player --- */
function loadSong(index) {
    audioPlayer.src = playlist[index].file;
    document.getElementById('song-title').innerText = playlist[index].title;
    audioPlayer.onended = nextSong;
}

function playMusic() {
    audioPlayer.play().catch(error => console.log("Click to play"));
    isPlaying = true;
    audioPlayer.volume = 1.0;
    updatePlayerUI();
}

function togglePlay() {
    if (isPlaying) {
        audioPlayer.pause();
    } else {
        audioPlayer.play();
    }
    isPlaying = !isPlaying;
    updatePlayerUI();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(currentSongIndex);
    if(isPlaying) audioPlayer.play();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    loadSong(currentSongIndex);
    if(isPlaying) audioPlayer.play();
}

function updatePlayerUI() {
    const btn = document.getElementById('play-btn');
    const disk = document.getElementById('disk-visual');
    if (isPlaying) {
        btn.innerHTML = "❚❚";
        disk.classList.remove('paused');
    } else {
        btn.innerHTML = "▶";
        disk.classList.add('paused');
    }
}

/* --- Snow Effect --- */
function createSnow() {
    const container = document.getElementById('snow-container');
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `@keyframes fall { to { transform: translateY(100vh); } }`;
    document.head.appendChild(styleSheet);

    for (let i = 0; i < 50; i++) {
        const flake = document.createElement('div');
        flake.style.position = 'absolute';
        flake.style.background = 'white';
        flake.style.borderRadius = '50%';
        flake.style.opacity = Math.random();
        flake.style.width = Math.random() * 5 + 3 + 'px';
        flake.style.height = flake.style.width;
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.top = -10 + 'px';
        flake.style.animation = `fall ${Math.random() * 5 + 3}s linear infinite`;
        container.appendChild(flake);
    }
}