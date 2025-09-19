// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link (but don't prevent navigation)
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', (e) => {
    // Only close mobile menu, don't prevent default navigation
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Smooth scrolling for internal anchor links only
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Only prevent default for internal anchor links (not external page links)
        const href = this.getAttribute('href');
        if (href.startsWith('#') && href !== '#') {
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

// Add to cart functionality
document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.btn-primary');
    addToCartButtons.forEach(button => {
        if (button.textContent === 'Add to Cart') {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const productCard = this.closest('.product-card');
                if (productCard) {
                    const productName = productCard.querySelector('h3').textContent;
                    const productDescription = productCard.querySelector('.product-description').textContent;
                    const productPrice = productCard.querySelector('.product-price').textContent;
                    
                    console.log('First addToCart - Product data extracted:', {
                        productName,
                        productDescription,
                        productPrice
                    });
                    
                    // Parse price
                    const price = parseFloat(productPrice.replace('$', ''));
                    
                    // Create cart item object
                    const cartItem = {
                        name: productName,
                        description: productDescription,
                        price: price,
                        quantity: 1,
                        image: productCard.querySelector('.product-img').src.split('/').pop() // Get just the filename
                    };
                    
                    // Add to cart
                    addToCart(cartItem);
                    
                    // Show success notification
                    showNotification(`${productName} added to cart!`, 'success');
                    
                    // Update cart icon
                    updateCartIcon();
                    
                    // Add visual feedback
                    this.textContent = 'Added!';
                    this.style.background = '#4CAF50';
                    
                    setTimeout(() => {
                        this.textContent = 'Add to Cart';
                        this.style.background = '';
                    }, 2000);
                }
            });
        }
    });
    
    // Update cart icon on page load
    updateCartIcon();
});

// Newsletter form submission
const newsletterForms = document.querySelectorAll('.newsletter-form, .footer-newsletter');
newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (validateEmail(email)) {
            showNotification('Thank you for subscribing!', 'success');
            this.reset();
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (name && email && message && validateEmail(email)) {
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            this.reset();
        } else {
            showNotification('Please fill in all fields correctly.', 'error');
        }
    });
}

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Cart functions (old duplicate function removed)

// Update cart icon (placeholder function)
function updateCartIcon() {
    const cartIcon = document.querySelector('.fa-shopping-cart');
    if (cartIcon) {
        try {
            // Get cart data
            const cart = JSON.parse(localStorage.getItem('mirmiaCart')) || [];
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            // Remove existing cart count
            const existingCount = cartIcon.parentElement.querySelector('.cart-count');
            if (existingCount) {
                existingCount.remove();
            }
            
            // Add cart count if items exist
            if (totalItems > 0) {
                const cartCount = document.createElement('span');
                cartCount.className = 'cart-count';
                cartCount.textContent = totalItems;
                cartCount.style.cssText = `
                    position: absolute;
                    top: -8px;
                    right: -8px;
                    background: #e74c3c;
                    color: white;
                    border-radius: 50%;
                    width: 20px;
                    height: 20px;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                `;
                
                cartIcon.parentElement.style.position = 'relative';
                cartIcon.parentElement.appendChild(cartCount);
            }
            
            // Add a small animation
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 200);
        } catch (error) {
            console.error('Error updating cart icon:', error);
        }
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .product-card, .service-card, .testimonial-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Product image hover effects
document.querySelectorAll('.product-card').forEach(card => {
    const image = card.querySelector('.product-image');
    
    card.addEventListener('mouseenter', () => {
        image.style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Search functionality (placeholder)
const searchIcon = document.querySelector('.fa-search');
if (searchIcon) {
    searchIcon.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Search functionality coming soon!', 'info');
    });
}

// User account functionality (placeholder)
const userIcon = document.querySelector('.fa-user');
if (userIcon) {
    userIcon.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Account features coming soon!', 'info');
    });
}

// Images will now display normally without loading animation
// This prevents the disappearing image issue

// Form input focus effects
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// Add CSS for notification styles
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
    
    .notification-message {
        flex: 1;
    }
`;

document.head.appendChild(notificationStyles);

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    console.log('MIRMIA website loaded successfully!');
    
    // Check for common issues
    checkForIssues();
    
    // Ensure logo is always visible and animated
    const logo = document.querySelector('.logo-link');
    const logoImg = document.querySelector('.logo-img');
    
    if (logo && logoImg) {
        // Make sure logo is visible immediately
        logo.style.opacity = '1';
        logo.style.transform = 'translateY(0)';
        logoImg.style.opacity = '1';
        
        // Add a subtle entrance animation
        logo.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        logoImg.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        // Add a subtle glow effect to the logo
        const currentFilter = logoImg.style.filter || '';
        logoImg.style.filter = currentFilter + ' drop-shadow(0 0 10px rgba(139, 90, 60, 0.1))';
    }
});

// Function to check for common issues
function checkForIssues() {
    // Check if external resources loaded
    const fontAwesomeLoaded = document.querySelector('link[href*="font-awesome"]');
    if (!fontAwesomeLoaded) {
        console.warn('Font Awesome may not have loaded properly');
    }
    
    // Check if Google Fonts loaded
    const googleFontsLoaded = document.querySelector('link[href*="fonts.googleapis.com"]');
    if (!googleFontsLoaded) {
        console.warn('Google Fonts may not have loaded properly');
    }
    
    // Check localStorage availability
    try {
        localStorage.setItem('test', 'test');
        localStorage.removeItem('test');
        console.log('localStorage is available');
    } catch (e) {
        console.error('localStorage is not available:', e);
    }
    
    // Check for CORS issues
    if (window.location.protocol === 'file:') {
        console.log('Running from file:// protocol');
    } else {
        console.log('Running from web server:', window.location.protocol);
    }
}

// Hero Carousel Functionality
function initHeroCarousel() {
    const images = document.querySelectorAll('.hero-product-image');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    const totalSlides = images.length;

    console.log('Initializing hero carousel:', totalSlides, 'images found');
    
    // Ensure at least one image is visible
    if (images.length > 0) {
        images[0].classList.add('active');
        if (indicators.length > 0) {
            indicators[0].classList.add('active');
        }
    }

    // Auto-rotate carousel every 4 seconds
    function nextSlide() {
        images[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide + 1) % totalSlides;
        
        images[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    // Handle indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            images[currentSlide].classList.remove('active');
            indicators[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            images[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
        });
    });

    // Start auto-rotation (but not on mobile to save battery)
    if (images.length > 1 && window.innerWidth > 768) {
        setInterval(nextSlide, 4000); // Change slide every 4 seconds
        console.log('Auto-rotation enabled for desktop');
    } else {
        console.log('Auto-rotation disabled for mobile or single image');
    }
    
    // Add touch support for mobile
    if ('ontouchstart' in window) {
        let startX = 0;
        let endX = 0;
        
        const carouselContainer = document.querySelector('.carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            });
            
            carouselContainer.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].clientX;
                const diff = startX - endX;
                
                if (Math.abs(diff) > 50) { // Minimum swipe distance
                    if (diff > 0) {
                        // Swipe left - next slide
                        nextSlide();
                    } else {
                        // Swipe right - previous slide
                        previousSlide();
                    }
                }
            });
        }
    }
    
    // Previous slide function
    function previousSlide() {
        images[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        currentSlide = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
        
        images[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
}

// Add item to cart
function addToCart(item) {
    console.log('addToCart called with:', item);
    console.log('Item properties:', {
        name: item.name,
        nameType: typeof item.name,
        description: item.description,
        price: item.price,
        priceType: typeof item.price,
        image: item.image
    });
    
    // Get existing cart or create new one
    let cart = JSON.parse(localStorage.getItem('mirmiaCart')) || [];
    console.log('Current cart:', cart);
    
    // Ensure cart is an array of objects, not strings
    cart = cart.filter(cartItem => typeof cartItem === 'object' && cartItem !== null);
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(cartItem => cartItem.name === item.name);
    console.log('Existing item index:', existingItemIndex);
    
    if (existingItemIndex > -1) {
        // Update quantity if item already exists
        cart[existingItemIndex].quantity += 1;
        console.log('Updated existing item quantity');
    } else {
        // Add new item to cart with proper structure
        const cartItem = {
            name: item.name,
            description: item.description || '',
            price: item.price || 0,
            quantity: 1,
            image: item.image || ''
        };
        
        // Validate the cart item before adding
        if (!cartItem.name || cartItem.name.trim() === '') {
            console.error('Cannot add item without name:', cartItem);
            return;
        }
        
        if (cartItem.price < 0) {
            console.error('Cannot add item with negative price:', cartItem);
            return;
        }
        
        cart.push(cartItem);
        console.log('Added new item to cart:', cartItem);
    }
    
    console.log('Cart after update:', cart);
    console.log('Cart items details:', cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        hasDescription: !!item.description,
        hasImage: !!item.image
    })));
    
    // Save to localStorage
    localStorage.setItem('mirmiaCart', JSON.stringify(cart));
    console.log('Cart saved to localStorage');
    
    // Update cart icon
    updateCartIcon();
}

// Update cart icon with count
function updateCartIcon() {
    console.log('updateCartIcon called');
    const cartIcon = document.querySelector('.fa-shopping-cart');
    console.log('Cart icon found:', cartIcon);
    
    if (cartIcon) {
        try {
            const cart = JSON.parse(localStorage.getItem('mirmiaCart')) || [];
            console.log('Raw cart data:', cart);
            
            // Filter out any invalid items and ensure proper structure
            const validCart = cart.filter(item => 
                typeof item === 'object' && 
                item !== null && 
                typeof item.quantity === 'number' && 
                item.quantity > 0
            );
            
            console.log('Valid cart items:', validCart);
            
            // Calculate total items with proper error handling
            const totalItems = validCart.reduce((sum, item) => {
                const quantity = parseInt(item.quantity) || 0;
                return sum + quantity;
            }, 0);
            
            console.log('Total items in cart:', totalItems);
            
            // Remove existing cart count
            const existingCount = cartIcon.parentElement.querySelector('.cart-count');
            if (existingCount) {
                existingCount.remove();
                console.log('Removed existing cart count');
            }
            
            // Add cart count if items exist
            if (totalItems > 0) {
                const cartCount = document.createElement('span');
                cartCount.className = 'cart-count';
                cartCount.textContent = totalItems;
                cartCount.style.cssText = `
                    position: absolute;
                    top: -8px;
                    right: -8px;
                    background: #4CAF50;
                    color: white;
                    border-radius: 50%;
                    width: 20px;
                    height: 20px;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    border: 2px solid white;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                `;
                
                cartIcon.parentElement.style.position = 'relative';
                cartIcon.parentElement.appendChild(cartCount);
                console.log('Added cart count badge with count:', totalItems);
            } else {
                console.log('No items in cart, no badge added');
            }
        } catch (error) {
            console.error('Error updating cart icon:', error);
            // Clear potentially corrupted cart data
            localStorage.removeItem('mirmiaCart');
        }
    } else {
        console.error('Cart icon not found!');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);
}

// Product Card Link Handling
function initProductCardLinks() {
    // Handle Add to Cart button clicks within product cards
    document.addEventListener('click', (e) => {
        console.log('Click detected:', e.target);
        console.log('Target classes:', e.target.classList);
        console.log('Target text:', e.target.textContent);
        
        // Check if it's an Add to Cart button (but not product detail page button or contact form)
        if (e.target.classList.contains('btn-primary') && e.target.textContent.trim() === 'Add to Cart' && !e.target.classList.contains('add-to-cart-detail') && e.target.type !== 'submit' && !e.target.closest('#contact-form') && !e.target.closest('#home-contact-form')) {
            console.log('Add to Cart button clicked!');
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            
            // Get the product information from the parent card
            const productCard = e.target.closest('.product-card');
            console.log('Product card found:', productCard);
            
            if (productCard) {
                const productName = productCard.querySelector('h3').textContent;
                const productDescription = productCard.querySelector('.product-description').textContent;
                const productPrice = productCard.querySelector('.product-price').textContent.replace('$', '');
                const productImage = productCard.querySelector('.product-img').src;
                
                console.log('Product data:', { productName, productDescription, productPrice, productImage });
                
                // Create cart item object
                const cartItem = {
                    name: productName,
                    description: productDescription,
                    price: parseFloat(productPrice),
                    quantity: 1,
                    image: productImage.split('/').pop() // Get just the filename
                };
                
                console.log('Cart item created:', cartItem);
                
                // Add to cart
                addToCart(cartItem);
                
                // Show notification
                showNotification(`${productName} added to cart!`, 'success');
                
                return false; // Prevent default behavior
            } else {
                console.error('Product card not found!');
            }
        }
    }, true); // Use capture phase to ensure we catch the event first
}

// Product Detail Page Functionality
function initProductDetailPage() {
    // Handle Add to Cart button in product detail page
    const addToCartBtn = document.querySelector('.add-to-cart-detail .btn-primary');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const productName = document.getElementById('product-name').textContent;
            const productPrice = document.getElementById('product-price').textContent.replace('$', '');
            const productDescription = document.getElementById('product-description').textContent;
            const productImage = document.getElementById('main-product-image').src;
            
            // Create cart item object
            const cartItem = {
                name: productName,
                description: productDescription,
                price: parseFloat(productPrice),
                quantity: 1,
                image: productImage.split('/').pop() // Get just the filename
            };
            
            // Add to cart
            addToCart(cartItem);
            
            // Show notification
            showNotification(`${productName} added to cart!`, 'success');
        });
    }
}

// Clear cart function
function clearCart() {
    // Clear cart from localStorage
    localStorage.removeItem('mirmiaCart');
    
    // Update cart icon
    updateCartIcon();
    
    // Show success notification
    showNotification('Cart cleared successfully!', 'success');
    
    console.log('Cart cleared');
    
    // If we're on the cart page, redirect to shop
    if (window.location.pathname.includes('cart.html')) {
        setTimeout(() => {
            window.location.href = 'shop.html';
        }, 2000);
    }
}

// Fix corrupted cart data function
function fixCartData() {
    try {
        const cart = JSON.parse(localStorage.getItem('mirmiaCart')) || [];
        console.log('Checking cart data integrity...');
        
        // Check if cart contains invalid data
        const hasInvalidData = cart.some(item => typeof item === 'string' || !item.quantity);
        
        if (hasInvalidData) {
            console.log('Invalid cart data detected, clearing cart...');
            localStorage.removeItem('mirmiaCart');
            updateCartIcon();
            return true;
        }
        
        return false;
    } catch (error) {
        console.error('Error checking cart data:', error);
        localStorage.removeItem('mirmiaCart');
        updateCartIcon();
        return true;
    }
}

// Test function to manually add an item to cart
function testAddToCart() {
    const testItem = {
        name: "MIRMIA Eye Serum",
        description: "Premium eye serum for delicate eye area care",
        price: 45.00,
        quantity: 1,
        image: "wellness_elixir.jpg"
    };
    addToCart(testItem);
    console.log('Test item added to cart');
}

// Alternative approach: Direct button event listeners
function initDirectAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.btn-primary');
    console.log('Found', addToCartButtons.length, 'Add to Cart buttons');
    
    addToCartButtons.forEach((button, index) => {
        console.log('Button', index, ':', button.textContent.trim(), 'Classes:', button.classList.toString());
        
        if (button.textContent.trim() === 'Add to Cart' && !button.classList.contains('add-to-cart-detail') && button.type !== 'submit' && !button.closest('#contact-form') && !button.closest('#home-contact-form')) {
            console.log('Setting up button', index, 'for Add to Cart');
            button.addEventListener('click', (e) => {
                console.log('Direct button click detected on button', index, '!');
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                
                // Get the product information - handle different page structures
                let productCard = button.closest('.product-card');
                let productName, productDescription, productPrice, productImage;
                
            if (productCard) {
                // Home page or Shop page structure
                const nameElement = productCard.querySelector('h3');
                const descElement = productCard.querySelector('.product-description');
                const priceElement = productCard.querySelector('.product-price');
                const imgElement = productCard.querySelector('.product-img');
                
                console.log('Product card elements found:', {
                    nameElement: nameElement,
                    descElement: descElement,
                    priceElement: priceElement,
                    imgElement: imgElement
                });
                
                // Get text content and trim whitespace
                productName = nameElement ? nameElement.textContent.trim() : '';
                productDescription = descElement ? descElement.textContent.trim() : '';
                productPrice = priceElement ? priceElement.textContent.replace('$', '').trim() : '0';
                productImage = imgElement ? imgElement.src : '';
                
                console.log('Extracted product data:', {
                    productName,
                    productDescription,
                    productPrice,
                    productImage
                });
                
                // Validate extracted data
                if (!productName) {
                    console.error('Product name is empty or undefined!');
                    console.error('Name element:', nameElement);
                    console.error('Product card HTML:', productCard.innerHTML);
                    return false;
                }
                
                console.log('Product card found (home/shop page):', productCard);
            } else if (button.classList.contains('add-to-cart-detail')) {
                    // Product detail page structure
                    const productData = JSON.parse(localStorage.getItem('selectedProduct'));
                    if (productData) {
                        productName = productData.name;
                        productDescription = productData.description;
                        productPrice = productData.price.replace('$', '');
                        productImage = 'wellness_elixir.jpg'; // Default image
                        
                        console.log('Product detail page - using localStorage data:', productData);
                    } else {
                        console.error('No product data found in localStorage for product detail page');
                        return false;
                    }
                } else {
                    console.error('Product card not found for button', index);
                    console.error('Button parent elements:', button.parentElement, button.parentElement?.parentElement);
                    return false;
                }
                
                console.log('Product data:', { productName, productDescription, productPrice, productImage });
                
                // Create cart item object
                const cartItem = {
                    name: productName,
                    description: productDescription,
                    price: parseFloat(productPrice),
                    quantity: 1,
                    image: productImage.split('/').pop() // Get just the filename
                };
                
                console.log('Cart item created:', cartItem);
                
                // Add to cart
                addToCart(cartItem);
                
                // Show notification
                showNotification(`${productName} added to cart!`, 'success');
                
                return false;
            });
        }
    });
}

// Mobile Menu Toggle Functionality
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                
                // Reset hamburger animation
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                
                // Reset hamburger animation
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            }
        });
    }
}

// Home page contact form handling
function initHomeContactForm() {
    const homeContactForm = document.getElementById('home-contact-form');
    if (homeContactForm) {
        homeContactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const form = e.target;
            const formData = new FormData(form);
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Get form data
            const contactData = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message'),
                timestamp: new Date().toLocaleString(),
                source: 'Home Page Contact Form'
            };
            
            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            try {
                // Check if EmailJS is available and configured
                if (typeof emailjs !== 'undefined' && window.emailjsConfigured) {
                    // Send email to you
                    await sendHomeContactEmail(contactData);
                    
                    // Send auto-reply to customer
                    await sendHomeAutoReply(contactData);
                    
                    showNotification('Message sent successfully! We will contact you soon.', 'success');
                    form.reset();
                } else {
                    // Fallback: Use mailto
                    await sendHomeFallbackEmail(contactData);
                }
            } catch (error) {
                console.error('Error sending email:', error);
                // Fallback to mailto
                await sendHomeFallbackEmail(contactData);
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
}

// Fallback email function for home page
async function sendHomeFallbackEmail(contactData) {
    const subject = encodeURIComponent('Contact Form: General Inquiry');
    const body = encodeURIComponent(`
New contact form submission from MIRMIA website home page:

Name: ${contactData.name}
Email: ${contactData.email}

Message:
${contactData.message}

---
Submitted on: ${contactData.timestamp}
Source: ${contactData.source}
    `.trim());
    
    const mailtoLink = `mailto:oa416657@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.open(mailtoLink);
    
    // Show success message with instructions
    showNotification('Email client opened! Please send the email to complete your message.', 'success');
    
    // Reset form after a delay
    setTimeout(() => {
        const form = document.getElementById('home-contact-form');
        if (form) form.reset();
    }, 3000);
}

// Send home contact email to owner
async function sendHomeContactEmail(contactData) {
    const templateParams = {
        to_email: 'oa416657@gmail.com',
        from_name: contactData.name,
        from_email: contactData.email,
        subject: 'New Contact Form Submission from Home Page',
        message: `
New contact form submission from MIRMIA website home page:

Name: ${contactData.name}
Email: ${contactData.email}

Message:
${contactData.message}

---
Submitted on: ${contactData.timestamp}
Source: ${contactData.source}
        `.trim(),
        reply_to: contactData.email
    };
    
    return emailjs.send(window.emailjsServiceId, window.emailjsTemplateId, templateParams);
}

// Send auto-reply for home contact form
async function sendHomeAutoReply(contactData) {
    const autoReplyMessage = `
Dear ${contactData.name},

Thank you for contacting MIRMIA Natural Wellness & Beauty!

We have received your message and will get back to you within 24 hours during business days.

Your message:
"${contactData.message}"

In the meantime, feel free to:
- Browse our natural wellness products
- Follow us on Instagram @mirmia.mirmia for daily wellness tips
- Check out our FAQ section for quick answers

Thank you for choosing MIRMIA for your natural wellness journey!

Warm regards,
The MIRMIA Team

---
This is an automated response. Please do not reply to this email.
    `.trim();
    
    const templateParams = {
        to_email: contactData.email,
        to_name: contactData.name,
        subject: 'Thank you for contacting MIRMIA - We will be in touch soon!',
        message: autoReplyMessage,
        from_name: 'MIRMIA Team',
        from_email: 'oa416657@gmail.com'
    };
    
    return emailjs.send(window.emailjsServiceId, window.emailjsAutoReplyTemplateId, templateParams);
}

// Initialize functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing functions...');
    
    // Fix any corrupted cart data first
    fixCartData();
    
    initMobileMenu(); // Initialize mobile menu
    initHeroCarousel();
    initProductCardLinks();
    initDirectAddToCartButtons(); // Add direct button listeners
    initProductDetailPage();
    initHomeContactForm(); // Initialize home contact form
    updateCartIcon(); // Update cart icon on page load
    console.log('All functions initialized');
    
    // Add test functions to window for manual testing
    window.testAddToCart = testAddToCart;
    window.clearCart = clearCart;
    window.fixCartData = fixCartData;
    console.log('Test functions available: window.testAddToCart(), window.clearCart(), window.fixCartData()');
});
