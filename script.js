/**
 * Burkina Découverte - Interactivity Script
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Scrolled Effect
    const header = document.getElementById('header');
    const scrollThreshold = 50;

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Active Link Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Testimonial Carousel
    const track = document.querySelector('.testimonial-track');
    const slides = Array.from(track.children);
    let currentSlide = 0;

    function moveToSlide(index) {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    // Simple Auto-play for carousel
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        moveToSlide(currentSlide);
    }, 5000);

    // 5. Scroll to Top
    const scrollTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Search Functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const destCards = document.querySelectorAll('.dest-card');
    const destSection = document.getElementById('destinations');

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();

        if (query === "") {
            // Reset visibility if empty
            destCards.forEach(card => card.style.display = 'block');
            return;
        }

        let found = false;
        destCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();

            if (title.includes(query) || desc.includes(query)) {
                card.style.display = 'block';
                found = true;
            } else {
                card.style.display = 'none';
            }
        });

        // Scroll to destinations section to show results
        destSection.scrollIntoView({ behavior: 'smooth' });

        if (!found) {
            console.log("Aucune destination trouvée pour : " + query);
            // Optionally could show a "No results" message
        }
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // 7. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        if (navList.style.display === 'flex') {
            navList.style.display = 'none';
        } else {
            navList.style.display = 'flex';
            navList.style.flexDirection = 'column';
            navList.style.position = 'absolute';
            navList.style.top = '100%';
            navList.style.left = '0';
            navList.style.width = '100%';
            navList.style.background = 'white';
            navList.style.padding = '20px';
            navList.style.boxShadow = '0 10px 10px rgba(0,0,0,0.1)';
        }
    });

    // 8. Like Button Functionality
    const likeButtons = document.querySelectorAll('.like-btn');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            this.classList.toggle('active');

            // Pop effect
            if (this.classList.contains('active')) {
                this.classList.add('pop');
                setTimeout(() => this.classList.remove('pop'), 300);
            }
        });
    });
});
