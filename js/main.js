/* =====================================================
   WEDDING INVITATION - MAIN JAVASCRIPT
   ===================================================== */

// Configuration
const CONFIG = {
    weddingDate: new Date('2026-02-14T08:00:00+07:00'),
    galleryImages: [
        { src: '', caption: 'Pre-Wedding 1' },
        { src: '', caption: 'Pre-Wedding 2' },
        { src: '', caption: 'Pre-Wedding 3' },
        { src: '', caption: 'Engagement' },
        { src: '', caption: 'Together' },
        { src: '', caption: 'Love Story' }
    ]
};

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCountdown();
    initScrollAnimations();
    initGallery();
    initRSVP();
    initGuestBook();
    initGift();
    initMusic();
    initDarkMode();
    initSmoothScroll();
});

/* =====================================================
   NAVIGATION
   ===================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/* =====================================================
   COUNTDOWN TIMER
   ===================================================== */
function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date().getTime();
        const target = CONFIG.weddingDate.getTime();
        const difference = target - now;

        if (difference <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            document.querySelector('.countdown-message').innerHTML = '<iconify-icon icon="mdi:party-popper" style="vertical-align: middle;"></iconify-icon> Hari Bahagia Telah Tiba!';
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* =====================================================
   SCROLL ANIMATIONS
   ===================================================== */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-slide-up');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
}

/* =====================================================
   GALLERY LIGHTBOX
   ===================================================== */
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('galleryModal');
    const modalClose = document.getElementById('modalClose');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalCounter = document.getElementById('modalCounter');

    let currentIndex = 0;
    const totalImages = galleryItems.length;

    function openModal(index) {
        currentIndex = index;
        updateModalContent();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateModalContent() {
        const caption = CONFIG.galleryImages[currentIndex]?.caption || `Photo ${currentIndex + 1}`;
        modalCaption.textContent = caption;
        modalCounter.textContent = `${currentIndex + 1} / ${totalImages}`;
    }

    function navigateGallery(direction) {
        currentIndex += direction;
        if (currentIndex < 0) currentIndex = totalImages - 1;
        if (currentIndex >= totalImages) currentIndex = 0;
        updateModalContent();
    }

    // Event listeners
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openModal(index));
    });

    modalClose.addEventListener('click', closeModal);
    modalPrev.addEventListener('click', () => navigateGallery(-1));
    modalNext.addEventListener('click', () => navigateGallery(1));

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') navigateGallery(-1);
        if (e.key === 'ArrowRight') navigateGallery(1);
    });
}

/* =====================================================
   RSVP FORM
   ===================================================== */
function initRSVP() {
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpSuccess = document.getElementById('rsvpSuccess');

    // Load saved draft
    const savedDraft = localStorage.getItem('rsvpDraft');
    if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        document.getElementById('guestName').value = draft.name || '';
        document.getElementById('guestCount').value = draft.count || '';
        document.getElementById('attendance').value = draft.attendance || '';
        document.getElementById('guestMessage').value = draft.message || '';
    }

    // Auto-save draft
    const formInputs = rsvpForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            const draft = {
                name: document.getElementById('guestName').value,
                count: document.getElementById('guestCount').value,
                attendance: document.getElementById('attendance').value,
                message: document.getElementById('guestMessage').value
            };
            localStorage.setItem('rsvpDraft', JSON.stringify(draft));
        });
    });

    // Form submission
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('guestName').value.trim(),
            count: document.getElementById('guestCount').value,
            attendance: document.getElementById('attendance').value,
            message: document.getElementById('guestMessage').value.trim(),
            timestamp: new Date().toISOString()
        };

        // Validate
        if (!formData.name || !formData.count || !formData.attendance) {
            showToast('Mohon lengkapi semua field yang wajib diisi!');
            return;
        }

        // Save to guest book if has message
        if (formData.message) {
            saveToGuestBook(formData);
        }

        // Save RSVP
        const rsvpList = JSON.parse(localStorage.getItem('rsvpList') || '[]');
        rsvpList.push(formData);
        localStorage.setItem('rsvpList', JSON.stringify(rsvpList));

        // Clear draft
        localStorage.removeItem('rsvpDraft');

        // Show success
        rsvpForm.style.display = 'none';
        rsvpSuccess.style.display = 'block';

        // Update guest book display
        displayGuestBook();

        showToast('Terima kasih! Konfirmasi Anda telah diterima.');
    });
}

/* =====================================================
   GUEST BOOK
   ===================================================== */
let guestBookData = [];
let displayCount = 5;

function initGuestBook() {
    // Load existing wishes
    guestBookData = JSON.parse(localStorage.getItem('guestBookData') || '[]');

    // Add sample data if empty
    if (guestBookData.length === 0) {
        guestBookData = [
            {
                name: 'Keluarga Besar Wijaya',
                message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, wa rahmah. Barakallahu lakuma wa baraka alaikuma.',
                attendance: 'hadir',
                timestamp: new Date(Date.now() - 86400000).toISOString()
            },
            {
                name: 'Budi & Ani',
                message: 'Bahagia selalu untuk pasangan yang berbahagia! Semoga cinta kalian abadi hingga Jannah. Aamiin.',
                attendance: 'hadir',
                timestamp: new Date(Date.now() - 172800000).toISOString()
            }
        ];
        localStorage.setItem('guestBookData', JSON.stringify(guestBookData));
    }

    displayGuestBook();
    initGuestBookControls();
}

function displayGuestBook() {
    const listEl = document.getElementById('guestbookList');
    const emptyEl = document.getElementById('guestbookEmpty');
    const countEl = document.getElementById('wishCount');
    const paginationEl = document.getElementById('guestbookPagination');
    const sortEl = document.getElementById('sortWishes');

    // Sort data
    const sortOrder = sortEl.value;
    const sortedData = [...guestBookData].sort((a, b) => {
        const dateA = new Date(a.timestamp);
        const dateB = new Date(b.timestamp);
        return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    // Update count
    countEl.textContent = guestBookData.length;

    // Clear list
    listEl.innerHTML = '';

    if (sortedData.length === 0) {
        listEl.appendChild(emptyEl);
        paginationEl.style.display = 'none';
        return;
    }

    // Display items
    const itemsToShow = sortedData.slice(0, displayCount);
    itemsToShow.forEach(item => {
        const card = createGuestBookCard(item);
        listEl.appendChild(card);
    });

    // Show/hide pagination
    paginationEl.style.display = sortedData.length > displayCount ? 'block' : 'none';
}

function createGuestBookCard(data) {
    const card = document.createElement('div');
    card.className = 'guestbook-card animate-slide-up visible';

    const statusLabels = {
        hadir: 'Akan Hadir',
        belum_pasti: 'Belum Pasti',
        tidak_hadir: 'Tidak Hadir'
    };

    const date = new Date(data.timestamp);
    const formattedDate = date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    card.innerHTML = `
        <div class="guestbook-header">
            <div>
                <h4 class="guestbook-name">${escapeHtml(data.name)}</h4>
                <span class="guestbook-status ${data.attendance}">${statusLabels[data.attendance] || ''}</span>
            </div>
            <span class="guestbook-date">${formattedDate}</span>
        </div>
        <p class="guestbook-message">${escapeHtml(data.message)}</p>
    `;

    return card;
}

function initGuestBookControls() {
    const sortEl = document.getElementById('sortWishes');
    const loadMoreBtn = document.getElementById('loadMoreWishes');

    sortEl.addEventListener('change', () => {
        displayCount = 5;
        displayGuestBook();
    });

    loadMoreBtn.addEventListener('click', () => {
        displayCount += 5;
        displayGuestBook();
    });
}

function saveToGuestBook(data) {
    guestBookData.unshift(data);
    localStorage.setItem('guestBookData', JSON.stringify(guestBookData));
}

/* =====================================================
   DIGITAL GIFT
   ===================================================== */
function initGift() {
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.dataset.copy;

            try {
                await navigator.clipboard.writeText(textToCopy);
                showToast('Berhasil disalin ke clipboard!');

                // Visual feedback
                const originalText = btn.querySelector('.copy-text').textContent;
                btn.querySelector('.copy-text').textContent = 'Tersalin!';
                btn.querySelector('.copy-icon').innerHTML = '<iconify-icon icon="solar:check-circle-bold"></iconify-icon>';

                setTimeout(() => {
                    btn.querySelector('.copy-text').textContent = originalText;
                    btn.querySelector('.copy-icon').innerHTML = '<iconify-icon icon="solar:copy-bold"></iconify-icon>';
                }, 2000);
            } catch (err) {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = textToCopy;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showToast('Berhasil disalin ke clipboard!');
            }
        });
    });
}

/* =====================================================
   BACKGROUND MUSIC
   ===================================================== */
function initMusic() {
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = musicBtn.querySelector('.music-icon');

    // Create audio element
    const audio = new Audio();
    audio.src = 'assets/music.mp3'; // Uncomment and add your music file
    audio.loop = true;
    audio.volume = 0.5;

    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.classList.remove('playing');
            musicIcon.innerHTML = '<iconify-icon icon="mingcute:music-2-fill"></iconify-icon>';
        } else {
            audio.play().catch(() => {
                // Autoplay blocked
                showToast('Klik sekali lagi untuk memutar musik');
            });
            musicBtn.classList.add('playing');
            musicIcon.innerHTML = '<iconify-icon icon="mingcute:pause-fill"></iconify-icon>';
        }
        isPlaying = !isPlaying;
    });

    // Auto-play attempt on first interaction
    document.addEventListener('click', () => {
        if (!isPlaying) {
            // Optional: auto-play on first click anywhere
            // audio.play().then(() => {
            //     isPlaying = true;
            //     musicBtn.classList.add('playing');
            //     musicIcon.textContent = '♫';
            // }).catch(() => {});
        }
    }, { once: true });
}

/* =====================================================
   DARK MODE
   ===================================================== */
function initDarkMode() {
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = themeBtn.querySelector('.theme-icon');
    const html = document.documentElement;

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.dataset.theme = savedTheme;
        themeIcon.innerHTML = savedTheme === 'dark'
            ? '<iconify-icon icon="ph:sun-fill"></iconify-icon>'
            : '<iconify-icon icon="ph:moon-fill"></iconify-icon>';
    }

    themeBtn.addEventListener('click', () => {
        const currentTheme = html.dataset.theme;
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        html.dataset.theme = newTheme;
        localStorage.setItem('theme', newTheme);
        themeIcon.innerHTML = newTheme === 'dark'
            ? '<iconify-icon icon="ph:sun-fill"></iconify-icon>'
            : '<iconify-icon icon="ph:moon-fill"></iconify-icon>';
    });
}

/* =====================================================
   SMOOTH SCROLL
   ===================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* =====================================================
   UTILITIES
   ===================================================== */
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Utility: Format date
function formatDate(dateString) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CONFIG,
        showToast,
        escapeHtml,
        formatDate
    };
}
