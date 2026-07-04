const introMsg = "Malak, I wanted to build this beautiful interactive universe just for us. It's filled with fun questions, memories, and little secrets. Ready to unlock everything? Let's go! 🤍";
let introIndex = 0;

function start() {
    playSound('pop');
    document.getElementById('overlay').remove();
    document.getElementById('main').classList.remove('hide');
    
    // Play background music from 1:50
    const audio = document.getElementById('bgMusic');
    audio.currentTime = 110; 
    audio.play().catch(err => console.log("Music play queued."));

    startHearts();
    typeIntro();
}

function typeIntro() {
    if (introIndex < introMsg.length) {
        document.getElementById('text').textContent += introMsg[introIndex++];
        setTimeout(typeIntro, 35);
    } else {
        document.getElementById('startQuizBtn').classList.remove('hide');
    }
}

function nextQuestion(num) {
    if (num === 1) {
        document.getElementById('introCard').classList.add('hide');
    } else {
        document.getElementById('q' + (num - 1)).classList.add('hide');
    }
    document.getElementById('q' + num).classList.remove('hide');
}

// Sparkle Effect and sound for correct/cute answers
function triggerCorrect(cardId, nextNum) {
    playSound('pop');
    const card = document.getElementById(cardId);
    
    for(let k=0; k<10; k++) {
        setTimeout(spawnSingleHeart, k * 50);
    }

    setTimeout(() => {
        nextQuestion(nextNum);
    }, 400);
}

function triggerSpecial(cardId, nextNum) {
    playSound('sparkle');
    const card = document.getElementById(cardId);
    card.classList.add('flash-sparkle');
    
    // Mega heart burst
    for(let k=0; k<25; k++) {
        setTimeout(spawnSingleHeart, k * 40);
    }

    setTimeout(() => {
        card.classList.remove('flash-sparkle');
        nextQuestion(nextNum);
    }, 1200);
}

// Love meter with continuous audio blips
function fillLoveMeter() {
    playSound('sparkle');
    document.querySelector('#q2 .btn-group-vertical').classList.add('hide');
    const container = document.getElementById('loveMeterContainer');
    container.classList.remove('hide');
    
    const bar = document.getElementById('loveMeterBar');
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            playSound('sparkle');
            bar.textContent = "1,000,000,000% !!! 💕";
            
            setTimeout(() => {
                nextQuestion(3);
            }, 1800);
        } else {
            width++;
            if (width % 4 === 0) playSound('meter'); // Cute sound ticks during count
            bar.style.width = width + '%';
            bar.textContent = width + '%';
        }
    }, 25);
}

// Escape button for Q9
const escapeBtn = document.getElementById('escapeNoBtn');
escapeBtn.onmouseover = () => {
    playSound('pop');
    escapeBtn.style.position = 'fixed';
    const randomX = Math.random() * 70 + 15;
    const randomY = Math.random() * 70 + 15; 
    escapeBtn.style.left = randomX + '%';
    escapeBtn.style.top = randomY + '%';
};
escapeBtn.onclick = () => {
    alert("No is not an option for my queen! 👑❤️");
};

function showFinalLetter() {
    playSound('sparkle');
    document.getElementById('q10').classList.add('hide');
    document.getElementById('finalLetter').classList.remove('hide');
    
    // Intense storm of celebratory symbols
    setInterval(spawnSingleHeart, 100);
}

function spawnSingleHeart() {
    let s = document.createElement('span');
    const icons = ['❤️', '🌸', '✨', '💕', '👑', '🧸'];
    s.textContent = icons[Math.floor(Math.random() * icons.length)];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.fontSize = (16 + Math.random() * 26) + 'px';
    
    const duration = 4 + Math.random() * 3;
    s.style.animationDuration = duration + 's';
    
    document.querySelector('.hearts').appendChild(s);
    setTimeout(() => s.remove(), duration * 1000);
}

function startHearts() {
    setInterval(spawnSingleHeart, 300);
}

function checkPassword() {
    const enteredPass = document.getElementById('password').value;
    if (enteredPass.toLowerCase() === 'iloveyou') {
        // Play success chime code
        try { playSound('sparkle'); } catch(e){}
        document.getElementById('passwordScreen').style.display = 'none';
    } else {
        document.getElementById('error').textContent = 'Wrong password! Think of what we always say... 💕';
    }
}
