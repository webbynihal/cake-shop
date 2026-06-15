window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if(hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 3000);
}

function initWhatsAppRedirect() {
    const waLinks = document.querySelectorAll('a[href*="wa.me"]');
    const waNotif = document.getElementById('wa-notification');
    const countdownEl = document.getElementById('wa-countdown');

    waLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            let targetUrl = this.href;
            const card = this.closest('.cake-card');
            
            // If it's a cake order, build dynamic message
            if (card) {
                const name = this.getAttribute('data-name');
                const weight = card.querySelector('.weight-select').value;
                const qty = card.querySelector('.qty-input').value;
                const message = `Hi Velvet Crumbs! I'd like to order ${qty} x ${name} (${weight}).`;
                targetUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
            }

            let count = 3;
            
            waNotif.classList.add('active');
            countdownEl.textContent = count;

            const countdownInterval = setInterval(() => {
                count--;
                countdownEl.textContent = count;
                
                if (count <= 0) {
                    clearInterval(countdownInterval);
                    window.location.href = targetUrl;
                }
            }, 1000);
        });
    });
}

function initQuantityHandlers() {
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.qty-input');
            let val = parseInt(input.value);
            if (this.classList.contains('plus')) {
                input.value = val + 1;
            } else if (val > 1) {
                input.value = val - 1;
            }
        });
    });
}

function initMenuExpand() {
    const expandBtn = document.getElementById('expand-menu-btn');
    const extraItems = document.querySelectorAll('.extra-item');
    if (expandBtn) {
        expandBtn.addEventListener('click', () => {
            const isHidden = extraItems[0].style.display === 'none' || extraItems[0].style.display === '';
            extraItems.forEach(item => {
                item.style.display = isHidden ? 'block' : 'none';
            });
            expandBtn.textContent = isHidden ? 'Show Less' : 'View Full Menu';
            setTimeout(reveal, 10); // थ्रेशोल्ड एनीमेशन ट्रिगर करें
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    reveal();
    initHeroSlider();
    initWhatsAppRedirect();
    initQuantityHandlers();
    initMenuExpand();
});