// Cosmic Journey Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    initializeSpaceCanvas();
    setupNavigationEffects();
    startAmbientAnimations();
});

// Space Facts Database
const spaceFacts = {
    mars: [
        "🔴 Mars has the largest volcano in the solar system: Olympus Mons, which is 13.6 miles high!",
        "🏜️ A day on Mars is 24 hours and 37 minutes - almost the same as Earth!",
        "❄️ Mars has polar ice caps made of water ice and frozen carbon dioxide!",
        "🌪️ Dust storms on Mars can last for months and cover the entire planet!",
        "🌙 Mars has two tiny moons: Phobos and Deimos, both captured asteroids!"
    ],
    jupiter: [
        "🪐 Jupiter is so massive that it could fit all other planets inside it!",
        "⚡ Jupiter's Great Red Spot is a storm larger than Earth that's been raging for 400+ years!",
        "🌙 Jupiter has 95 known moons, including the four largest discovered by Galileo!",
        "🛡️ Jupiter acts as a 'cosmic vacuum cleaner', protecting Earth from asteroids and comets!",
        "💨 Jupiter is made mostly of hydrogen and helium, with no solid surface!"
    ],
    galaxy: [
        "🌌 Our galaxy, the Milky Way, contains over 400 billion stars!",
        "⭐ The nearest star to our Sun is Proxima Centauri, 4.24 light-years away!",
        "🌀 The Milky Way is on a collision course with Andromeda galaxy in 4.5 billion years!",
        "🕳️ There's a supermassive black hole at the center of our galaxy called Sagittarius A*!",
        "✨ New stars are born in the Milky Way at a rate of about 7 per year!"
    ],
    home: [
        "🌍 Earth is the only known planet with life in the universe!",
        "🌊 Earth's oceans contain 97% of all the planet's water!",
        "🌡️ Earth's core is as hot as the surface of the Sun (about 6000°C)!",
        "🌙 Earth's moon is gradually moving away from us at 1.5 inches per year!",
        "🌎 Earth spins at about 1000 mph at the equator, but you can't feel it!"
    ]
};

// Journey Control Functions
function startJourney() {
    const button = document.querySelector('.launch-button');
    const spaceship = document.getElementById('spaceship');
    
    button.textContent = '🚀 Journey Started!';
    button.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
    
    // Add launch animation
    spaceship.classList.add('flying');
    
    // Reset button after 3 seconds
    setTimeout(() => {
        button.textContent = '🚀 Launch Journey';
        button.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';
        spaceship.classList.remove('flying');
    }, 3000);
    
    showRandomSpaceFact('galaxy');
}

function flyToMars() {
    const spaceship = document.getElementById('spaceship');
    const speedDisplay = document.getElementById('speed');
    
    // Reset any existing journey classes
    spaceship.className = 'spaceship';
    
    setTimeout(() => {
        spaceship.classList.add('journey-mars', 'flying');
        animateSpeed(0, 24000, speedDisplay); // Mars orbital speed
        showRandomSpaceFact('mars');
    }, 100);
}

function flyToJupiter() {
    const spaceship = document.getElementById('spaceship');
    const speedDisplay = document.getElementById('speed');
    
    spaceship.className = 'spaceship';
    
    setTimeout(() => {
        spaceship.classList.add('journey-jupiter', 'flying');
        animateSpeed(0, 13000, speedDisplay); // Jupiter orbital speed
        showRandomSpaceFact('jupiter');
    }, 100);
}

function flyToGalaxy() {
    const spaceship = document.getElementById('spaceship');
    const speedDisplay = document.getElementById('speed');
    
    spaceship.className = 'spaceship';
    
    setTimeout(() => {
        spaceship.classList.add('journey-galaxy', 'flying');
        animateSpeed(0, 220000, speedDisplay); // Galactic speed
        showRandomSpaceFact('galaxy');
    }, 100);
}

function returnHome() {
    const spaceship = document.getElementById('spaceship');
    const speedDisplay = document.getElementById('speed');
    
    spaceship.className = 'spaceship';
    
    setTimeout(() => {
        spaceship.classList.add('journey-home');
        animateSpeed(speedDisplay.textContent.replace(/[^\d]/g, ''), 30, speedDisplay); // Earth speed
        showRandomSpaceFact('home');
    }, 100);
}

function animateSpeed(startSpeed, endSpeed, element) {
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const start = parseFloat(startSpeed) || 0;
    const end = parseFloat(endSpeed);
    
    function updateSpeed(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentSpeed = start + (end - start) * easedProgress;
        
        element.textContent = Math.round(currentSpeed);
        
        if (progress < 1) {
            requestAnimationFrame(updateSpeed);
        }
    }
    
    requestAnimationFrame(updateSpeed);
}

function showRandomSpaceFact(category) {
    const facts = spaceFacts[category];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    const factDisplay = document.getElementById('factDisplay');
    
    // Fade out
    factDisplay.style.opacity = '0';
    factDisplay.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        factDisplay.textContent = randomFact;
        factDisplay.style.opacity = '1';
        factDisplay.style.transform = 'translateY(0)';
    }, 300);
}

// Canvas Space Game
let canvas, ctx;
let stars = [];
let comets = [];
let nebulaMode = false;

function initializeSpaceCanvas() {
    canvas = document.getElementById('spaceCanvas');
    ctx = canvas.getContext('2d');
    
    // Set up initial stars
    for (let i = 0; i < 50; i++) {
        createRandomStar();
    }
    
    // Mouse interaction
    let isDrawing = false;
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    
    // Touch support
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
    
    // Start animation loop
    animateCanvas();
}

function createRandomStar() {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2
    });
}

function startDrawing(e) {
    isDrawing = true;
    createStarAtPosition(e);
}

function draw(e) {
    if (!isDrawing) return;
    createStarAtPosition(e);
}

function stopDrawing() {
    isDrawing = false;
}

function handleTouch(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 'mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    
    if (e.type === 'touchstart') startDrawing(mouseEvent);
    else if (e.type === 'touchmove') draw(mouseEvent);
}

function createStarAtPosition(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    stars.push({
        x: x,
        y: y,
        size: Math.random() * 4 + 2,
        opacity: 1,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinklePhase: 0,
        userCreated: true
    });
}

function addComet() {
    comets.push({
        x: -50,
        y: Math.random() * canvas.height,
        speed: Math.random() * 3 + 2,
        tail: [],
        life: 100
    });
}

function clearCanvas() {
    stars = stars.filter(star => !star.userCreated);
    comets = [];
}

function toggleNebula() {
    nebulaMode = !nebulaMode;
}

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw nebula background if enabled
    if (nebulaMode) {
        const gradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, canvas.width / 2
        );
        gradient.addColorStop(0, 'rgba(138, 43, 226, 0.1)');
        gradient.addColorStop(0.5, 'rgba(255, 20, 147, 0.05)');
        gradient.addColorStop(1, 'rgba(0, 191, 255, 0.1)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    // Draw and update stars
    stars.forEach((star, index) => {
        star.twinklePhase += star.twinkleSpeed;
        const alpha = star.opacity * (0.5 + 0.5 * Math.sin(star.twinklePhase));
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
        
        // Draw star glow
        if (star.userCreated) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ffffff';
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size / 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.5})`;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    });
    
    // Draw and update comets
    comets.forEach((comet, index) => {
        comet.x += comet.speed;
        comet.life--;
        
        // Add to tail
        comet.tail.push({ x: comet.x, y: comet.y });
        if (comet.tail.length > 20) {
            comet.tail.shift();
        }
        
        // Draw tail
        comet.tail.forEach((point, i) => {
            const alpha = (i / comet.tail.length) * (comet.life / 100);
            ctx.beginPath();
            ctx.arc(point.x, point.y, (i / comet.tail.length) * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 100, ${alpha})`;
            ctx.fill();
        });
        
        // Draw comet head
        ctx.beginPath();
        ctx.arc(comet.x, comet.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        
        // Remove dead comets
        if (comet.life <= 0 || comet.x > canvas.width + 100) {
            comets.splice(index, 1);
        }
    });
    
    requestAnimationFrame(animateCanvas);
}

// Navigation effects
function setupNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Ambient space animations
function startAmbientAnimations() {
    // Add random shooting stars to background
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every interval
            createShootingStar();
        }
    }, 3000);
    
    // Add subtle planet rotation variations
    const planets = document.querySelectorAll('.planet');
    planets.forEach(planet => {
        planet.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-50%) scale(1.2) rotate(360deg)';
            this.style.transition = 'transform 0.5s ease';
        });
        
        planet.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(-50%) scale(1) rotate(0deg)';
        });
    });
}

function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'temp-shooting-star';
    star.style.cssText = `
        position: fixed;
        top: ${Math.random() * 50}%;
        left: -10px;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        z-index: 5;
        animation: tempShootingStar 2s linear forwards;
        box-shadow: 0 0 10px white, 0 0 20px white;
    `;
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        if (star.parentNode) {
            star.parentNode.removeChild(star);
        }
    }, 2000);
}

// Add CSS for temporary shooting star
const tempShootingStarStyle = document.createElement('style');
tempShootingStarStyle.textContent = `
    @keyframes tempShootingStar {
        0% {
            left: -10px;
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            left: 100vw;
            opacity: 0;
        }
    }
`;
document.head.appendChild(tempShootingStarStyle);

// Easter egg: Konami code for special space effect
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateSpaceWarp();
        konamiCode = [];
    }
});

function activateSpaceWarp() {
    // Create warp effect
    const warp = document.createElement('div');
    warp.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: radial-gradient(circle, transparent 0%, rgba(255,255,255,0.8) 50%, transparent 100%);
        z-index: 9999;
        animation: warpEffect 2s ease-out forwards;
        pointer-events: none;
    `;
    
    document.body.appendChild(warp);
    
    // Add warp stars
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createWarpStar();
        }, i * 20);
    }
    
    // Show space warp message
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        z-index: 10000;
        font-size: 1.5rem;
        animation: messageAppear 3s ease-out forwards;
    `;
    message.innerHTML = `
        <h2>🌌 SPACE WARP ACTIVATED! 🌌</h2>
        <p>You've discovered the secret cosmic portal!</p>
        <small>Welcome to hyperspace, space traveler!</small>
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        warp.style.opacity = '0';
        message.style.opacity = '0';
        setTimeout(() => {
            if (warp.parentNode) warp.parentNode.removeChild(warp);
            if (message.parentNode) message.parentNode.removeChild(message);
        }, 1000);
    }, 3000);
}

function createWarpStar() {
    const star = document.createElement('div');
    star.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        z-index: 9998;
        animation: warpStar 1s linear forwards;
        transform-origin: center;
    `;
    
    const angle = Math.random() * 360;
    star.style.setProperty('--angle', angle + 'deg');
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        if (star.parentNode) {
            star.parentNode.removeChild(star);
        }
    }, 1000);
}

// Add CSS for warp effects
const warpStyle = document.createElement('style');
warpStyle.textContent = `
    @keyframes warpEffect {
        0% {
            transform: scale(0);
            opacity: 0;
        }
        50% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes warpStar {
        0% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0px) scale(0);
        }
        100% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateY(-300px) scale(2);
            opacity: 0;
        }
    }
    
    @keyframes messageAppear {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
        }
        25% {
            transform: translate(-50%, -50%) scale(1);
        }
        75% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(warpStyle);