const romanticPhrases = [
    "أحبك يا أغلى ما عندي",
    "إنتِ حياتي ونور عيني",
    "أجمل لحظاتي معاكِ",
    "يا سر سعادتي",
    "كل نبضة في قلبي تقول اسمك",
    "إسراء.. يا ملكة قلبي",
    "معاكِ الدنيا أحلى",
    "وجودك بجانبي هو كل ما أريد",
    "أحبك فوق الحب حباً",
    "أنتِ النجمة التي تضيء ليلي",
    "يا أغلى من روحي",
    "عشقك في دمي"
];

const particles = ['❤️', '💖', '🌸', '🌹', '✨', '🎈'];

const giftContainer = document.getElementById('gift-container');
const pullRibbon = document.getElementById('pull-ribbon');
const giftLid = document.getElementById('gift-lid');
const contentContainer = document.getElementById('content-container');
const bgEffects = document.getElementById('bg-effects');
const bgMusic = document.getElementById('bg-music');
const headline = document.getElementById('headline');
const mainText = document.getElementById('main-text');
const musicToggle = document.getElementById('music-toggle');

let isDragging = false;
let startY = 0;
let pullDistance = 0;
const threshold = 150;
let opened = false;

// Music Handle
musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.classList.add('playing');
        musicToggle.innerText = '⏸️';
    } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.innerText = '🎵';
    }
});

// 1. Interaction: Click/Move creates floating text
document.body.addEventListener('mousedown', (e) => {
    if (!opened) createFloatingText(e.clientX, e.clientY);
});

// For touch devices
document.body.addEventListener('touchstart', (e) => {
    if (!opened) createFloatingText(e.touches[0].clientX, e.touches[0].clientY);
});

function createFloatingText(x, y) {
    const text = document.createElement('div');
    text.className = 'floating-text';
    text.innerText = romanticPhrases[Math.floor(Math.random() * romanticPhrases.length)];
    text.style.left = x + 'px';
    text.style.top = y + 'px';
    document.body.appendChild(text);

    setTimeout(() => text.remove(), 2000);
}

// 2. Ribbon Pulling Logic
pullRibbon.addEventListener('mousedown', startPull);
window.addEventListener('mousemove', pull);
window.addEventListener('mouseup', stopPull);

pullRibbon.addEventListener('touchstart', (e) => startPull(e.touches[0]));
window.addEventListener('touchmove', (e) => pull(e.touches[0]));
window.addEventListener('touchend', stopPull);

function startPull(e) {
    if (opened) return;
    isDragging = true;
    startY = e.clientY;
    pullRibbon.style.transition = 'none';
}

function pull(e) {
    if (!isDragging || opened) return;
    const currentY = e.clientY;
    pullDistance = Math.max(0, startY - currentY);

    // Scale movement for subtle feel
    const visualPull = Math.min(pullDistance, threshold);
    pullRibbon.style.transform = `translateX(-50%) translateY(-${visualPull}px)`;

    // Add visual feedback to the lid
    const lidLift = (visualPull / threshold) * 20;
    giftLid.style.transform = `translateX(-50%) translateY(-${lidLift}px)`;

    // Slight shake effect as it nears being opened
    if (pullDistance > threshold * 0.7) {
        giftContainer.style.transform = `rotate(${Math.sin(Date.now() / 50) * 2}deg)`;
    }

    if (pullDistance > threshold) {
        openGift();
    }
}

function stopPull() {
    if (opened) return;
    isDragging = false;
    if (pullDistance <= threshold) {
        pullRibbon.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        pullRibbon.style.transform = 'translateX(-50%) translateY(0)';
    }
}

// 3. Opening the Gift
function openGift() {
    if (opened) return;
    opened = true;
    isDragging = false;

    // Remove ribbon and move lid
    pullRibbon.style.opacity = '0';
    setTimeout(() => pullRibbon.remove(), 500);

    giftLid.style.transform = 'translateX(-50%) translateY(-400px) rotate(-20deg)';
    giftLid.style.opacity = '0';

    // Fireworks/Particles
    spawnBurst();

    // Play music
    bgMusic.play().then(() => {
        musicToggle.classList.add('playing');
        musicToggle.innerText = '⏸️';
    }).catch(err => console.log("Auto-play blocked, playing on interaction."));

    // Transition to content
    setTimeout(() => {
        giftContainer.style.transform = 'scale(0)';
        setTimeout(() => {
            giftContainer.style.display = 'none';
            showMessage();
        }, 500);
    }, 1000);
}

function spawnBurst() {
    for (let i = 0; i < 100; i++) {
        setTimeout(() => createParticle(), i * 20);
    }
}

function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.innerText = particles[Math.floor(Math.random() * particles.length)];
    p.style.fontSize = (Math.random() * 20 + 20) + 'px';
    p.style.left = (Math.random() * 100) + 'vw';
    p.style.bottom = '-50px';
    p.style.animation = `floatUp ${Math.random() * 3 + 3}s linear forwards`;
    bgEffects.appendChild(p);

    // Add some glitter
    if (Math.random() > 0.5) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        p.appendChild(sparkle);
    }

    setTimeout(() => p.remove(), 6000);
}

// 4. Show Message for Esraa
function showMessage() {
    contentContainer.classList.add('revealed');

    const hText = "إلى حبيبتي " + "إسراء " + "❤️";
    const mText = "أنتِ لستِ فقط حبيبتي، بل أنتِ العالم بأسره بالنسبة لي. عَيناكِ هما مَوطني، وابتسامتُكِ هي بَوصلتي. كل يوم يمرّ بجانبك أشكر القدر لأنه جمعني بكِ. " +
        "أنتِ أجمل شخص رأتهُ عيناي، ليس فقط بملامحكِ الفاتنة، بل بروحكِ الطيبة وقلبكِ الذي لا يعرف إلا الحب. " +
        "أعدكِ أن أظل أحبك، وأرعاكِ، وأحميكِ للأبد. أنتِ ملكتي، وأنا ممتن لكل لحظة أقضيها معكِ. " +
        "أحبكِ جداً يا إسراء.";

    typeWriter(headline, hText, 100, () => {
        typeWriter(mainText, mText, 50);
    });

    // Keep particles spawning occasionally
    setInterval(createParticle, 500);
}

function typeWriter(element, text, speed, callback) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

// Add some interaction when moving mouse in background
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createParticleAt(e.clientX, e.clientY);
    }
});

function createParticleAt(x, y) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.innerText = particles[Math.floor(Math.random() * particles.length)];
    p.style.fontSize = '20px';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.animation = `fadeUp 2s forwards`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2000);
}
