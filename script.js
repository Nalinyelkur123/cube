// Header Scroll Effect
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Counter Animation
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const suffix = element.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                if (suffix === 'x') {
                    element.textContent = Math.floor(current) + suffix;
                } else if (suffix === 'K+') {
                    element.textContent = Math.floor(current) + suffix;
                } else if (suffix === '%') {
                    element.textContent = Math.floor(current) + suffix;
                } else {
                    element.textContent = Math.floor(current);
                }
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        };
        
        updateCounter();
    }
    
    // Intersection Observer for counter animation
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                if (!statNumber.classList.contains('animated')) {
                    statNumber.classList.add('animated');
                    animateCounter(statNumber);
                }
            }
        });
    }, observerOptions);
    
    // Observe all stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
    
    // Observe all stat percentages (for statistics bar)
    const statPercentages = document.querySelectorAll('.stat-percentage[data-target]');
    statPercentages.forEach(stat => {
        observer.observe(stat);
    });
    
    // Track if user has scrolled - animations only work after user scrolls
    let userHasScrolled = false;
    let scrollTimeout;
    
    // Detect when user scrolls
    window.addEventListener('scroll', function() {
        if (!userHasScrolled && window.scrollY > 50) {
            userHasScrolled = true;
        }
        
        // Clear timeout and reset if user scrolls back to top
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (window.scrollY < 50) {
                // User scrolled back to top, allow hero animations
                userHasScrolled = true;
            }
        }, 100);
    }, { passive: true });
    
    // Scroll-triggered animations for all elements with animate-on-scroll class
    const animationObserverOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };
    
    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            // Only animate if user has scrolled AND element is intersecting
            if (entry.isIntersecting && userHasScrolled && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                // Apply the animation class based on existing classes
                if (entry.target.classList.contains('fade-in-up')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                } else if (entry.target.classList.contains('fade-in-down')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                } else if (entry.target.classList.contains('slide-in-left')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                } else if (entry.target.classList.contains('slide-in-right')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                } else if (entry.target.classList.contains('scale-in')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                } else if (entry.target.classList.contains('fade-in')) {
                    entry.target.style.opacity = '1';
                }
            }
        });
    }, animationObserverOptions);
    
    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
    
    // Hero section animations - only trigger after user scrolls
    const heroObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px'
    };
    
    const heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            // Only animate hero if user has scrolled
            if (entry.isIntersecting && userHasScrolled) {
                const heroSection = entry.target;
                const heroBadge = heroSection.querySelector('.badge-award');
                const heroTitle = heroSection.querySelector('.hero-title');
                const heroStats = heroSection.querySelector('.hero-stats');
                const heroButton = heroSection.querySelector('.btn-shop-now');
                
                if (heroBadge && !heroBadge.classList.contains('animated')) {
                    setTimeout(() => {
                        heroBadge.classList.add('animated');
                        heroBadge.style.opacity = '1';
                        heroBadge.style.transform = 'translateY(0)';
                    }, 100);
                }
                
                if (heroTitle && !heroTitle.classList.contains('animated')) {
                    setTimeout(() => {
                        heroTitle.classList.add('animated');
                        heroTitle.style.opacity = '1';
                        heroTitle.style.transform = 'translateY(0)';
                    }, 300);
                }
                
                if (heroStats && !heroStats.classList.contains('animated')) {
                    setTimeout(() => {
                        heroStats.classList.add('animated');
                        heroStats.style.opacity = '1';
                        heroStats.style.transform = 'translateY(0)';
                    }, 500);
                }
                
                if (heroButton && !heroButton.classList.contains('animated')) {
                    setTimeout(() => {
                        heroButton.classList.add('animated');
                        heroButton.style.opacity = '1';
                        heroButton.style.transform = 'translateY(0)';
                    }, 700);
                }
            }
        });
    }, heroObserverOptions);
    
    // Observe hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
    
    // Thumbnail Gallery Interaction
    // Handle thumbnail clicks
    const thumbnails = document.querySelectorAll('.thumbnail-img');
    const carousel = document.querySelector('#productCarousel');
    const bsCarousel = bootstrap.Carousel.getInstance(carousel) || new bootstrap.Carousel(carousel);
    
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            const slideTo = parseInt(this.getAttribute('data-bs-slide-to'));
            bsCarousel.to(slideTo);
            
            // Update active thumbnail
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Update active thumbnail when carousel slides
    carousel.addEventListener('slid.bs.carousel', function(event) {
        const activeIndex = event.to;
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        const matchingThumbnails = document.querySelectorAll(`[data-bs-slide-to="${activeIndex}"]`);
        if (matchingThumbnails.length > 0) {
            matchingThumbnails[0].classList.add('active');
        }
        
        // Update carousel indicators
        const indicators = document.querySelectorAll('.carousel-indicators-custom span');
        indicators.forEach((indicator, idx) => {
            if (idx === activeIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    });
    
    // Handle carousel indicator clicks
    const indicators = document.querySelectorAll('.carousel-indicators-custom span');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            bsCarousel.to(index);
        });
    });
    
    // Function to update subscription selection
    function updateSubscriptionSelection(isDouble) {
        // Update inside box subscription
        const singleSubRadio = document.getElementById('singleSub');
        const doubleSubRadio = document.getElementById('doubleSub');
        const singleSubCard = document.getElementById('singleSubCard');
        const doubleSubCard = document.getElementById('doubleSubCard');
        
        // Update outside box subscription
        const singleSubOutsideRadio = document.getElementById('singleSubOutside');
        const doubleSubOutsideRadio = document.getElementById('doubleSubOutside');
        const singleSubOutsideCard = document.getElementById('singleSubOutsideCard');
        const doubleSubOutsideCard = document.getElementById('doubleSubOutsideCard');
        
        // Update fragrance selections visibility
        const singleFragranceSelection = document.getElementById('singleFragranceSelection');
        const doubleFragranceSelections = document.getElementById('doubleFragranceSelections');
        
        if (isDouble) {
            // Select double subscription
            doubleSubRadio.checked = true;
            doubleSubOutsideRadio.checked = true;
            singleSubCard.classList.remove('active');
            singleSubCard.style.display = 'none';
            doubleSubCard.classList.add('active');
            doubleSubCard.style.display = 'block';
            // Show only inactive option (Single) outside
            singleSubOutsideCard.classList.remove('active');
            singleSubOutsideCard.style.display = 'block';
            doubleSubOutsideCard.classList.remove('active');
            doubleSubOutsideCard.style.display = 'none';
            singleFragranceSelection.style.display = 'none';
            doubleFragranceSelections.classList.add('show');
        } else {
            // Select single subscription
            singleSubRadio.checked = true;
            singleSubOutsideRadio.checked = true;
            singleSubCard.classList.add('active');
            singleSubCard.style.display = 'block';
            doubleSubCard.classList.remove('active');
            doubleSubCard.style.display = 'none';
            // Show only inactive option (Double) outside
            singleSubOutsideCard.classList.remove('active');
            singleSubOutsideCard.style.display = 'none';
            doubleSubOutsideCard.classList.remove('active');
            doubleSubOutsideCard.style.display = 'block';
            singleFragranceSelection.style.display = 'block';
            doubleFragranceSelections.classList.remove('show');
        }
    }
    
    // Subscription card selection inside box
    const subscriptionCards = document.querySelectorAll('.subscription-card');
    subscriptionCards.forEach(card => {
        card.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            if (radio) {
                const isDouble = radio.id === 'doubleSub';
                updateSubscriptionSelection(isDouble);
            }
        });
    });
    
    // Subscription card selection outside box
    const subscriptionCardsOutside = document.querySelectorAll('.subscription-card-outside');
    subscriptionCardsOutside.forEach(card => {
        card.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            if (radio) {
                const isDouble = radio.id === 'doubleSubOutside';
                updateSubscriptionSelection(isDouble);
            }
        });
    });
    
    // Initialize - show single fragrance selection by default
    updateSubscriptionSelection(false);
    
    // Function to setup fragrance card interactions
    function setupFragranceCards(containerSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        
        const fragranceCards = container.querySelectorAll('.fragrance-option-card');
        fragranceCards.forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.type !== 'radio') {
                    const radio = this.querySelector('input[type="radio"]');
                    if (radio) {
                        radio.checked = true;
                        radio.dispatchEvent(new Event('change'));
                    }
                }
            });
        });
        
        const fragranceRadios = container.querySelectorAll('input[type="radio"]');
        fragranceRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                const cards = container.querySelectorAll('.fragrance-option-card');
                cards.forEach(card => {
                    card.classList.remove('active');
                });
                this.closest('.fragrance-option-card').classList.add('active');
            });
        });
        
        // Set initial active state
        const checkedRadios = container.querySelectorAll('input[type="radio"]:checked');
        checkedRadios.forEach(radio => {
            radio.closest('.fragrance-option-card').classList.add('active');
        });
    }
    
    // Setup fragrance cards for single selection
    setupFragranceCards('#singleFragranceSelection');
    
    // Setup fragrance cards for double selections
    setupFragranceCards('#doubleFragranceSelections');
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing! We will send updates to ' + email);
                this.reset();
            }
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Add to cart button
    const addToCartBtn = document.querySelector('.btn-add-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const selectedSubscription = document.querySelector('input[name="subscription"]:checked');
            const selectedFragrance = document.querySelector('input[name="fragrance"]:checked');
            
            let message = 'Added to cart:\n';
            if (selectedSubscription) {
                message += 'Subscription: ' + selectedSubscription.nextElementSibling.textContent.trim() + '\n';
            }
            if (selectedFragrance) {
                message += 'Fragrance: ' + selectedFragrance.nextElementSibling.textContent.trim();
            }
            
            alert(message);
        });
    }
    
    // Shop Now buttons
    const shopNowButtons = document.querySelectorAll('.btn-shop-now');
    shopNowButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Scroll to product section
            const productSection = document.querySelector('.product-section');
            if (productSection) {
                productSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

