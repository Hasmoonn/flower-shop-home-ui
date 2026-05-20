document.addEventListener('DOMContentLoaded', () => {
    // --- Testimonial Slider Logic ---
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const prevTestimonialBtn = document.getElementById('prev-testimonial');
    const nextTestimonialBtn = document.getElementById('next-testimonial');
    let currentTestimonialSlide = 0;
    let testimonialInterval;

    function showTestimonialSlide(index) {
        testimonialSlides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.remove('opacity-0', 'z-0', 'pointer-events-none');
                slide.classList.add('opacity-100', 'z-10');
            } else {
                slide.classList.remove('opacity-100', 'z-10');
                slide.classList.add('opacity-0', 'z-0', 'pointer-events-none');
            }
        });
    }

    function nextTestimonial() {
        currentTestimonialSlide = (currentTestimonialSlide + 1) % testimonialSlides.length;
        showTestimonialSlide(currentTestimonialSlide);
    }

    function prevTestimonial() {
        currentTestimonialSlide = (currentTestimonialSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showTestimonialSlide(currentTestimonialSlide);
    }

    function startTestimonialShow() {
        testimonialInterval = setInterval(nextTestimonial, 4000);
    }

    function resetTestimonialShow() {
        clearInterval(testimonialInterval);
        startTestimonialShow();
    }

    if(nextTestimonialBtn && prevTestimonialBtn) {
        nextTestimonialBtn.addEventListener('click', () => {
            nextTestimonial();
            resetTestimonialShow();
        });

        prevTestimonialBtn.addEventListener('click', () => {
            prevTestimonial();
            resetTestimonialShow();
        });
        startTestimonialShow();
    }

    // --- Hero Slider Logic ---
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroPrevBtn = document.getElementById('hero-prev');
    const heroNextBtn = document.getElementById('hero-next');
    let currentHeroSlide = 0;
    let heroInterval;

    function showHeroSlide(index) {
        heroSlides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.remove('opacity-0', 'z-0', 'pointer-events-none');
                slide.classList.add('opacity-100', 'z-10');
            } else {
                slide.classList.remove('opacity-100', 'z-10');
                slide.classList.add('opacity-0', 'z-0', 'pointer-events-none');
            }
        });
    }

    function nextHeroSlide() {
        if(heroSlides.length > 0) {
            currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
            showHeroSlide(currentHeroSlide);
        }
    }

    function prevHeroSlide() {
        if(heroSlides.length > 0) {
            currentHeroSlide = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
            showHeroSlide(currentHeroSlide);
        }
    }

    function startHeroShow() {
        if(heroSlides.length > 0) {
            heroInterval = setInterval(nextHeroSlide, 4000);
        }
    }

    function resetHeroShow() {
        clearInterval(heroInterval);
        startHeroShow();
    }

    if(heroNextBtn && heroPrevBtn) {
        heroNextBtn.addEventListener('click', () => {
            nextHeroSlide();
            resetHeroShow();
        });

        heroPrevBtn.addEventListener('click', () => {
            prevHeroSlide();
            resetHeroShow();
        });
        startHeroShow();
    }

    // --- Filtering logic for Featured Items ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active styling from all buttons
            filterBtns.forEach(b => {
                b.classList.remove('border-[#ff5252]');
                b.classList.add('border-transparent');
            });
            
            // Add active styling to clicked button
            btn.classList.remove('border-transparent');
            btn.classList.add('border-[#ff5252]');

            const filterValue = btn.getAttribute('data-filter');

            productItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Mobile Menu Logic ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('-translate-x-full');
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('-translate-x-full');
        });
    }

    // --- Scroll Animations ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });
});
