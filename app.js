

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Native JS Carousel ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const nextBtn = document.getElementById('carouselNext');
    const prevBtn = document.getElementById('carouselPrev');
    const dotsContainer = document.getElementById('carouselDots');
    
    let currentIndex = 0;
    let autoPlayInterval;
    const intervalTime = 4000;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(document.querySelectorAll('.dot'));

    function updateCarousel() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            dots[index].classList.remove('active');
            if (index === currentIndex) {
                slide.classList.add('active');
                dots[index].classList.add('active');
                
                // If it's a video, try to replay
                const video = slide.querySelector('video');
                if (video) {
                    video.currentTime = 0;
                    video.play().catch(e => console.log("Auto-play prevented by browser"));
                }
            } else {
                // If it's a video, pause others
                const video = slide.querySelector('video');
                if (video) video.pause();
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
        updateCarousel();
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    // Auto-play and pause on hover
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, intervalTime);
    }

    function resetInterval() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    const carouselContainer = document.getElementById('myCarousel');
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval); // Pause on hover
    });
    
    carouselContainer.addEventListener('mouseleave', () => {
        startAutoPlay(); // Resume on leave
    });

    // Initialize auto-play
    startAutoPlay();


    // --- 2. Native JS Form Validation ---
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccessMsg');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default submission
        let isValid = true;

        // Get form elements
        const nameInput = document.getElementById('userName');
        const emailInput = document.getElementById('userEmail');
        const subjectSelect = document.getElementById('userSubject');
        const messageInput = document.getElementById('userMessage');

        // Validate name (cannot be empty, at least 2 characters)
        if (nameInput.value.trim().length < 2) {
            setError(nameInput);
            isValid = false;
        } else {
            removeError(nameInput);
        }

        // Validate email (simple regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            setError(emailInput);
            isValid = false;
        } else {
            removeError(emailInput);
        }

        // Validate subject (must be selected)
        if (subjectSelect.value === "") {
            setError(subjectSelect);
            isValid = false;
        } else {
            removeError(subjectSelect);
        }

        // Validate message (at least 10 characters)
        if (messageInput.value.trim().length < 10) {
            setError(messageInput);
            isValid = false;
        } else {
            removeError(messageInput);
        }

        // If all validations pass
        if (isValid) {
            // Simulate sending
            const btn = contactForm.querySelector('button[type="submit"]');
            btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
            btn.disabled = true;

            setTimeout(() => {
                successMsg.classList.remove('d-none');
                contactForm.reset();
                btn.innerHTML = 'Send Message';
                btn.disabled = false;
                
                // Hide success message after 3 seconds
                setTimeout(() => {
                    successMsg.classList.add('d-none');
                }, 3000);
            }, 1500);
        }
    });

    function setError(inputElement) {
        // Find parent .form-group and add .has-error class to trigger red border and error message display
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.add('has-error');
    }

    function removeError(inputElement) {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.remove('has-error');
    }

    // Real-time error removal (when user starts typing again)
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if(input.closest('.form-group').classList.contains('has-error')){
                removeError(input);
            }
        });
    });
});


// ==========================================
// Phase 4: Vue.js Reactive Implementation (Portfolio Management)
// ==========================================
const { createApp } = Vue;

createApp({
    data() {
        return {
            isLoading: true,
            searchQuery: '',
            currentFilter: 'all',
            // Mock project data (grounded student practice projects)
            projects: [
                {
                    id: 1,
                    title: 'Campus Second-hand Book Trading Station',
                    desc: 'A single-page application built with Vue 3 to help students trade old books.',
                    category: 'web',
                    status: 'completed',
                    image: 'assets/images/portfolio-1.jpg',
                    link: '#'
                },
                {
                    id: 2,
                    title: 'Minimalist Pomodoro Timer UI',
                    desc: 'Spent half a day over the weekend designing this interface, looks quite comfortable.',
                    category: 'ui',
                    status: 'ongoing',
                    image: 'assets/images/portfolio-2.jpg',
                    link: '#'
                },
                {
                    id: 3,
                    title: 'Brand Website Clone',
                    desc: 'Purely hand-coded HTML+CSS, pixel-perfect responsive clone of Apple\'s official website.',
                    category: 'web',
                    status: 'completed',
                    image: 'assets/images/portfolio-3.jpg',
                    link: '#'
                },
                {
                    id: 4,
                    title: 'Weather Forecast Mini-program',
                    desc: 'Called a free API to check the weather across the country.',
                    category: 'web',
                    status: 'planned',
                    image: 'assets/images/portfolio-1.jpg',
                    link: '#'
                },
                {
                    id: 5,
                    title: 'Personal Blog UI Redesign',
                    desc: 'Thought the old blog was too ugly, redesigned it with a card-based layout.',
                    category: 'ui',
                    status: 'completed',
                    image: 'assets/images/portfolio-5.jpg',
                    link: '#'
                },
                {
                    id: 6,
                    title: 'Movie Info Final Project',
                    desc: 'Midterm final project, a single page pieced together using Bootstrap.',
                    category: 'web',
                    status: 'ongoing',
                    image: 'assets/images/portfolio-6.jpg',
                    link: '#'
                }
            ]
        };
    },
    computed: {
        // Computed property: filter projects based on search query and category
        filteredProjects() {
            return this.projects.filter(project => {
                const matchCategory = this.currentFilter === 'all' || project.category === this.currentFilter;
                const matchSearch = project.title.toLowerCase().includes(this.searchQuery.toLowerCase()) || 
                                    project.desc.toLowerCase().includes(this.searchQuery.toLowerCase());
                return matchCategory && matchSearch;
            });
        }
    },
    mounted() {
        // Simulate data loading delay to show v-show loading state
        setTimeout(() => {
            this.isLoading = false;
        }, 800);
    }
}).mount('#vue-app');
