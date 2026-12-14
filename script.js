/* =========================================
   SMOOTH SCROLLING
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* =========================================
   NAVBAR SCROLL EFFECT
   ========================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

/* =========================================
   MOBILE MENU TOGGLE
   ========================================= */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#1A1A1A';
        navLinks.style.padding = '20px';
        navLinks.style.textAlign = 'center';
        navLinks.style.borderBottom = '1px solid #333';
    }
});

/* =========================================
   SCROLL REVEAL ANIMATIONS (WALANG GINALAW DITO)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
    const sectionTitles = document.querySelectorAll('.section-title');
    const sectionSubs = document.querySelectorAll('.section-subtitle');
    const cards = document.querySelectorAll('.card');
    const galleryItems = document.querySelectorAll('.photo-card');

    sectionTitles.forEach(title => title.classList.add('reveal'));
    sectionSubs.forEach(sub => sub.classList.add('reveal'));

    cards.forEach((card, index) => {
        card.classList.add('reveal');
        if (index % 2 === 0) card.classList.add('reveal-delay-1');
        if (index % 2 === 1) card.classList.add('reveal-delay-2');
    });

    galleryItems.forEach((item, index) => {
        item.classList.add('reveal');
        if (index % 4 === 0) item.classList.add('reveal-delay-1');
        if (index % 4 === 1) item.classList.add('reveal-delay-2');
        if (index % 4 === 2) item.classList.add('reveal-delay-3');
        if (index % 4 === 3) item.classList.add('reveal-delay-4');
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

/* =========================================
   GALLERY FILTERS (DITO ANG FIX!)
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const photoCards = document.querySelectorAll('.photo-card');

    // 1. I-HIDE AGAD ANG MGA GROUP PHOTOS PAGKA-LOAD NG PAGE
    // Kasi naka-default active tayo sa "Tech Company Visits"
    photoCards.forEach(card => {
        if (card.dataset.category === 'group') {
            card.classList.add('hidden');
        }
    });

    // 2. FILTER LOGIC PAG PININDOT ANG MGA BUTTONS
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button styling
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            // I-loop lahat ng cards
            photoCards.forEach(card => {
                const category = card.dataset.category;
                
                // Kung tugma ang category sa pinindot na button, ipakita
                if (category === filter) {
                    card.classList.remove('hidden');
                    // Trigger re-entry animation
                    card.classList.remove('active');
                    setTimeout(() => card.classList.add('active'), 10);
                } else {
                    // Kung hindi tugma, itago
                    card.classList.add('hidden');
                }
            });
        });
    });
});

/* =========================================
   GALLERY LIGHTBOX (with title + description)
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const photoCards = document.querySelectorAll('.photo-card');

    photoCards.forEach(card => {
        card.addEventListener('click', function () {
            const img = this.querySelector('img');
            const title = this.querySelector('figcaption h3')?.innerText || '';
            const desc = this.querySelector('figcaption p')?.innerHTML || '';

            // Overlay
            const overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';

            // Wrapper
            const content = document.createElement('div');
            content.className = 'lightbox-content';

            // Image
            const enlargedImg = document.createElement('img');
            enlargedImg.src = img.src;
            enlargedImg.alt = img.alt || 'Enlarged tour photo';

            // Caption
            const caption = document.createElement('div');
            caption.className = 'lightbox-caption';
            caption.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;

            content.appendChild(enlargedImg);
            content.appendChild(caption);
            overlay.appendChild(content);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';

            // Animate in
            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                enlargedImg.style.transform = 'scale(1)';
            });

            // Close function
            const closeLightbox = () => {
                overlay.style.opacity = '0';
                enlargedImg.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    if (overlay.parentNode) document.body.removeChild(overlay);
                    document.body.style.overflow = '';
                }, 300);
            };

            overlay.addEventListener('click', closeLightbox);
            
            const handleEsc = (e) => {
                if (e.key === 'Escape') {
                    closeLightbox();
                    document.removeEventListener('keydown', handleEsc);
                }
            };
            document.addEventListener('keydown', handleEsc);
            overlay.addEventListener('click', () => {
                document.removeEventListener('keydown', handleEsc);
            });
        });
    });
});

/* =========================================
   JOURNAL PICTURES LIGHTBOX
   ========================================= */
function openJournalLightbox(imgElement) {
    // Kunin ang link ng picture at kung anong Day siya nabibilang
    const imgSrc = imgElement.src;
    const altText = imgElement.alt;
    
    // Hanapin yung title (h3) at paragraph (p) sa loob ng card kung saan galing yung picture
    const card = imgElement.closest('.card');
    const titleText = card.querySelector('h3').innerText;
    const descText = card.querySelector('p').innerText;

    // Gumawa ng Lightbox overlay (kagaya ng sa Gallery mo)
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';

    const content = document.createElement('div');
    content.className = 'lightbox-content';

    const enlargedImg = document.createElement('img');
    enlargedImg.src = imgSrc;
    enlargedImg.alt = altText;

    const caption = document.createElement('div');
    caption.className = 'lightbox-caption';
    
    // Dito natin ilalagay yung Title at yung text mula sa Journal card mo
    caption.innerHTML = `<h3>${titleText}</h3><p>${descText}</p>`;

    content.appendChild(enlargedImg);
    content.appendChild(caption);
    overlay.appendChild(content);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    // Animation para lumabas
    requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        enlargedImg.style.transform = 'scale(1)';
    });

    // Function para isara pag clinick yung background o pinindot Esc
    const closeLightbox = () => {
        overlay.style.opacity = '0';
        enlargedImg.style.transform = 'scale(0.9)';
        setTimeout(() => {
            if (overlay.parentNode) document.body.removeChild(overlay);
            document.body.style.overflow = '';
        }, 300);
    };

    overlay.addEventListener('click', closeLightbox);
    
    const handleEsc = (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
}