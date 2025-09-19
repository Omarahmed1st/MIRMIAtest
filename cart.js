// Cart Page JavaScript

// Cart data structure
let cart = JSON.parse(localStorage.getItem('mirmiaCart')) || [];
let promoCode = localStorage.getItem('mirmiaPromoCode') || '';

// Validate and clean cart data
function validateCartData() {
    const originalLength = cart.length;
    console.log('Validating cart data. Original length:', originalLength);
    console.log('Original cart items:', cart);
    
    cart = cart.filter(item => {
        // Check if item has required properties
        const isValid = item && 
               typeof item === 'object' && 
               item.name && 
               typeof item.name === 'string' &&
               item.name.trim() !== '' &&
               item.price !== undefined &&
               typeof item.price === 'number' &&
               !isNaN(item.price) &&
               item.price >= 0 && // Allow price of 0
               item.quantity !== undefined &&
               typeof item.quantity === 'number' &&
               !isNaN(item.quantity) &&
               item.quantity > 0;
        
        if (!isValid) {
            console.log('Removing invalid cart item:', item);
            console.log('Validation failed for:', {
                hasItem: !!item,
                isObject: typeof item === 'object',
                hasName: !!item?.name,
                nameType: typeof item?.name,
                nameNotEmpty: item?.name?.trim() !== '',
                hasPrice: item?.price !== undefined,
                priceType: typeof item?.price,
                priceIsNumber: !isNaN(item?.price),
                priceValid: item?.price >= 0,
                hasQuantity: item?.quantity !== undefined,
                quantityType: typeof item?.quantity,
                quantityIsNumber: !isNaN(item?.quantity),
                quantityValid: item?.quantity > 0
            });
        }
        
        return isValid;
    });
    
    console.log('After validation. New length:', cart.length);
    console.log('Validated cart items:', cart);
    
    // If we removed any items, save the cleaned cart
    if (cart.length !== originalLength) {
        localStorage.setItem('mirmiaCart', JSON.stringify(cart));
        console.log(`Cleaned cart data: removed ${originalLength - cart.length} invalid items`);
    } else {
        console.log('No invalid items found, cart data is valid');
    }
    
    return cart;
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    // Validate and clean cart data first
    validateCartData();
    
    displayCart();
    updateCartSummary();
    setupEventListeners();
    
    // Update cart icon with count
    updateCartIcon();
});

// Display cart items
function displayCart() {
    console.log('displayCart called with cart length:', cart.length);
    console.log('Cart contents:', cart);
    
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartSection = document.getElementById('empty-cart');
    const cartContent = document.querySelector('.cart-content');
    
    console.log('Cart elements found:', {
        cartItemsContainer: !!cartItemsContainer,
        emptyCartSection: !!emptyCartSection,
        cartContent: !!cartContent
    });
    
    if (cart.length === 0) {
        console.log('Cart is empty, showing empty state');
        // Show empty cart state
        if (emptyCartSection) emptyCartSection.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }
    
    console.log('Cart has items, showing cart content');
    // Show cart content
    if (emptyCartSection) emptyCartSection.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';
    
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        
        cart.forEach((item, index) => {
            console.log('Processing cart item', index, ':', item);
            const cartItem = createCartItemElement(item, index);
            cartItemsContainer.appendChild(cartItem);
            console.log('Added cart item element to container');
        });
    } else {
        console.error('cart-items container not found!');
    }
}

// Create cart item element
function createCartItemElement(item, index) {
    console.log('Creating cart item element for:', item);
    
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.dataset.index = index;
    
    const itemTotal = (item.price * item.quantity).toFixed(2);
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            ${item.image ? `<img src="${item.image}" alt="${item.name}" class="cart-product-image">` : `<div class="product-placeholder"><i class="${getProductIcon(item.name)}"></i></div>`}
        </div>
        <div class="cart-item-details">
            <h4>${item.name || 'Unknown Product'}</h4>
            <p class="cart-item-description">${item.description || 'No description available'}</p>
            <div class="cart-item-price">$${(item.price || 0).toFixed(2)}</div>
        </div>
        <div class="cart-item-quantity">
            <button class="quantity-btn minus" data-index="${index}">
                <i class="fas fa-minus"></i>
            </button>
            <input type="number" value="${item.quantity}" min="1" max="99" class="quantity-input" data-index="${index}">
            <button class="quantity-btn plus" data-index="${index}">
                <i class="fas fa-plus"></i>
            </button>
        </div>
        <div class="cart-item-total">
            $${itemTotal}
        </div>
        <button class="remove-item" data-index="${index}">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    console.log('Created cart item element:', cartItem);
    console.log('Cart item innerHTML:', cartItem.innerHTML);
    
    return cartItem;
}

// Get product icon based on name
function getProductIcon(productName) {
    const iconMap = {
        'Wellness Elixir': 'fas fa-spa',
        'Immunity Boost Tonic': 'fas fa-leaf',
        'Beauty Serum': 'fas fa-seedling',
        'Glow Face Mask': 'fas fa-gem',
        'Hydrating Moisturizer': 'fas fa-tint',
        'Natural Sunscreen': 'fas fa-sun',
        'Calm Essential Oil': 'fas fa-moon',
        'Energy Boost Oil': 'fas fa-fire'
    };
    
    return iconMap[productName] || 'fas fa-box';
}

// Setup event listeners
function setupEventListeners() {
    // Quantity buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.quantity-btn')) {
            const btn = e.target.closest('.quantity-btn');
            const index = parseInt(btn.dataset.index);
            const isPlus = btn.classList.contains('plus');
            
            updateQuantity(index, isPlus ? 1 : -1);
        }
        
        // Remove item
        if (e.target.closest('.remove-item')) {
            const btn = e.target.closest('.remove-item');
            const index = parseInt(btn.dataset.index);
            removeFromCart(index);
        }
    });
    
    // Quantity input
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('quantity-input')) {
            const index = parseInt(e.target.dataset.index);
            const newQuantity = parseInt(e.target.value) || 1;
            setQuantity(index, newQuantity);
        }
    });
    
    // Promo code
    const applyPromoBtn = document.getElementById('apply-promo');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', applyPromoCode);
    }
    
    // WhatsApp Checkout button
    const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');
    if (whatsappCheckoutBtn) {
        whatsappCheckoutBtn.addEventListener('click', proceedToWhatsAppCheckout);
    }
    
    // Instagram Checkout button
    const instagramCheckoutBtn = document.getElementById('instagram-checkout-btn');
    if (instagramCheckoutBtn) {
        instagramCheckoutBtn.addEventListener('click', proceedToInstagramCheckout);
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (validateEmail(email)) {
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                this.reset();
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Update quantity
function updateQuantity(index, change) {
    const newQuantity = cart[index].quantity + change;
    if (newQuantity >= 1 && newQuantity <= 99) {
        cart[index].quantity = newQuantity;
        saveCart();
        displayCart();
        updateCartSummary();
        updateCartIcon();
    }
}

// Set quantity directly
function setQuantity(index, quantity) {
    if (quantity >= 1 && quantity <= 99) {
        cart[index].quantity = quantity;
        saveCart();
        displayCart();
        updateCartSummary();
        updateCartIcon();
    }
}

// Remove item from cart
function removeFromCart(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    saveCart();
    displayCart();
    updateCartSummary();
    updateCartIcon();
    
    showNotification(`${itemName} removed from cart`, 'info');
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
    const tax = subtotal * 0.08; // 8% tax
    const discount = calculateDiscount(subtotal);
    const total = subtotal + shipping + tax - discount;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Calculate discount based on promo code
function calculateDiscount(subtotal) {
    if (promoCode === 'WELCOME10') {
        return subtotal * 0.10; // 10% discount
    } else if (promoCode === 'SAVE20') {
        return subtotal * 0.20; // 20% discount
    }
    return 0;
}

// Apply promo code
function applyPromoCode() {
    const promoInput = document.getElementById('promo-input');
    const code = promoInput.value.trim().toUpperCase();
    
    const validCodes = ['WELCOME10', 'SAVE20'];
    
    if (validCodes.includes(code)) {
        promoCode = code;
        localStorage.setItem('mirmiaPromoCode', promoCode);
        updateCartSummary();
        showNotification(`Promo code "${code}" applied successfully!`, 'success');
        promoInput.value = '';
    } else {
        showNotification('Invalid promo code. Please try again.', 'error');
    }
}

// Proceed to checkout via WhatsApp
function proceedToWhatsAppCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty. Please add some products first.', 'error');
        return;
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
    const tax = subtotal * 0.08; // 8% tax
    const discount = calculateDiscount(subtotal);
    const total = subtotal + shipping + tax - discount;
    
    // Format cart items for WhatsApp message
    let message = "🛒 *MIRMIA Order*\n\n";
    message += "*Order Details:*\n";
    message += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    
    cart.forEach((item, index) => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        message += `*${index + 1}. ${item.name}*\n`;
        message += `   Quantity: ${item.quantity}\n`;
        message += `   Price: $${item.price.toFixed(2)} each\n`;
        message += `   Total: $${itemTotal}\n\n`;
    });
    
    message += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
    message += `*Subtotal: $${subtotal.toFixed(2)}*\n`;
    message += `*Shipping: ${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}*\n`;
    message += `*Tax: $${tax.toFixed(2)}*\n`;
    
    if (discount > 0) {
        message += `*Discount: -$${discount.toFixed(2)}*\n`;
    }
    
    message += `*Total: $${total.toFixed(2)}*\n\n`;
    message += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    message += "Please provide your shipping address and contact information to complete the order.\n\n";
    message += "Thank you for choosing MIRMIA! 🌿✨";
    
    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "+201104161598";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Show confirmation dialog
    if (confirm('Proceed to checkout via WhatsApp? This will open WhatsApp with your order details.')) {
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Show success notification
        showNotification('WhatsApp opened with your order details! Please complete your order there.', 'success');
        
        // Clear cart after successful order initiation
        setTimeout(() => {
            cart = [];
            promoCode = '';
            localStorage.removeItem('mirmiaCart');
            localStorage.removeItem('mirmiaPromoCode');
            displayCart();
            updateCartSummary();
            updateCartIcon();
            showNotification('Cart cleared. Thank you for your order!', 'success');
        }, 3000);
    }
}

// Proceed to checkout via Instagram
function proceedToInstagramCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty. Please add some products first.', 'error');
        return;
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99; // Free shipping over $50
    const tax = subtotal * 0.08; // 8% tax
    const discount = calculateDiscount(subtotal);
    const total = subtotal + shipping + tax - discount;
    
    // Format cart items for Instagram message
    let message = "🛒 MIRMIA Order\n\n";
    message += "Order Details:\n";
    message += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    
    cart.forEach((item, index) => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        message += `${index + 1}. ${item.name}\n`;
        message += `   Quantity: ${item.quantity}\n`;
        message += `   Price: $${item.price.toFixed(2)} each\n`;
        message += `   Total: $${itemTotal}\n\n`;
    });
    
    message += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
    message += `Subtotal: $${subtotal.toFixed(2)}\n`;
    message += `Shipping: ${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}\n`;
    message += `Tax: $${tax.toFixed(2)}\n`;
    
    if (discount > 0) {
        message += `Discount: -$${discount.toFixed(2)}\n`;
    }
    
    message += `Total: $${total.toFixed(2)}\n\n`;
    message += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
    message += "Please provide your shipping address and contact information to complete the order.\n\n";
    message += "Thank you for choosing MIRMIA! 🌿✨";
    
    // Instagram profile URL
    const instagramUrl = "https://www.instagram.com/_omar_ahmed_999/";
    
    // Show confirmation dialog
    if (confirm('Proceed to checkout via Instagram? This will open Instagram where you can send your order details.')) {
        // Open Instagram
        window.open(instagramUrl, '_blank');
        
        // Show success notification with instructions
        showNotification('Instagram opened! Please send your order details via direct message.', 'success');
        
        // Show additional instructions
        setTimeout(() => {
            showNotification('Copy and paste your order details in the Instagram DM to complete your order.', 'info');
        }, 2000);
        
        // Clear cart after successful order initiation
        setTimeout(() => {
            cart = [];
            promoCode = '';
            localStorage.removeItem('mirmiaCart');
            localStorage.removeItem('mirmiaPromoCode');
            displayCart();
            updateCartSummary();
            updateCartIcon();
            showNotification('Cart cleared. Thank you for your order!', 'success');
        }, 5000);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('mirmiaCart', JSON.stringify(cart));
}

// Update cart icon with count
function updateCartIcon() {
    const cartIcon = document.querySelector('.fa-shopping-cart');
    if (cartIcon) {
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
    }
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

// Clear cart function
function clearCart() {
    // Clear cart from localStorage
    localStorage.removeItem('mirmiaCart');
    
    // Update cart array
    cart = [];
    
    // Refresh cart display
    displayCart();
    updateCartSummary();
    
    // Update cart icon
    updateCartIcon();
    
    // Show success notification
    showNotification('Cart cleared successfully! Redirecting to shop...', 'success');
    
    console.log('Cart cleared');
    
    // Redirect to shop page after a short delay
    setTimeout(() => {
        window.location.href = 'shop.html';
    }, 2000); // 2 second delay to show the notification
}

// Reset cart data (for debugging corrupted data)
function resetCartData() {
    localStorage.removeItem('mirmiaCart');
    cart = [];
    console.log('Cart data reset completely');
    displayCart();
    updateCartSummary();
    updateCartIcon();
}

// Make reset function available globally for debugging
window.resetCartData = resetCartData;

// Debug function to manually trigger cart display
function debugCartDisplay() {
    console.log('=== CART DEBUG INFO ===');
    console.log('Cart length:', cart.length);
    console.log('Cart contents:', cart);
    console.log('localStorage cart:', JSON.parse(localStorage.getItem('mirmiaCart') || '[]'));
    
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCartSection = document.getElementById('empty-cart');
    const cartContent = document.querySelector('.cart-content');
    
    console.log('DOM elements:', {
        cartItemsContainer: cartItemsContainer,
        emptyCartSection: emptyCartSection,
        cartContent: cartContent
    });
    
    if (cartItemsContainer) {
        console.log('Cart items container innerHTML:', cartItemsContainer.innerHTML);
    }
    
    // Force display cart
    displayCart();
}

// Make debug function available globally
window.debugCartDisplay = debugCartDisplay;

// Function to inspect cart data structure
function inspectCartData() {
    console.log('=== CART DATA INSPECTION ===');
    const rawCartData = localStorage.getItem('mirmiaCart');
    console.log('Raw localStorage data:', rawCartData);
    
    try {
        const parsedCart = JSON.parse(rawCartData || '[]');
        console.log('Parsed cart data:', parsedCart);
        
        parsedCart.forEach((item, index) => {
            console.log(`Item ${index}:`, {
                name: item.name,
                nameType: typeof item.name,
                price: item.price,
                priceType: typeof item.price,
                quantity: item.quantity,
                quantityType: typeof item.quantity,
                description: item.description,
                image: item.image,
                fullItem: item
            });
        });
    } catch (error) {
        console.error('Error parsing cart data:', error);
    }
}

// Make inspection function available globally
window.inspectCartData = inspectCartData;

// Setup clear cart button event listener
function setupClearCartButton() {
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            // Show confirmation dialog
            if (confirm('Are you sure you want to clear your cart? This action cannot be undone.')) {
                clearCart();
            }
        });
    }
}

// Update setupEventListeners to include clear cart button
const originalSetupEventListeners = setupEventListeners;
setupEventListeners = function() {
    originalSetupEventListeners();
    setupClearCartButton();
};

console.log('Cart page JavaScript loaded successfully!');
