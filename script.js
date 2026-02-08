// Powerfull Boy - Static Landing Page JavaScript
// With WhatsApp Integration, Carousel, and Sporty Animations

// ============================================
// WHATSAPP CONFIGURATION
// ============================================
const WHATSAPP_NUMBER = '9784736317';

// ============================================
// STATIC PRODUCTS DATA
// ============================================
const products = [
    {
        id: '1',
        name: 'Jumbo Almonds',
        description: 'Premium quality jumbo almonds, rich in nutrients and perfect for a healthy snack.',
        category: 'Dry Fruits',
        image: 'Jumbo Almond.jpg',
        featured: true
    },
    {
        id: '2',
        name: 'Premium Cashew Nuts',
        description: 'Hand-picked premium cashews with a rich, buttery taste. Perfect for snacking.',
        category: 'Dry Fruits',
        image: 'CASHEW NUTS.jpg',
        featured: true
    },
    {
        id: '3',
        name: 'Medium Cashew',
        description: 'Medium-sized cashews, perfect balance of taste and value.',
        category: 'Dry Fruits',
        image: 'Medium Cashew.jpg',
        featured: false
    },
    {
        id: '4',
        name: 'Premium Pista',
        description: 'High-quality pistachios, naturally roasted for the perfect crunch.',
        category: 'Dry Fruits',
        image: 'PISTA.jpg',
        featured: true
    },
    {
        id: '5',
        name: 'Walnut Kernels (Akhrot Giri)',
        description: 'Brain-boosting walnut kernels, omega-3 rich superfood.',
        category: 'Dry Fruits',
        image: 'WALNUT KERNELS - Akhrot Giri.jpg',
        featured: false
    },
    {
        id: '6',
        name: 'Mamra Almonds',
        description: 'Traditional Mamra almonds, pure and organic. Premium quality guaranteed.',
        category: 'Dry Fruits',
        image: 'mamra.jpg',
        featured: false
    },
    {
        id: '7',
        name: 'Makhana (Lotus Seeds)',
        description: 'KAMAL PISTA Lotus Seeds - Healthy, low-calorie snacking option.',
        category: 'Dry Fruits',
        image: 'KAMAL PISTA Lotus Seeds - Makhana.jpg',
        featured: false
    },
    {
        id: '8',
        name: 'Non-Alcoholic Beer',
        description: 'Premium non-alcoholic beer for health-conscious individuals. Great taste, zero guilt.',
        category: 'Beverages',
        image: 'Non-Alcoholic Beer.jpg',
        featured: true
    },
    {
        id: '9',
        name: 'Pure Shilajit',
        description: 'Himalayan pure shilajit for energy, stamina, and vitality. 100% natural.',
        category: 'Supplements',
        image: 'shilajit.jpg',
        featured: true
    },
    {
        id: '10',
        name: 'Premium Protein Powder',
        description: 'High-quality protein powder for athletes and fitness enthusiasts. Build muscle fast.',
        category: 'Protein',
        image: 'protein powder-img.jpg',
        featured: true
    }
];

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {
    loadingScreen: document.getElementById('loadingScreen'),
    loadingBar: document.getElementById('loadingBar'),
    productsContainer: document.getElementById('productsContainer'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    navbar: document.getElementById('mainNavbar'),
    heroSlides: document.querySelectorAll('.hero-slide'),
    carouselIndicators: document.querySelectorAll('.indicator')
};

// ============================================
// LOADING SCREEN
// ============================================
let loadingProgress = 0;

function updateLoadingBar() {
    if (loadingProgress < 100) {
        loadingProgress += Math.random() * 15 + 5;
        if (loadingProgress > 100) loadingProgress = 100;
        elements.loadingBar.style.width = loadingProgress + '%';
        
        if (loadingProgress < 100) {
            setTimeout(updateLoadingBar, 150);
        } else {
            setTimeout(hideLoadingScreen, 500);
        }
    }
}

function hideLoadingScreen() {
    elements.loadingScreen.classList.add('fade-out');
    document.body.classList.add('loaded');
    setTimeout(() => {
        elements.loadingScreen.style.display = 'none';
        initializeAnimations();
    }, 600);
}

// ============================================
// HERO CAROUSEL
// ============================================
let currentSlide = 0;
let carouselInterval;
const slideCount = 3;

function goToSlide(index) {
    // Remove active from current slide
    elements.heroSlides[currentSlide].classList.remove('active');
    elements.carouselIndicators[currentSlide].classList.remove('active');
    
    // Update current slide
    currentSlide = index;
    if (currentSlide >= slideCount) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slideCount - 1;
    
    // Add active to new slide
    elements.heroSlides[currentSlide].classList.add('active');
    elements.carouselIndicators[currentSlide].classList.add('active');
    
    // Reset interval
    resetCarouselInterval();
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000);
}

function resetCarouselInterval() {
    clearInterval(carouselInterval);
    startCarousel();
}

// ============================================
// WHATSAPP INTEGRATION
// ============================================
function orderOnWhatsApp(productName, category) {
    const message = encodeURIComponent(
`Hello! I would like to order:

🛒 Product: ${productName}
📦 Category: ${category}

Please provide pricing and availability details.

Thank you!`
    );
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// ============================================
// PRODUCTS DISPLAY
// ============================================
function displayProducts(productsToShow) {
    if (!elements.productsContainer) return;

    elements.productsContainer.innerHTML = productsToShow.map((product, index) => `
        <div class="product-card animate-scale-in" style="animation-delay: ${index * 0.1}s" role="listitem" onclick="orderOnWhatsApp('${product.name}', '${product.category}')">
            <div class="product-image-container">
                <img src="${product.image}" 
                     class="product-img" 
                     alt="${product.name}" 
                     loading="lazy">
                ${product.featured ? '<span class="product-badge"><i class="fas fa-star me-1"></i>Featured</span>' : ''}
                <div class="product-overlay">
                    <div class="order-btn">
                        <i class="fab fa-whatsapp me-2"></i>Order Now
                    </div>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h5 class="product-name">${product.name}</h5>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <button class="btn-order-whatsapp">
                        <i class="fab fa-whatsapp me-2"></i>Order via WhatsApp
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Reinitialize animations for new products
    initProductAnimations();
}

function filterProducts(category) {
    let filtered = products;
    
    if (category !== 'all') {
        filtered = products.filter(p => 
            p.category.toLowerCase().replace(/\s+/g, '-') === category
        );
    }
    
    displayProducts(filtered);
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Filter buttons
    elements.filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            elements.filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Filter products
            filterProducts(e.target.dataset.category);
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (elements.navbar) {
            if (window.scrollY > 50) {
                elements.navbar.classList.add('scrolled');
            } else {
                elements.navbar.classList.remove('scrolled');
            }
        }
    });
    
    // Keyboard navigation for carousel
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });
}

// ============================================
// ANIMATIONS
// ============================================
function initializeAnimations() {
    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-fade-in, .animate-fade-in-up, .animate-slide-in, .animate-slide-in-right, .animate-scale-in').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
    
    // Add parallax effect to hero section
    initParallaxEffect();
    
    // Add energy lines animation
    createEnergyLines();
}

function initProductAnimations() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImages = document.querySelectorAll('.hero-image img');
        heroImages.forEach(img => {
            const rate = scrolled * -0.3;
            img.style.transform = `translateY(${rate}px)`;
        });
    });
}

function createEnergyLines() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    for (let i = 0; i < 5; i++) {
        const line = document.createElement('div');
        line.className = 'energy-line';
        line.style.animationDelay = `${i * 0.5}s`;
        line.style.top = `${20 + i * 15}%`;
        heroSection.appendChild(line);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Start loading animation
    updateLoadingBar();
    
    // Display all products
    displayProducts(products);
    
    // Setup event listeners
    setupEventListeners();
    
    // Start hero carousel
    startCarousel();
});

// Add smooth reveal animation on page load
window.addEventListener('load', () => {
    document.body.classList.add('page-loaded');
});
