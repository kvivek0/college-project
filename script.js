// Panjab University Website Clone - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    initTabs();
    initCarouselDots();
});

// Hero Carousel
function initCarousel() {
    const slides = document.querySelectorAll('.hero-carousel .slide');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    
    if (slides.length === 0) return;

    let currentIndex = 0;
    let autoPlayInterval;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        currentIndex = (index + slides.length) % slides.length;
        slides[currentIndex].classList.add('active');
        updateDots();
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopAutoPlay(); startAutoPlay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopAutoPlay(); startAutoPlay(); });

    startAutoPlay();
    
    window.carouselShowSlide = showSlide;
}

// Carousel Dots
function initCarouselDots() {
    const slides = document.querySelectorAll('.hero-carousel .slide');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (!dotsContainer || slides.length === 0) return;

    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('data-index', i);
        dot.addEventListener('click', () => {
            if (window.carouselShowSlide) window.carouselShowSlide(i);
        });
        dotsContainer.appendChild(dot);
    });
}

function updateDots() {
    const slides = document.querySelectorAll('.hero-carousel .slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    let activeIndex = 0;
    
    slides.forEach((s, i) => {
        if (s.classList.contains('active')) activeIndex = i;
    });
    
    dots.forEach((d, i) => {
        d.classList.toggle('active', i === activeIndex);
    });
}

// Tabs
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });
}
