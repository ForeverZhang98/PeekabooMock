// App State
const appState = {
    photos: [],
    selectedWinnerIndex: null,
    isRouletteRunning: false,
    hunger: 60,
    currentPage: 'roulette'
};

// Feed Data (mock data matching the screenshots)
const feedData = [
    {
        id: 1,
        user: {
            name: 'Forever',
            avatar: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Crect fill="%23FF6B6B" width="40" height="40"/%3E%3Ctext x="20" y="25" text-anchor="middle" fill="white" font-size="20"%3EF%3C/text%3E%3C/svg%3E'
        },
        time: '8m',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad1" x1="0%25" y1="0%25" x2="0%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%2387CEEB;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23708090;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23grad1)" width="400" height="600"/%3E%3Cpath d="M 0 400 Q 100 350 200 400 T 400 400 L 400 600 L 0 600 Z" fill="%23696969"/%3E%3C/svg%3E',
        caption: 'yosemite with the college crew 🏔️🔥',
        date: '06 14 2025',
        type: 'memory'
    },
    {
        id: 2,
        user: {
            name: 'Heather',
            avatar: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Crect fill="%23FF9966" width="40" height="40"/%3E%3Ctext x="20" y="25" text-anchor="middle" fill="white" font-size="20"%3EH%3C/text%3E%3C/svg%3E'
        },
        time: '3h',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%234A4A4A" width="400" height="600"/%3E%3Ccircle cx="200" cy="200" r="80" fill="%23F5DEB3"/%3E%3Cellipse cx="180" cy="190" rx="15" ry="20" fill="%2387CEEB"/%3E%3Cellipse cx="220" cy="190" rx="15" ry="20" fill="%2387CEEB"/%3E%3Cpath d="M 170 230 Q 200 250 230 230" stroke="%23FF69B4" stroke-width="3" fill="none"/%3E%3Cellipse cx="200" cy="450" rx="100" ry="30" fill="white"/%3E%3Ctext x="200" y="460" text-anchor="middle" fill="%238B4513" font-size="16"%3E☕%3C/text%3E%3C/svg%3E',
        caption: '"Fully obsessed with this" 🍪☕',
        description: 'Heather is "fully obsessed with Starbucks Sugar Cookie Latte."',
        date: '5 DAYS AGO',
        type: 'post'
    },
    {
        id: 3,
        user: {
            name: 'Heather',
            avatar: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Crect fill="%23FF9966" width="40" height="40"/%3E%3Ctext x="20" y="25" text-anchor="middle" fill="white" font-size="20"%3EH%3C/text%3E%3C/svg%3E'
        },
        time: '3h',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="600"%3E%3Crect fill="%238B0000" width="400" height="600"/%3E%3Cellipse cx="200" cy="200" rx="150" ry="20" fill="%23C0C0C0"/%3E%3Ccircle cx="200" cy="200" r="140" fill="%23CD853F"/%3E%3Ccircle cx="150" cy="180" r="30" fill="%23FFD700"/%3E%3Ccircle cx="250" cy="190" r="25" fill="%23FF6347"/%3E%3Ccircle cx="200" cy="230" r="20" fill="%2332CD32"/%3E%3Ccircle cx="170" cy="210" r="15" fill="%23FF4500"/%3E%3Ctext x="200" y="450" text-anchor="middle" fill="white" font-size="20"%3EPizza%3C/text%3E%3C/svg%3E',
        caption: 'Perfectly crunchy crust & chewy cheese 🍕😋',
        description: 'Heather hit up Fritest\'s Pizza in Miami.\n\nThey\'re known to have "perfectly crunchy crust and chewy cheese."\n\nAnd judging by this pic... they delivered. 👀🔥',
        date: '10 26 2025',
        type: 'post'
    },
    {
        id: 4,
        type: 'download-cta'
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    renderFeed();
});

// Event Listeners
function initializeEventListeners() {
    const photoUpload = document.getElementById('photoUpload');
    const rouletteBtn = document.getElementById('rouletteBtn');
    const startRouletteBtn = document.getElementById('startRouletteBtn');
    const backBtn = document.getElementById('backBtn');

    photoUpload.addEventListener('change', handlePhotoUpload);
    rouletteBtn.addEventListener('click', handleRouletteClick);
    startRouletteBtn.addEventListener('click', startRoulette);
    backBtn.addEventListener('click', showRoulettePage);

    // Swipe down to show feed (simplified - click Friends button)
    document.querySelector('.friends-btn').addEventListener('click', showFeedPage);
}

// Photo Upload Handler
function handlePhotoUpload(event) {
    const files = Array.from(event.target.files);

    if (files.length === 0) return;

    // Limit to 20 photos
    const selectedFiles = files.slice(0, 20);

    // Convert files to data URLs
    const promises = selectedFiles.map(file => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(file);
        });
    });

    Promise.all(promises).then(photos => {
        appState.photos = photos;
        showPhotoSelectionModal();
    });
}

// Show Photo Selection Modal
function showPhotoSelectionModal() {
    const modal = document.getElementById('photoSelectionModal');
    const photoGrid = document.getElementById('photoGrid');

    photoGrid.innerHTML = '';

    appState.photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'photo-grid-item';
        item.innerHTML = `<img src="${photo}" alt="Photo ${index + 1}">`;
        item.addEventListener('click', () => selectWinnerPhoto(index));
        photoGrid.appendChild(item);
    });

    modal.style.display = 'flex';
}

// Select Winner Photo
function selectWinnerPhoto(index) {
    appState.selectedWinnerIndex = index;

    // Update UI
    const items = document.querySelectorAll('.photo-grid-item');
    items.forEach((item, i) => {
        item.classList.toggle('selected', i === index);
    });

    document.getElementById('startRouletteBtn').disabled = false;
}

// Start Roulette
function startRoulette() {
    if (appState.selectedWinnerIndex === null) return;

    // Hide modal
    document.getElementById('photoSelectionModal').style.display = 'none';

    // Hide upload prompt
    document.getElementById('uploadPrompt').style.display = 'none';

    // Show roulette container
    const rouletteContainer = document.getElementById('rouletteContainer');
    rouletteContainer.style.display = 'block';

    // Update camera view
    document.querySelector('.camera-view').classList.add('with-image');

    // Enable roulette button
    document.getElementById('rouletteBtn').classList.remove('disabled');
}

// Handle Roulette Button Click
function handleRouletteClick() {
    if (appState.photos.length === 0 || appState.isRouletteRunning) return;
    if (appState.selectedWinnerIndex === null) return;

    appState.isRouletteRunning = true;
    animateRoulette();
}

// Animate Roulette
function animateRoulette() {
    const rouletteImage = document.getElementById('rouletteImage');
    const statusText = document.getElementById('statusText');

    statusText.textContent = 'Spinning...';

    let currentIndex = 0;
    let speed = 50;
    let iterations = 0;
    const maxIterations = 60; // Spin for 3 seconds at fastest

    const spinInterval = setInterval(() => {
        // Show random photo
        currentIndex = Math.floor(Math.random() * appState.photos.length);
        rouletteImage.src = appState.photos[currentIndex];

        iterations++;

        // Slow down near the end
        if (iterations > maxIterations * 0.7) {
            speed += 20;
        }

        // Stop at winner
        if (iterations >= maxIterations) {
            clearInterval(spinInterval);
            landOnWinner();
        }
    }, speed);
}

// Land on Winner and Feed Boo
function landOnWinner() {
    const rouletteImage = document.getElementById('rouletteImage');
    const statusText = document.getElementById('statusText');
    const booBody = document.querySelector('.boo-body');

    // Show winner photo
    rouletteImage.src = appState.photos[appState.selectedWinnerIndex];

    setTimeout(() => {
        // Trigger confetti
        createConfetti();

        // Animate Boo eating
        booBody.classList.add('eating');
        statusText.textContent = "I'm full. Burp!";

        // Update hunger
        appState.hunger = Math.min(100, appState.hunger + 20);
        document.getElementById('hungerFill').style.width = appState.hunger + '%';

        setTimeout(() => {
            booBody.classList.remove('eating');
            appState.isRouletteRunning = false;
            statusText.textContent = 'Feed me again!';
        }, 1000);
    }, 500);
}

// Create Confetti
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#FF6B6B', '#FFD93D', '#6BCF7F', '#4D96FF', '#FF9CEE', '#95E1D3'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
    }
}

// Render Feed
function renderFeed() {
    const feedContainer = document.getElementById('feedContainer');
    feedContainer.innerHTML = '';

    feedData.forEach(post => {
        if (post.type === 'download-cta') {
            feedContainer.innerHTML += createDownloadCTA();
        } else if (post.type === 'memory') {
            feedContainer.innerHTML += createMemoryPost(post);
        } else {
            feedContainer.innerHTML += createFeedPost(post);
        }
    });
}

// Create Memory Post HTML
function createMemoryPost(post) {
    return `
        <div class="feed-post">
            <div class="post-header">
                <div class="post-user-info">
                    <div class="user-avatar">
                        <img src="${post.user.avatar}" alt="${post.user.name}">
                    </div>
                    <div class="user-name-time">
                        <div class="user-name">${post.user.name}</div>
                        <div class="post-time">${post.time}</div>
                    </div>
                </div>
                <button class="post-menu">⋯</button>
            </div>
            <div class="post-image">
                <img src="${post.image}" alt="Post image">
            </div>
            <div class="post-content">
                <div class="post-caption">
                    ${post.caption}
                </div>
                <div class="post-date">${post.date}</div>
            </div>
            <div class="post-footer">
                <button class="share-button">
                    ⬆️ Share this memory
                </button>
            </div>
        </div>
    `;
}

// Create Feed Post HTML
function createFeedPost(post) {
    return `
        <div class="feed-post">
            <div class="post-header">
                <div class="post-user-info">
                    <div class="user-avatar">
                        <img src="${post.user.avatar}" alt="${post.user.name}">
                    </div>
                    <div class="user-name-time">
                        <div class="user-name">${post.user.name}</div>
                        <div class="post-time">${post.time}</div>
                    </div>
                </div>
                <button class="post-menu">⋯</button>
            </div>
            <div class="post-image">
                <img src="${post.image}" alt="Post image">
            </div>
            <div class="post-content">
                <div class="post-caption">
                    ${post.caption}
                </div>
                <div class="post-description">
                    ${post.description.split('\n').join('<br>')}
                </div>
                <div class="post-date">${post.date}</div>
            </div>
            <div class="post-footer">
                <div class="message-input-container">
                    <input type="text" class="message-input" placeholder="Send a message">
                    <div class="reaction-emojis">
                        <span>❤️</span>
                        <span>🔥</span>
                        <span>💩</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Create Download CTA HTML
function createDownloadCTA() {
    return `
        <div class="feed-post download-cta-post">
            <div class="boo-icon">
                🧡
            </div>
            <h3>Want your own Boo?</h3>
            <p>Download the app and start feeding your pet with photos!</p>
            <button class="download-btn" onclick="window.open('https://play.google.com', '_blank')">
                📱 Download from Play Store
            </button>
        </div>
    `;
}

// Page Navigation
function showFeedPage() {
    document.getElementById('feedPage').classList.add('active');
    document.getElementById('roulettePage').classList.add('hidden');
    appState.currentPage = 'feed';
}

function showRoulettePage() {
    document.getElementById('feedPage').classList.remove('active');
    document.getElementById('roulettePage').classList.remove('hidden');
    appState.currentPage = 'roulette';
}

// Eye tracking (bonus feature - eyes follow cursor/touch)
document.addEventListener('mousemove', (e) => {
    updateEyes(e.clientX, e.clientY);
});

document.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
        updateEyes(e.touches[0].clientX, e.touches[0].clientY);
    }
});

function updateEyes(x, y) {
    const eyes = document.querySelectorAll('.pupil');
    eyes.forEach(pupil => {
        const eye = pupil.parentElement;
        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;

        const angle = Math.atan2(y - eyeCenterY, x - eyeCenterX);
        const distance = Math.min(eyeRect.width / 4, 4);

        const pupilX = Math.cos(angle) * distance;
        const pupilY = Math.sin(angle) * distance;

        pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
    });
}
