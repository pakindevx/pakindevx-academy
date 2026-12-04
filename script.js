document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Page Transition Veil
    const veil = document.createElement('div');
    veil.id = 'page-veil';
    document.body.prepend(veil);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.classList.add('page-loaded');
        });
    });

    // Staggered smooth reveal for cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.classList.add('reveal-item');
        setTimeout(() => {
            card.classList.add('is-visible');
        }, 90 + index * 80);
    });

    // Intercept internal navigation for smooth transition
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (
            href &&
            !href.startsWith('#') &&
            !href.startsWith('mailto:') &&
            !href.startsWith('http') &&
            link.target !== '_blank'
        ) {
            link.addEventListener('click', (e) => {
                const currentFile = window.location.pathname.split('/').pop() || 'index.html';
                if (href === currentFile) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                }
                e.preventDefault();
                document.body.classList.remove('page-loaded');
                document.body.classList.add('page-leaving');
                setTimeout(() => {
                    window.location.href = href;
                }, 320);
            });
        }
    });

    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            document.body.classList.remove('page-leaving');
            document.body.classList.add('page-loaded');
        }
    });

    // 2. Top Reading Progress Bar
    const progress = document.createElement('div');
    progress.id = 'scroll-progress';
    document.body.appendChild(progress);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progress.style.width = pct + '%';
    });

    // 3. Subtle Spotlight Hover on Cards
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 4. Toast Notification
    const toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
    let toastTimer;

    window.showToast = function(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    };

    // 5. Copy Code Button
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const codeBlock = btn.closest('.code-window').querySelector('pre');
            navigator.clipboard.writeText(codeBlock.innerText);
            const oldText = btn.textContent;
            btn.textContent = 'Copied ✓';
            btn.style.color = '#34d399';
            btn.style.borderColor = '#34d399';
            showToast('คัดลอกโค้ดลงคลิปบอร์ดเรียบร้อยแล้ว');
            setTimeout(() => {
                btn.textContent = oldText;
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 1600);
        });
    });

    // 6. Interactive Tabs
    document.querySelectorAll('.tab-group').forEach(group => {
        const buttons = group.querySelectorAll('.tab-btn');
        const panels = group.querySelectorAll('.tab-panel');
        buttons.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                panels[idx].classList.add('active');
            });
        });
    });

    // 7. Smooth Accordion
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('open');
        });
    });
});
/* =========================================================
   PAKINDEVX SIDE GIMMICKS CONTROLLER
   ========================================================= */
(function() {
    if (document.getElementById('dev-side-hud')) return;

    // 1. แสง Spotlight ตามเมาส์
    const glow = document.createElement('div');
    glow.id = 'dev-cursor-glow';
    document.body.appendChild(glow);

    document.addEventListener('mousemove', function(e) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // 2. กิมมิคด้านซ้าย (Floating Code Tags)
    const leftSide = document.createElement('div');
    leftSide.className = 'dev-side-left';
    leftSide.innerHTML = `
        <div class="dev-side-line"></div>
        <div class="dev-float-tag">&lt;JavaOOP /&gt;</div>
        <div class="dev-float-tag">public static void</div>
        <div class="dev-float-tag">&lt;!DOCTYPE html&gt;</div>
        <div class="dev-float-tag">&lt;?xml version="1.0"?&gt;</div>
        <div class="dev-side-line"></div>
    `;
    document.body.appendChild(leftSide);

    // 3. กิมมิคด้านขวา (HUD Status + Scroll Progress + Quick Jump)
    const rightSide = document.createElement('div');
    rightSide.className = 'dev-side-right';
    rightSide.id = 'dev-side-hud';
    rightSide.innerHTML = `
        <div class="dev-hud-card">
            <div class="hud-title"><span class="hud-dot"></span> DEV STATUS</div>
            <div class="hud-row"><span>TIME</span><span id="hud-clock">--:--</span></div>
            <div class="hud-row"><span>READ</span><span id="hud-scroll-pct">0%</span></div>
            <div class="hud-bar-bg"><div class="hud-bar-fill" id="hud-scroll-bar"></div></div>
            <a href="playground.html" class="hud-quick-btn">⚡ Code Studio</a>
            <button type="button" class="hud-quick-btn" id="hud-btn-top">↑ ขึ้นบนสุด</button>
        </div>
    `;
    document.body.appendChild(rightSide);

    // อัปเดตเวลาเรียลไทม์
    function updateClock() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const el = document.getElementById('hud-clock');
        if (el) el.textContent = hh + ':' + mm;
    }
    updateClock();
    setInterval(updateClock, 10000);

    // อัปเดตแถบเปอร์เซ็นต์การเลื่อนอ่านหน้าเว็บ
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 100;
        const pctEl = document.getElementById('hud-scroll-pct');
        const barEl = document.getElementById('hud-scroll-bar');
        if (pctEl) pctEl.textContent = pct + '%';
        if (barEl) barEl.style.width = pct + '%';
    });

    // ปุ่มเลื่อนขึ้นบนสุด
    document.getElementById('hud-btn-top').addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();
/* จัดระเบียบชื่อเมนูและเติมลิงก์ "ทริค & ข้อควรระวัง" ให้ครบทุกหน้าอัตโนมัติ */
(function polishNavbar() {
    const nav = document.querySelector('header nav');
    if (!nav) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const menuItems = [
        { href: 'index.html', label: 'หน้าแรก' },
        { href: 'about.html', label: 'ผู้จัดทำ' },
        { href: 'java_intro.html', label: '1. Java พื้นฐาน' },
        { href: 'java_oop.html', label: '2. Java OOP' },
        { href: 'java_types.html', label: '3. ตัวแปร & โครงสร้าง' },
        { href: 'java_tricks.html', label: 'ทริค & ข้อควรระวัง' },
        { href: 'html_basics.html', label: '4. HTML5' },
        { href: 'html_media.html', label: '5. ตาราง & ฟอร์ม' },
        { href: 'playground.html', label: '6. Code Studio' },
        { href: 'xml_lessons.html', label: '7. XML' },
        { href: 'contact.html', label: 'ติดต่อ' }
    ];

    nav.innerHTML = menuItems.map(item => {
        const isActive = currentPage === item.href ? ' class="active"' : '';
        return `<a href="${item.href}"${isActive}>${item.label}</a>`;
    }).join('');
})();
/* =========================================================
   SMOOTH SCROLL & RAF PROGRESS CONTROLLER
   ========================================================= */
(function smoothScrollEngine() {
    let ticking = false;

    function updateReadProgress() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const docHeight = Math.max(
            document.documentElement.scrollHeight,
            document.body.scrollHeight
        ) - window.innerHeight;

        const pct = docHeight > 0
            ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
            : 100;

        const topBar = document.getElementById('scroll-progress');
        if (topBar) {
            topBar.style.width = pct.toFixed(2) + '%';
        }

        const hudPct = document.getElementById('hud-scroll-pct');
        const hudBar = document.getElementById('hud-scroll-bar');
        if (hudPct) hudPct.textContent = Math.round(pct) + '%';
        if (hudBar) hudBar.style.width = pct.toFixed(1) + '%';

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateReadProgress);
            ticking = true;
        }
    }, { passive: true });

    document.addEventListener('DOMContentLoaded', () => {
        updateReadProgress();

        const topBtn = document.getElementById('hud-btn-top');
        if (topBtn) {
            topBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    });
})();
/* =========================================================
   PRO ROUND BADGE TAB FAVICON (<P> ICON)
   ========================================================= */
(function setProTabFavicon() {
    if (!document.head) return;

    const proSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <defs>
            <linearGradient id="pdxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="#0b0f19" stroke="#38bdf8" stroke-width="2.5"/>
        <path d="M22 20 L12 32 L22 44" fill="none" stroke="url(#pdxGrad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M42 20 L52 32 L42 44" fill="none" stroke="url(#pdxGrad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M27 42 V22 H35.5 C39.5 22 41.5 24.2 41.5 27.5 C41.5 30.8 39.5 33 35.5 33 H27" fill="none" stroke="#f8fafc" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    const href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(proSvg);

    let link = document.querySelector('link[rel~="icon"]');
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.href = href;
})();
