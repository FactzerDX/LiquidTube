// content.js - LiquidTube Prism Light Engine
console.log("LiquidTube: Prism Engine Started");

// รวม Class ทั้งหมดที่ต้องการให้มีแสงวิ่งตามเมาส์ (ตรงกับใน CSS)
const targetSelectors = [
    // Player Controls
    '.ytp-right-controls', 
    '.ytp-time-wrapper', 
    '.ytp-volume-area', 
    '.ytp-play-button', 
    '.ytp-prev-button', 
    '.ytp-next-button',
    '.ytp-fullscreen-quick-actions', 
    '.ytp-fullscreen-grid-expand-button',
    '.ytp-chapter-title',
    
    // Header & Search
    '.ytSearchboxComponentInputBox',
    '.ytSearchboxComponentSearchButton',
    '#voice-search-button',
    '#buttons.ytd-masthead > *.ytd-masthead',
    '#actions button', 
    '#search-icon-legacy',
    
    // Sidebar & Chips
    '#contentContainer.tp-yt-app-drawer', // Sidebar พื้นหลัง
    '.ytChipShapeInactive' // ปุ่มหมวดหมู่
].join(',');

// ฟังก์ชันคำนวณตำแหน่งเมาส์ (ใช้ requestAnimationFrame เพื่อความลื่นไหลระดับ 60fps)
let isTicking = false;

document.addEventListener('mousemove', (e) => {
    if (!isTicking) {
        window.requestAnimationFrame(() => {
            updateLightPosition(e);
            isTicking = false;
        });
        isTicking = true;
    }
});

function updateLightPosition(e) {
    // เลือก Element ทั้งหมดที่มีอยู่ในหน้าจอ ณ ตอนนั้น
    const targets = document.querySelectorAll(targetSelectors);

    targets.forEach(card => {
        const rect = card.getBoundingClientRect();
        
        // Optimization: คำนวณเฉพาะเมื่อเมาส์อยู่ใกล้ๆ Element (ระยะ 500px)
        // เพื่อไม่ให้ Browser ทำงานหนักเกินไปกับ Element ที่อยู่ไกลๆ
        const distX = Math.abs(e.clientX - (rect.left + rect.width / 2));
        const distY = Math.abs(e.clientY - (rect.top + rect.height / 2));
        
        if (distX < 500 && distY < 500) {
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // ส่งค่าไปให้ CSS
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }
    });
}

// content.js - Jelly Bounce Manager

// 1. สร้างม่านน้ำ (Curtain)
const curtain = document.createElement('div');
curtain.id = 'liquid-curtain';
document.documentElement.appendChild(curtain);

// 2. ฟังก์ชันจัดการ
function triggerJellyTransition(state) {
    const curtainEl = document.getElementById('liquid-curtain');
    const body = document.body;

    if (state === 'start') {
        // เริ่มเปลี่ยนหน้า: เอาผ้าคลุม
        curtainEl.classList.add('active');
    } 
    else if (state === 'finish') {
        // เปลี่ยนหน้าเสร็จ:
        // 1. สั่งให้ UI เข้าสู่โหมดเตรียมเด้ง (ซ่อนของก่อน)
        if (window.location.href.includes('/watch')) {
            body.classList.add('jelly-ready');
        }

        // 2. เปิดม่านออก
        setTimeout(() => {
            curtainEl.classList.remove('active');
            
            // 3. เริ่มเด้ง! (ใส่ class jelly-pop)
            requestAnimationFrame(() => {
                body.classList.add('jelly-popping');
                
                // เคลียร์ค่าทิ้งเมื่อจบการเด้ง (1 วินาที)
                setTimeout(() => {
                    body.classList.remove('jelly-ready', 'jelly-popping');
                }, 1200);
            });
        }, 300); 
    }
}

// 3. ดักจับ Event
document.addEventListener('yt-navigate-start', () => triggerJellyTransition('start'));
document.addEventListener('yt-navigate-finish', () => triggerJellyTransition('finish'));