// ========================================
// 🔮 ไผ่ทาโร่ - Premium Tarot Reading
// ========================================

// Tarot Cards Data - Major Arcana
const tarotCards = [
    { id: 0, name: "The Fool", nameTh: "คนโง่", emoji: "🃏", meaning: "การเริ่มต้นใหม่ ความบริสุทธิ์ใจ ความกล้าที่จะก้าวไปข้างหน้า", pastMeaning: "คุณเคยมีช่วงเวลาที่เริ่มต้นสิ่งใหม่อย่างไม่กลัวเกรง", presentMeaning: "ถึงเวลาที่จะกล้าทำในสิ่งที่คุณฝัน", futureMeaning: "โอกาสใหม่กำลังรอคุณอยู่ข้างหน้า" },
    { id: 1, name: "The Magician", nameTh: "นักมายากล", emoji: "🎩", meaning: "พลังสร้างสรรค์ ความสามารถพิเศษ การใช้ทรัพยากรที่มี", pastMeaning: "คุณเคยใช้ความสามารถพิเศษเอาชนะอุปสรรค", presentMeaning: "คุณมีทุกสิ่งที่ต้องการอยู่แล้ว จงใช้มัน", futureMeaning: "ความสำเร็จจะมาจากการใช้ศักยภาพของตัวเอง" },
    { id: 2, name: "The High Priestess", nameTh: "นักบวชหญิง", emoji: "🌙", meaning: "สัญชาตญาณ ความลึกลับ ปัญญาภายใน", pastMeaning: "ประสบการณ์ที่ผ่านมาได้สอนให้คุณเชื่อใจตัวเอง", presentMeaning: "ฟังเสียงภายในใจ มันจะนำทางคุณ", futureMeaning: "ความลับบางอย่างจะถูกเปิดเผย" },
    { id: 3, name: "The Empress", nameTh: "จักรพรรดินี", emoji: "👑", meaning: "ความอุดมสมบูรณ์ ความรัก การดูแล", pastMeaning: "คุณเคยได้รับความรักและการดูแลอย่างดี", presentMeaning: "เวลาแห่งความอุดมสมบูรณ์ในชีวิต", futureMeaning: "ความรักและความสุขกำลังจะมาถึง" },
    { id: 4, name: "The Emperor", nameTh: "จักรพรรดิ", emoji: "🦅", meaning: "อำนาจ ความมั่นคง การควบคุม", pastMeaning: "คุณเคยสร้างรากฐานที่แข็งแกร่ง", presentMeaning: "ถึงเวลาที่จะเป็นผู้นำและตัดสินใจ", futureMeaning: "ความสำเร็จมาจากการวางแผนที่ดี" },
    { id: 5, name: "The Hierophant", nameTh: "พระสังฆราช", emoji: "📿", meaning: "ประเพณี ความเชื่อ การเรียนรู้", pastMeaning: "คำสอนจากอดีตยังคงมีคุณค่า", presentMeaning: "เรียนรู้จากผู้มีประสบการณ์", futureMeaning: "ความรู้ใหม่จะเปิดประตูสู่โอกาส" },
    { id: 6, name: "The Lovers", nameTh: "คู่รัก", emoji: "💕", meaning: "ความรัก การเลือก ความสัมพันธ์", pastMeaning: "ความรักในอดีตได้หล่อหลอมตัวตนคุณ", presentMeaning: "การตัดสินใจเรื่องความสัมพันธ์สำคัญ", futureMeaning: "ความรักที่แท้จริงกำลังรอคอย" },
    { id: 7, name: "The Chariot", nameTh: "รถศึก", emoji: "⚔️", meaning: "ชัยชนะ ความมุ่งมั่น การเดินทาง", pastMeaning: "คุณเคยต่อสู้และประสบชัยชนะ", presentMeaning: "มุ่งมั่นไปข้างหน้า อย่าหยุด", futureMeaning: "ชัยชนะรอคุณอยู่ปลายทาง" },
    { id: 8, name: "Strength", nameTh: "พลัง", emoji: "🦁", meaning: "ความกล้าหาญ ความอดทน พลังใจ", pastMeaning: "คุณเคยผ่านช่วงเวลาที่ต้องใช้ความเข้มแข็ง", presentMeaning: "ใช้ความนุ่มนวลในการจัดการปัญหา", futureMeaning: "ความแข็งแกร่งภายในจะนำพาคุณผ่านทุกอุปสรรค" },
    { id: 9, name: "The Hermit", nameTh: "ฤาษี", emoji: "🏔️", meaning: "การค้นหาตัวเอง ความสงบ ปัญญา", pastMeaning: "ช่วงเวลาแห่งการใคร่ครวญได้สอนคุณมาก", presentMeaning: "ถึงเวลาพักผ่อนและทบทวนตัวเอง", futureMeaning: "คำตอบจะมาจากภายในตัวคุณเอง" },
    { id: 10, name: "Wheel of Fortune", nameTh: "วงล้อแห่งโชคชะตา", emoji: "🎡", meaning: "โชคลาภ การเปลี่ยนแปลง วัฏจักร", pastMeaning: "ชีวิตมีขึ้นมีลง คุณเรียนรู้จากมัน", presentMeaning: "การเปลี่ยนแปลงครั้งใหญ่กำลังมาถึง", futureMeaning: "โชคจะเข้าข้างคุณ" },
    { id: 11, name: "Justice", nameTh: "ความยุติธรรม", emoji: "⚖️", meaning: "ความเป็นธรรม สมดุล การรับผิดชอบ", pastMeaning: "การกระทำในอดีตมีผลถึงปัจจุบัน", presentMeaning: "ถึงเวลาตัดสินใจอย่างยุติธรรม", futureMeaning: "ความยุติธรรมจะมาถึง" },
    { id: 12, name: "The Hanged Man", nameTh: "ชายถูกแขวน", emoji: "🙃", meaning: "การยอมรับ มองมุมใหม่ การเสียสละ", pastMeaning: "คุณเคยต้องปล่อยวางบางสิ่ง", presentMeaning: "ลองมองปัญหาจากมุมอื่น", futureMeaning: "การรอคอยจะนำมาซึ่งสิ่งดี" },
    { id: 13, name: "Death", nameTh: "ความตาย", emoji: "🦋", meaning: "การสิ้นสุด การเปลี่ยนผ่าน การเริ่มใหม่", pastMeaning: "บางสิ่งในอดีตได้จบลงแล้ว", presentMeaning: "ปล่อยวางสิ่งเก่า ต้อนรับสิ่งใหม่", futureMeaning: "การเปลี่ยนแปลงครั้งใหญ่จะนำพาสิ่งดี" },
    { id: 14, name: "Temperance", nameTh: "การประสานกลมกลืน", emoji: "⏳", meaning: "ความสมดุล ความอดทน การผสมผสาน", pastMeaning: "คุณเรียนรู้ที่จะหาความสมดุล", presentMeaning: "อดทนและค่อยๆ ทำ", futureMeaning: "ความกลมกลืนจะนำพาความสุข" },
    { id: 15, name: "The Devil", nameTh: "ปีศาจ", emoji: "😈", meaning: "สิ่งล่อลวง พันธนาการ ความหมกมุ่น", pastMeaning: "คุณเคยติดอยู่ในสิ่งที่ไม่ดี", presentMeaning: "จงตระหนักถึงสิ่งที่ผูกมัดคุณ", futureMeaning: "อิสรภาพมาจากการปล่อยวาง" },
    { id: 16, name: "The Tower", nameTh: "หอคอย", emoji: "🌩️", meaning: "การพังทลาย การตื่นรู้ การเปลี่ยนแปลงกะทันหัน", pastMeaning: "เหตุการณ์ใหญ่เคยสั่นสะเทือนชีวิต", presentMeaning: "เตรียมพร้อมรับการเปลี่ยนแปลง", futureMeaning: "หลังพายุคือท้องฟ้าแจ่มใส" },
    { id: 17, name: "The Star", nameTh: "ดวงดาว", emoji: "⭐", meaning: "ความหวัง แรงบันดาลใจ การฟื้นฟู", pastMeaning: "ความหวังเคยช่วยให้คุณผ่านพ้นความมืด", presentMeaning: "จงมีความหวังและศรัทธา", futureMeaning: "อนาคตสดใสรอคุณอยู่" },
    { id: 18, name: "The Moon", nameTh: "พระจันทร์", emoji: "🌕", meaning: "ความฝัน ภาพลวง สัญชาตญาณ", pastMeaning: "บางสิ่งในอดีตยังไม่ชัดเจน", presentMeaning: "เชื่อใจสัญชาตญาณของคุณ", futureMeaning: "ความจริงจะค่อยๆ ปรากฏ" },
    { id: 19, name: "The Sun", nameTh: "พระอาทิตย์", emoji: "☀️", meaning: "ความสุข ความสำเร็จ พลังบวก", pastMeaning: "คุณเคยมีช่วงเวลาแห่งความสุข", presentMeaning: "นี่คือเวลาที่ดีที่สุด", futureMeaning: "ความสำเร็จและความสุขกำลังมา" },
    { id: 20, name: "Judgement", nameTh: "การพิพากษา", emoji: "📯", meaning: "การฟื้นคืน การตัดสิน การเรียกร้อง", pastMeaning: "คุณได้เรียนรู้บทเรียนสำคัญ", presentMeaning: "ถึงเวลาประเมินตัวเอง", futureMeaning: "การตื่นรู้ครั้งใหม่กำลังมา" },
    { id: 21, name: "The World", nameTh: "โลก", emoji: "🌍", meaning: "ความสมบูรณ์ ความสำเร็จ การบรรลุเป้าหมาย", pastMeaning: "คุณเคยบรรลุเป้าหมายสำคัญ", presentMeaning: "วงจรหนึ่งกำลังจะสมบูรณ์", futureMeaning: "ความสำเร็จสูงสุดรอคุณอยู่" }
];

// ========================================
// State Variables
// ========================================
let selectedCards = [];
let shuffledDeck = [];
let isShuffling = false;
const MAX_SELECTIONS = 3;

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    createStarField();
    createParticles();
    initializeScrollAnimations();
    initializeCards();
    addMagicalCursor();
});

// ========================================
// Star Field Background
// ========================================
function createStarField() {
    const container = document.getElementById('stars');
    if (!container) return;

    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        star.style.animationDelay = Math.random() * 3 + 's';

        // Random star sizes
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';

        // Some stars have glow
        if (Math.random() > 0.7) {
            star.style.boxShadow = `0 0 ${size * 2}px rgba(255, 215, 0, 0.5)`;
        }

        container.appendChild(star);
    }
}

// ========================================
// Enhanced Particles Background
// ========================================
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 40;
    const colors = ['gold', 'purple', 'pink'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const colorClass = colors[Math.floor(Math.random() * colors.length)];
        particle.className = `particle ${colorClass}`;

        // Random positioning
        particle.style.left = Math.random() * 100 + '%';

        // Random timing
        const duration = Math.random() * 15 + 15;
        const delay = Math.random() * 15;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';

        // Random sizes
        const size = Math.random() * 8 + 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        container.appendChild(particle);
    }
}

// ========================================
// Magical Cursor Trail
// ========================================
function addMagicalCursor() {
    let lastX = 0, lastY = 0;
    let throttle = false;

    document.addEventListener('mousemove', (e) => {
        if (throttle) return;
        throttle = true;

        setTimeout(() => {
            const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);
            if (distance > 50) {
                createSparkle(e.clientX, e.clientY);
                lastX = e.clientX;
                lastY = e.clientY;
            }
            throttle = false;
        }, 50);
    });
}

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, #ffd700, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: sparkle-fade 0.8s ease-out forwards;
    `;

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 800);
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle-fade {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(0); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ========================================
// Scroll Animations with Parallax
// ========================================
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Parallax effect for hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
    });
}

// ========================================
// Card Functions
// ========================================
function initializeCards() {
    shuffledDeck = [...tarotCards];
    shuffleArray(shuffledDeck);
    renderCards();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function renderCards() {
    const cardFan = document.getElementById('cardFan');
    cardFan.innerHTML = '';

    const totalCards = shuffledDeck.length;
    const fanAngle = 140; // Total spread angle
    const startAngle = -fanAngle / 2;
    const angleStep = fanAngle / (totalCards - 1);

    shuffledDeck.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'tarot-card';
        cardElement.dataset.cardId = card.id;
        cardElement.dataset.index = index;

        const angle = startAngle + (angleStep * index);
        const radius = 300;
        const x = Math.sin(angle * Math.PI / 180) * radius;
        const y = Math.cos(angle * Math.PI / 180) * radius - radius;

        cardElement.style.setProperty('--base-transform', `translateX(${x}px) translateY(${y}px) rotate(${angle}deg)`);
        cardElement.style.transform = 'var(--base-transform)';
        cardElement.style.zIndex = index;

        // Add entrance animation delay
        cardElement.style.animationDelay = `${index * 0.02}s`;

        cardElement.innerHTML = `
            <div class="card-face card-back"></div>
            <div class="card-face card-front">${card.emoji}</div>
        `;

        // Sound effect on hover (subtle)
        cardElement.addEventListener('mouseenter', () => {
            cardElement.style.filter = 'brightness(1.1)';
        });
        cardElement.addEventListener('mouseleave', () => {
            if (!cardElement.classList.contains('selected')) {
                cardElement.style.filter = '';
            }
        });

        cardElement.addEventListener('click', () => selectCard(cardElement, card));
        cardFan.appendChild(cardElement);
    });
}

function shuffleCards() {
    if (isShuffling) return;
    isShuffling = true;

    // Reset selections
    selectedCards = [];
    updateSelectionUI();

    const cards = document.querySelectorAll('.tarot-card');

    // Add shuffling animation with staggered timing
    cards.forEach((card, index) => {
        card.classList.remove('selected', 'disabled');
        card.style.filter = '';

        setTimeout(() => {
            card.classList.add('shuffling');
        }, index * 20);

        setTimeout(() => {
            card.classList.remove('shuffling');
        }, 600 + index * 20);
    });

    // Shuffle the deck after animation
    setTimeout(() => {
        shuffledDeck = [...tarotCards];
        shuffleArray(shuffledDeck);
        renderCards();
        isShuffling = false;
    }, 900);
}

function selectCard(cardElement, card) {
    if (isShuffling) return;

    const isSelected = cardElement.classList.contains('selected');

    if (isSelected) {
        // Deselect
        cardElement.classList.remove('selected');
        cardElement.style.filter = '';
        selectedCards = selectedCards.filter(c => c.id !== card.id);

        // Create deselect effect
        createCardEffect(cardElement, 'deselect');
    } else if (selectedCards.length < MAX_SELECTIONS) {
        // Select
        cardElement.classList.add('selected');
        cardElement.style.filter = 'brightness(1.15)';
        selectedCards.push(card);

        // Create select effect
        createCardEffect(cardElement, 'select');
    }

    updateSelectionUI();
}

function createCardEffect(cardElement, type) {
    const rect = cardElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create burst effect
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        const angle = (i / 8) * Math.PI * 2;
        const color = type === 'select' ? '#ffd700' : '#8b5cf6';

        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 10px ${color};
        `;

        document.body.appendChild(particle);

        // Animate outward
        const distance = 50;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;

        particle.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: `translate(${endX - centerX - 3}px, ${endY - centerY - 3}px) scale(0)`, opacity: 0 }
        ], {
            duration: 400,
            easing: 'ease-out'
        });

        setTimeout(() => particle.remove(), 400);
    }
}

function updateSelectionUI() {
    document.getElementById('selectedCount').textContent = selectedCards.length;

    const revealBtn = document.getElementById('revealBtn');
    if (selectedCards.length === MAX_SELECTIONS) {
        revealBtn.classList.remove('hidden');
        // Add entrance animation
        revealBtn.style.animation = 'none';
        revealBtn.offsetHeight; // Trigger reflow
        revealBtn.style.animation = 'fadeInUp 0.5s ease-out';

        // Disable other cards
        document.querySelectorAll('.tarot-card:not(.selected)').forEach(card => {
            card.classList.add('disabled');
        });
    } else {
        revealBtn.classList.add('hidden');
        document.querySelectorAll('.tarot-card').forEach(card => {
            card.classList.remove('disabled');
        });
    }
}

// Add fadeInUp animation
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(fadeStyle);

function revealCards() {
    // Hide card selection with fade
    const selectionArea = document.querySelector('.card-selection-area');
    selectionArea.style.transition = 'opacity 0.5s, transform 0.5s';
    selectionArea.style.opacity = '0';
    selectionArea.style.transform = 'translateY(-20px)';

    setTimeout(() => {
        selectionArea.style.display = 'none';

        // Show reading result
        const readingResult = document.getElementById('readingResult');
        readingResult.classList.remove('hidden');
        readingResult.style.opacity = '0';
        readingResult.style.transform = 'translateY(20px)';

        setTimeout(() => {
            readingResult.style.transition = 'opacity 0.8s, transform 0.8s';
            readingResult.style.opacity = '1';
            readingResult.style.transform = 'translateY(0)';
        }, 50);

        // Display cards with staggered animation
        const [past, present, future] = selectedCards;

        setTimeout(() => displayCard('past', past), 200);
        setTimeout(() => displayCard('present', present), 600);
        setTimeout(() => displayCard('future', future), 1000);

        // Generate overall reading
        setTimeout(() => generateOverallReading(past, present, future), 1400);

        // Scroll to result
        setTimeout(() => {
            readingResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);

        // Re-initialize scroll animations
        setTimeout(initializeScrollAnimations, 100);
    }, 500);
}

function displayCard(position, card) {
    const cardDisplay = document.getElementById(`${position}Card`);
    const cardName = document.getElementById(`${position}Name`);
    const cardMeaning = document.getElementById(`${position}Meaning`);

    // Animate card reveal
    cardDisplay.style.animation = 'none';
    cardDisplay.offsetHeight;
    cardDisplay.style.animation = 'card-reveal 1s cubic-bezier(0.34, 1.56, 0.64, 1)';

    cardDisplay.textContent = card.emoji;
    cardName.textContent = `${card.nameTh} (${card.name})`;
    cardMeaning.textContent = card[`${position}Meaning`];

    // Add glow effect after reveal
    setTimeout(() => {
        cardDisplay.style.boxShadow = `0 0 60px rgba(240, 200, 80, 0.5)`;
    }, 500);
}

function generateOverallReading(past, present, future) {
    const overallElement = document.getElementById('overallMeaning');

    const readings = [
        `ดวงชะตาของคุณกำลังเดินทางจาก "${past.nameTh}" ผ่าน "${present.nameTh}" สู่ "${future.nameTh}" — นี่คือการเดินทางแห่งการเติบโตและการเปลี่ยนแปลงที่ยิ่งใหญ่ ✨`,
        `ไพ่ทั้งสามใบบอกเรื่องราวที่น่าทึ่ง: อดีตของคุณคือ "${past.name}" ซึ่งหมายถึง${past.meaning} ปัจจุบันคุณกำลังอยู่ในช่วง "${present.name}" และกำลังจะก้าวสู่ "${future.name}" ที่รอคอยอยู่ 🌟`,
        `การรวมกันของ "${past.nameTh}", "${present.nameTh}" และ "${future.nameTh}" บ่งบอกว่าคุณกำลังอยู่ในจุดเปลี่ยนสำคัญของชีวิต จงเชื่อมั่นในตัวเองและก้าวไปข้างหน้าอย่างมั่นคง 🔮`,
        `พลังแห่งจักรวาลได้ส่งข้อความผ่านไพ่ "${past.nameTh}", "${present.nameTh}" และ "${future.nameTh}" — จงรับฟังเสียงภายในใจ แล้วคุณจะพบทางสว่าง 💫`
    ];

    const randomReading = readings[Math.floor(Math.random() * readings.length)];

    // Typewriter effect
    let i = 0;
    overallElement.textContent = '';

    function typeWriter() {
        if (i < randomReading.length) {
            overallElement.textContent += randomReading.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    }

    setTimeout(typeWriter, 200);
}

function restartReading() {
    // Reset state
    selectedCards = [];

    // Fade out reading result
    const readingResult = document.getElementById('readingResult');
    readingResult.style.transition = 'opacity 0.5s, transform 0.5s';
    readingResult.style.opacity = '0';
    readingResult.style.transform = 'translateY(20px)';

    setTimeout(() => {
        readingResult.classList.add('hidden');

        // Show card selection
        const selectionArea = document.querySelector('.card-selection-area');
        selectionArea.style.display = 'flex';
        selectionArea.style.opacity = '0';
        selectionArea.style.transform = 'translateY(-20px)';

        setTimeout(() => {
            selectionArea.style.transition = 'opacity 0.5s, transform 0.5s';
            selectionArea.style.opacity = '1';
            selectionArea.style.transform = 'translateY(0)';
        }, 50);

        // Re-shuffle and render
        shuffleCards();

        // Scroll to reading section
        document.getElementById('reading').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function scrollToReading() {
    document.getElementById('reading').scrollIntoView({ behavior: 'smooth' });
}
