const sky = document.getElementById('sky');
const sun = document.getElementById('sun');
const moon = document.getElementById('moon');
const starsContainer = document.getElementById('stars');
const comet = document.getElementById('comet');
const toggleBtn = document.getElementById('toggleBtn');

const loveBtn = document.getElementById('loveBtn');
const loveMessage = document.getElementById('loveMessage');

const specialBtn = document.getElementById('specialBtn');
const specialImageContainer = document.getElementById('specialImageContainer');

/* Estado */
let isNight = false;

/* Estrellas */
for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    starsContainer.appendChild(star);
}

/* Toggle día/noche (SOLO UNO) */
toggleBtn.addEventListener('click', () => {
    isNight = !isNight;

    if (isNight) {
    sky.classList.add('night');
    toggleBtn.textContent = "☀️";

    // 🔥 FORZAR VISIBILIDAD
    specialBtn.style.display = "block";
    specialBtn.style.opacity = "1";
    specialBtn.style.pointerEvents = "auto";

    loveBtn.style.display = "none";

    loveMessage.classList.remove('showLove');
    specialImageContainer.classList.remove('show');

} else {
    sky.classList.remove('night');
    toggleBtn.textContent = "🌙";

    // ocultar todo
    specialBtn.style.display = "none";
    specialImageContainer.classList.remove('show');

    loveBtn.style.display = "block";
    loveMessage.classList.remove('showLove');
}
});

/* Mensaje amor */
loveBtn.addEventListener('click', () => {
    loveMessage.classList.remove('showLove');
    void loveMessage.offsetWidth;
    loveMessage.classList.add('showLove');
    loveBtn.style.display = 'none';
});

/* Botón especial */
specialBtn.addEventListener('click', () => {
    specialBtn.style.display = "none";
    specialImageContainer.classList.add('show');
});

/* Cometa SOLO en noche */
function launchComet() {
    comet.style.top = Math.random() * 50 + '%';
    comet.style.left = '-50px';
    comet.style.opacity = 1;

    let pos = -50;

    function move() {
        pos += 8;
        comet.style.transform = `translate(${pos}px, ${pos * 0.3}px)`;

        if (pos < window.innerWidth + 100) {
            requestAnimationFrame(move);
        } else {
            comet.style.opacity = 0;
        }
    }

    move();
}

setInterval(() => {
    if (isNight && Math.random() > 0.6) {
        launchComet();
    }
}, 5000);


const bgMusic = document.getElementById('bgMusic');

function startMusic() {
    bgMusic.volume = 0.5; // 👈 más suave
    bgMusic.currentTime = 0;

    bgMusic.play().catch(err => {
        console.log("Error al reproducir:", err);
    });

    document.removeEventListener('click', startMusic);
}

document.addEventListener('click', startMusic);