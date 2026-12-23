// ============================================
// AFRISERVE - COMPLETE SERVICE DATA
// Each service has pricing model and rate
// ============================================

const serviceData = [
    {
        id: 1,
        name: "Cleaning",
        icon: "fas fa-broom",
        services: [
            { 
                id: 101, 
                name: "House Cleaning", 
                description: "Complete house cleaning including dusting, sweeping, mopping",
                pricingModel: "per_unit",
                unitName: "room",
                rate: 20000,
                rateCurrency: "UGX",
                displayPrice: "20,000 UGX per room"
            },
            { 
                id: 102, 
                name: "Deep Cleaning", 
                description: "Thorough cleaning including windows, cabinets, appliances",
                pricingModel: "per_unit",
                unitName: "room",
                rate: 35000,
                rateCurrency: "UGX",
                displayPrice: "35,000 UGX per room"
            },
            { 
                id: 103, 
                name: "Office Cleaning", 
                description: "Professional cleaning for offices and commercial spaces",
                pricingModel: "per_sqm",
                unitName: "square meter",
                rate: 5000,
                rateCurrency: "UGX",
                displayPrice: "5,000 UGX per square meter"
            },
            { 
                id: 104, 
                name: "Carpet Cleaning", 
                description: "Steam cleaning and stain removal for carpets",
                pricingModel: "per_unit",
                unitName: "carpet",
                rate: 25000,
                rateCurrency: "UGX",
                displayPrice: "25,000 UGX per carpet"
            },
            { 
                id: 105, 
                name: "Window Cleaning", 
                description: "Interior and exterior window cleaning",
                pricingModel: "per_unit",
                unitName: "window",
                rate: 10000,
                rateCurrency: "UGX",
                displayPrice: "10,000 UGX per window"
            }
        ]
    },
    {
        id: 2,
        name: "Repairs",
        icon: "fas fa-tools",
        services: [
            { 
                id: 201, 
                name: "Phone Screen Replacement", 
                description: "Cracked screen replacement for all phone models",
                pricingModel: "fixed",
                rate: 50000,
                rateMax: 120000,
                rateCurrency: "UGX",
                displayPrice: "50,000 - 120,000 UGX"
            },
            { 
                id: 202, 
                name: "Phone Battery Replacement", 
                description: "New battery installation",
                pricingModel: "fixed",
                rate: 40000,
                rateMax: 80000,
                rateCurrency: "UGX",
                displayPrice: "40,000 - 80,000 UGX"
            },
            { 
                id: 203, 
                name: "Laptop Repair", 
                description: "Hardware and software issues, virus removal",
                pricingModel: "range",
                rate: 50000,
                rateMax: 250000,
                rateCurrency: "UGX",
                displayPrice: "50,000 - 250,000 UGX"
            },
            { 
                id: 204, 
                name: "TV Repair", 
                description: "Power issues, screen problems, sound issues",
                pricingModel: "quote",
                displayPrice: "Request Quote"
            },
            { 
                id: 205, 
                name: "Refrigerator Repair", 
                description: "Cooling issues, compressor, gas refill",
                pricingModel: "quote",
                displayPrice: "Request Quote"
            },
            { 
                id: 206, 
                name: "AC Repair", 
                description: "Not cooling, gas refill, cleaning",
                pricingModel: "per_unit",
                unitName: "AC",
                rate: 80000,
                rateCurrency: "UGX",
                displayPrice: "80,000 UGX per AC"
            }
        ]
    },
    {
        id: 3,
        name: "Beauty",
        icon: "fas fa-spa",
        services: [
            { 
                id: 301, 
                name: "Hair Braiding", 
                description: "All braiding styles - cornrows, box braids, twists",
                pricingModel: "fixed",
                rate: 40000,
                rateMax: 120000,
                rateCurrency: "UGX",
                displayPrice: "40,000 - 120,000 UGX"
            },
            { 
                id: 302, 
                name: "Men's Haircut", 
                description: "Professional haircut and beard trim",
                pricingModel: "fixed",
                rate: 10000,
                rateMax: 20000,
                rateCurrency: "UGX",
                displayPrice: "10,000 - 20,000 UGX"
            },
            { 
                id: 303, 
                name: "Makeup Application", 
                description: "Bridal, event, photoshoot makeup",
                pricingModel: "fixed",
                rate: 50000,
                rateMax: 150000,
                rateCurrency: "UGX",
                displayPrice: "50,000 - 150,000 UGX"
            },
            { 
                id: 304, 
                name: "Massage", 
                description: "Swedish, deep tissue, relaxation massage",
                pricingModel: "per_hour",
                unitName: "hour",
                rate: 40000,
                rateCurrency: "UGX",
                displayPrice: "40,000 UGX per hour"
            }
        ]
    },
    {
        id: 4,
        name: "Tutoring",
        icon: "fas fa-chalkboard-user",
        services: [
            { 
                id: 401, 
                name: "Primary Tutoring", 
                description: "All subjects for primary school students",
                pricingModel: "per_hour",
                unitName: "hour",
                rate: 25000,
                rateCurrency: "UGX",
                displayPrice: "25,000 UGX per hour"
            },
            { 
                id: 402, 
                name: "Secondary Tutoring", 
                description: "All subjects for O and A level",
                pricingModel: "per_hour",
                unitName: "hour",
                rate: 35000,
                rateCurrency: "UGX",
                displayPrice: "35,000 UGX per hour"
            },
            { 
                id: 403, 
                name: "Coding Classes", 
                description: "Python, JavaScript, Web development",
                pricingModel: "per_hour",
                unitName: "hour",
                rate: 60000,
                rateCurrency: "UGX",
                displayPrice: "60,000 UGX per hour"
            }
        ]
    },
    {
        id: 5,
        name: "Delivery",
        icon: "fas fa-truck",
        services: [
            { 
                id: 501, 
                name: "Food Delivery", 
                description: "Restaurant meals delivered to your door",
                pricingModel: "fixed",
                rate: 5000,
                rateMax: 10000,
                rateCurrency: "UGX",
                displayPrice: "5,000 - 10,000 UGX"
            },
            { 
                id: 502, 
                name: "Package Delivery", 
                description: "Documents and small parcels",
                pricingModel: "per_km",
                unitName: "km",
                rate: 2000,
                rateCurrency: "UGX",
                displayPrice: "2,000 UGX per km"
            }
        ]
    },
    {
        id: 6,
        name: "Plumbing",
        icon: "fas fa-wrench",
        services: [
            { 
                id: 601, 
                name: "Tap Installation", 
                description: "New tap installation or replacement",
                pricingModel: "per_unit",
                unitName: "tap",
                rate: 30000,
                rateCurrency: "UGX",
                displayPrice: "30,000 UGX per tap"
            },
            { 
                id: 602, 
                name: "Toilet Installation", 
                description: "New toilet installation",
                pricingModel: "per_unit",
                unitName: "toilet",
                rate: 60000,
                rateCurrency: "UGX",
                displayPrice: "60,000 UGX per toilet"
            },
            { 
                id: 603, 
                name: "Pipe Leak Repair", 
                description: "Fix leaking pipes",
                pricingModel: "quote",
                displayPrice: "Request Quote"
            },
            { 
                id: 604, 
                name: "Drain Unblocking", 
                description: "Blocked sink, toilet, or drain",
                pricingModel: "fixed",
                rate: 50000,
                rateCurrency: "UGX",
                displayPrice: "50,000 UGX"
            }
        ]
    },
    {
        id: 7,
        name: "Electrical",
        icon: "fas fa-bolt",
        services: [
            { 
                id: 701, 
                name: "Light Installation", 
                description: "New light fixture installation",
                pricingModel: "per_unit",
                unitName: "light",
                rate: 20000,
                rateCurrency: "UGX",
                displayPrice: "20,000 UGX per light"
            },
            { 
                id: 702, 
                name: "Fan Installation", 
                description: "Ceiling fan installation",
                pricingModel: "per_unit",
                unitName: "fan",
                rate: 30000,
                rateCurrency: "UGX",
                displayPrice: "30,000 UGX per fan"
            },
            { 
                id: 703, 
                name: "Socket Installation", 
                description: "New power socket installation",
                pricingModel: "per_unit",
                unitName: "socket",
                rate: 25000,
                rateCurrency: "UGX",
                displayPrice: "25,000 UGX per socket"
            },
            { 
                id: 704, 
                name: "Electrical Fault Finding", 
                description: "Diagnose and fix electrical issues",
                pricingModel: "quote",
                displayPrice: "Request Quote"
            }
        ]
    },
    {
        id: 8,
        name: "Photography",
        icon: "fas fa-camera",
        services: [
            { 
                id: 801, 
                name: "Event Photography", 
                description: "Birthday, graduation, corporate events",
                pricingModel: "per_hour",
                unitName: "hour",
                rate: 50000,
                rateCurrency: "UGX",
                displayPrice: "50,000 UGX per hour"
            },
            { 
                id: 802, 
                name: "Wedding Photography", 
                description: "Full wedding coverage",
                pricingModel: "quote",
                displayPrice: "Request Quote"
            },
            { 
                id: 803, 
                name: "Portrait Photography", 
                description: "Individual, family, couple portraits",
                pricingModel: "fixed",
                rate: 80000,
                rateMax: 150000,
                rateCurrency: "UGX",
                displayPrice: "80,000 - 150,000 UGX"
            }
        ]
    }
];

// Helper function to get service by ID
function getServiceById(serviceId) {
    for (let category of serviceData) {
        for (let service of category.services) {
            if (service.id === serviceId) {
                return { ...service, categoryName: category.name };
            }
        }
    }
    return null;
}

// Helper function to add to cart
function addToCart(serviceId, quantity = 1) {
    let cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    const existingIndex = cart.findIndex(item => item.serviceId === serviceId);
    
    const service = getServiceById(serviceId);
    if (!service) return false;
    
    if (existingIndex >= 0) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            serviceId: serviceId,
            name: service.name,
            category: service.categoryName,
            pricingModel: service.pricingModel,
            unitName: service.unitName,
            rate: service.rate,
            rateMax: service.rateMax,
            quantity: quantity,
            displayPrice: service.displayPrice
        });
    }
    
    localStorage.setItem('afriserve_cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`Added ${service.name} to cart`);
    return true;
}

// Update cart count badge
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        if (el) el.textContent = totalItems;
    });
}

// Show toast notification
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Load categories on homepage
function loadCategoriesNav() {
    const container = document.getElementById('categoriesNav');
    if (!container) return;
    
    container.innerHTML = serviceData.map(category => `
        <div class="category-item">
            <button class="category-btn">${category.name}</button>
            <div class="dropdown">
                ${category.services.map(service => `
                    <a onclick="viewService(${service.id}); return false;">
                        ${service.name}
                    </a>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Load all services on services page
function loadCategoriesList() {
    const container = document.getElementById('categoriesList');
    if (!container) return;
    
    container.innerHTML = serviceData.map(category => `
        <div class="category-block">
            <div class="category-header" onclick="toggleCategory(this)">
                <h3><i class="${category.icon}" style="margin-right: 10px;"></i> ${category.name}</h3>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="services-list">
                ${category.services.map(service => `
                    <div class="service-item">
                        <span class="service-name" onclick="viewService(${service.id})">${service.name}</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${service.id}); event.stopPropagation();">Add</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    // Open first category by default
    const firstServicesList = document.querySelector('.services-list');
    if (firstServicesList) firstServicesList.style.display = 'grid';
}

// View service details in modal
function viewService(serviceId) {
    const service = getServiceById(serviceId);
    if (!service) return;
    
    const modal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');
    const modalPricing = document.getElementById('modalPricing');
    
    modalContent.innerHTML = `
        <h2>${service.name}</h2>
        <p>${service.description}</p>
        <p><strong>Category:</strong> ${service.categoryName}</p>
    `;
    
    // Build pricing UI based on model
    if (service.pricingModel === 'per_unit') {
        modalPricing.innerHTML = `
            <div class="pricing-section" style="margin-top: 20px;">
                <h4>Price: ${service.displayPrice}</h4>
                <div style="margin-top: 16px;">
                    <label>Number of ${service.unitName}s:</label>
                    <input type="number" id="serviceQuantity" min="1" value="1" style="width: 80px; margin-left: 10px;">
                </div>
                <p style="margin-top: 12px;"><strong>Estimated total:</strong> <span id="estimateTotal">${service.rate.toLocaleString()}</span> UGX</p>
            </div>
        `;
        const qtyInput = document.getElementById('serviceQuantity');
        const estimateSpan = document.getElementById('estimateTotal');
        if (qtyInput && estimateSpan) {
            qtyInput.addEventListener('input', () => {
                const total = service.rate * qtyInput.value;
                estimateSpan.textContent = total.toLocaleString();
            });
        }
    } else if (service.pricingModel === 'per_hour') {
        modalPricing.innerHTML = `
            <div class="pricing-section" style="margin-top: 20px;">
                <h4>Price: ${service.displayPrice}</h4>
                <div style="margin-top: 16px;">
                    <label>Number of hours:</label>
                    <input type="number" id="serviceQuantity" min="1" value="1" style="width: 80px; margin-left: 10px;">
                </div>
                <p style="margin-top: 12px;"><strong>Estimated total:</strong> <span id="estimateTotal">${service.rate.toLocaleString()}</span> UGX</p>
            </div>
        `;
        const qtyInput = document.getElementById('serviceQuantity');
        const estimateSpan = document.getElementById('estimateTotal');
        if (qtyInput && estimateSpan) {
            qtyInput.addEventListener('input', () => {
                const total = service.rate * qtyInput.value;
                estimateSpan.textContent = total.toLocaleString();
            });
        }
    } else if (service.pricingModel === 'per_km') {
        modalPricing.innerHTML = `
            <div class="pricing-section" style="margin-top: 20px;">
                <h4>Price: ${service.displayPrice}</h4>
                <div style="margin-top: 16px;">
                    <label>Distance (km):</label>
                    <input type="number" id="serviceQuantity" min="1" value="1" style="width: 80px; margin-left: 10px;">
                </div>
                <p style="margin-top: 12px;"><strong>Estimated total:</strong> <span id="estimateTotal">${service.rate.toLocaleString()}</span> UGX</p>
            </div>
        `;
        const qtyInput = document.getElementById('serviceQuantity');
        const estimateSpan = document.getElementById('estimateTotal');
        if (qtyInput && estimateSpan) {
            qtyInput.addEventListener('input', () => {
                const total = service.rate * qtyInput.value;
                estimateSpan.textContent = total.toLocaleString();
            });
        }
    } else if (service.pricingModel === 'fixed' || service.pricingModel === 'range') {
        modalPricing.innerHTML = `
            <div class="pricing-section" style="margin-top: 20px;">
                <h4>Price: ${service.displayPrice}</h4>
                <input type="hidden" id="serviceQuantity" value="1">
            </div>
        `;
    } else {
        modalPricing.innerHTML = `
            <div class="pricing-section" style="margin-top: 20px;">
                <h4>Price: ${service.displayPrice}</h4>
                <p>Our team will contact you with an accurate quote.</p>
                <input type="hidden" id="serviceQuantity" value="1">
            </div>
        `;
    }
    
    const addBtn = document.getElementById('modalAddToCart');
    addBtn.onclick = () => {
        const qtyInput = document.getElementById('serviceQuantity');
        const quantity = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
        addToCart(service.id, quantity);
        closeModal();
    };
    
    modal.style.display = 'flex';
}

// Toggle category expansion
function toggleCategory(element) {
    const servicesList = element.nextElementSibling;
    const icon = element.querySelector('i:last-child');
    if (servicesList.style.display === 'none' || !servicesList.style.display) {
        servicesList.style.display = 'grid';
        icon.style.transform = 'rotate(0deg)';
    } else {
        servicesList.style.display = 'none';
        icon.style.transform = 'rotate(-90deg)';
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) modal.style.display = 'none';
}

// Close order modal
function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal) modal.style.display = 'none';
    window.location.href = 'index.html';
}

// Load cart items on cart page
function loadCart() {
    const cartContainer = document.getElementById('cartItems');
    const summaryContainer = document.getElementById('cartSummary');
    if (!cartContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Browse services and add items to your cart</p>
                <a href="services.html" class="btn-primary" style="display: inline-block; margin-top: 20px;">Browse Services</a>
            </div>
        `;
        if (summaryContainer) summaryContainer.innerHTML = '';
        return;
    }
    
    let subtotal = 0;
    cartContainer.innerHTML = cart.map(item => {
        let itemTotal = 0;
        if (item.rate) {
            itemTotal = item.rate * item.quantity;
            subtotal += itemTotal;
        }
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.category}</p>
                    <small>${item.displayPrice}</small>
                </div>
                <div class="cart-item-actions">
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.serviceId}">
                    <button class="remove-item" data-id="${item.serviceId}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    }).join('');
    
    // Add event listeners to quantity inputs
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const serviceId = parseInt(e.target.dataset.id);
            const newQuantity = parseInt(e.target.value);
            updateCartQuantity(serviceId, newQuantity);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const serviceId = parseInt(btn.dataset.id);
            removeFromCart(serviceId);
        });
    });
    
    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()} UGX</span>
            </div>
            <div class="summary-row">
                <span>Service fee</span>
                <span>${Math.round(subtotal * 0.1).toLocaleString()} UGX</span>
            </div>
            <div class="summary-row total">
                <strong>Total</strong>
                <strong>${Math.round(subtotal * 1.1).toLocaleString()} UGX</strong>
            </div>
            <a href="checkout.html" class="btn-primary" style="display: block; text-align: center; margin-top: 20px;">Proceed to Checkout</a>
            <a href="services.html" style="display: block; text-align: center; margin-top: 12px;">Continue Shopping</a>
        `;
    }
}

// Update cart quantity
function updateCartQuantity(serviceId, newQuantity) {
    let cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    const itemIndex = cart.findIndex(item => item.serviceId === serviceId);
    if (itemIndex >= 0 && newQuantity > 0) {
        cart[itemIndex].quantity = newQuantity;
        localStorage.setItem('afriserve_cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Remove from cart
function removeFromCart(serviceId) {
    let cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    cart = cart.filter(item => item.serviceId !== serviceId);
    localStorage.setItem('afriserve_cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
    showToast('Item removed from cart');
}

// Load checkout summary
function loadCheckout() {
    const itemsContainer = document.getElementById('checkoutItems');
    const totalSpan = document.getElementById('checkoutTotal');
    if (!itemsContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    let subtotal = 0;
    itemsContainer.innerHTML = cart.map(item => {
        let itemTotal = 0;
        if (item.rate) {
            itemTotal = item.rate * item.quantity;
            subtotal += itemTotal;
        }
        return `
            <div class="checkout-item">
                <span>${item.name} x${item.quantity}</span>
                <span>${itemTotal.toLocaleString()} UGX</span>
            </div>
        `;
    }).join('');
    
    const total = Math.round(subtotal * 1.1);
    if (totalSpan) totalSpan.textContent = total.toLocaleString() + ' UGX';
}

// Place order
function placeOrder() {
    const fullName = document.getElementById('fullName')?.value;
    const phone = document.getElementById('phone')?.value;
    const location = document.getElementById('location')?.value;
    const contactMethod = document.getElementById('contactMethod')?.value;
    const notes = document.getElementById('notes')?.value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    
    if (!fullName || !phone || !location) {
        alert('Please fill in all required fields');
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    const order = {
        id: 'AFS-' + Date.now().toString().slice(-8),
        date: new Date().toISOString(),
        customer: { fullName, phone, location, contactMethod, notes },
        items: cart,
        paymentMethod: paymentMethod,
        status: 'pending'
    };
    
    // Save order
    const orders = JSON.parse(localStorage.getItem('afriserve_orders') || '[]');
    orders.push(order);
    localStorage.setItem('afriserve_orders', JSON.stringify(orders));
    
    // Clear cart
    localStorage.setItem('afriserve_cart', '[]');
    updateCartCount();
    
    // Show confirmation
    document.getElementById('orderRef').textContent = order.id;
    document.getElementById('contactMethodDisplay').textContent = contactMethod === 'whatsapp' ? 'WhatsApp' : (contactMethod === 'call' ? 'phone call' : 'email');
    document.getElementById('orderModal').style.display = 'flex';
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const term = searchInput.value.toLowerCase();
            if (term) {
                localStorage.setItem('searchTerm', term);
                window.location.href = 'services.html';
            }
        });
    }
}

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCategoriesNav();
    loadCategoriesList();
    setupSearch();
    updateCartCount();
    
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
    }
    
    if (window.location.pathname.includes('checkout.html')) {
        loadCheckout();
        const placeBtn = document.getElementById('placeOrderBtn');
        if (placeBtn) placeBtn.addEventListener('click', placeOrder);
        
        const locationBtn = document.getElementById('getLocationBtn');
        if (locationBtn) {
            locationBtn.addEventListener('click', () => {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition((position) => {
                        document.getElementById('location').value = `Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`;
                    }, () => alert('Unable to get location'));
                }
            });
        }
    }
    
    // Modal close
    const closeBtns = document.querySelectorAll('.close');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Mobile menu
    const menuIcon = document.querySelector('.menu-icon');
    const navLinks = document.querySelector('.nav-links');
    if (menuIcon) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }
});