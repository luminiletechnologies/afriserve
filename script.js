// ============================================
// AFRISERVE - SCRIPT (restructured flow)
// ============================================

// ==================== 1. HELPERS ====================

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

function getCart() {
    return JSON.parse(localStorage.getItem('afriserve_cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('afriserve_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    document.querySelectorAll('#cartCount').forEach(el => {
        if (el) el.textContent = totalItems;
    });
}

function showToast(message, isError = false) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.background = isError ? '#E53E3E' : '#20B2AA';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// ==================== 2. MOBILE MENU ====================

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks   = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    if (!menuToggle || !navLinks || !navOverlay) return;

    function closeMenu() {
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        navOverlay.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navOverlay.addEventListener('click', closeMenu);
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

    document.getElementById('loginBtnMobile')
        ?.addEventListener('click', () => document.getElementById('loginBtn')?.click());
    document.getElementById('signupBtnMobile')
        ?.addEventListener('click', () => document.getElementById('signupBtn')?.click());
}

// ==================== 3. CART LOGIC ====================

function addToCart(serviceId, quantity = 1) {
    const service = getServiceById(serviceId);
    if (!service) {
        showToast('Service not found', true);
        return false;
    }

    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.serviceId === serviceId);
    const itemPrice = service.rate || 50000;

    if (existingIndex >= 0) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + quantity;
        showToast(`✓ ${service.name} quantity updated`);
    } else {
        cart.push({
            serviceId: service.id,
            name: service.name,
            category: service.categoryName,
            description: service.description,
            price: itemPrice,
            displayPrice: service.displayPrice || `${itemPrice.toLocaleString()} UGX`,
            unit: service.unitName,
            quantity
        });
        showToast(`✓ ${service.name} added to cart`);
    }

    saveCart(cart);
    updateCartCount();
    return true;
}

function removeFromCart(serviceId) {
    let cart = getCart().filter(item => item.serviceId !== serviceId);
    saveCart(cart);
    updateCartCount();
    showToast('✓ Removed from cart', true);
    if (typeof loadCart === 'function') loadCart();
}

// ==================== 4. SERVICE MODAL ====================

function viewService(serviceId) {
    const service = getServiceById(serviceId);
    if (!service) return;

    const modal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');
    const modalPricing = document.getElementById('modalPricing');
    const modalAddBtn = document.getElementById('modalAddToCart');
    if (!modal) return;

    modalContent.innerHTML = `
        <h2 style="margin-bottom: 16px;">${service.name}</h2>
        <p style="margin-bottom: 16px; color: #4A5568;">${service.description}</p>
        <p><strong>Category:</strong> ${service.categoryName}</p>
        <p><strong>Price:</strong> ${service.displayPrice || (service.rate ? service.rate.toLocaleString() + ' UGX' : 'Request Quote')}</p>
    `;

    if (['per_unit', 'per_hour', 'per_km'].includes(service.pricingModel)) {
        const unitLabel = service.unitName || (service.pricingModel === 'per_hour' ? 'hour' : 'unit');
        modalPricing.innerHTML = `
            <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #E2E8F0;">
                <div style="margin-top: 16px;">
                    <label>Number of ${unitLabel}s:</label>
                    <input type="number" id="modalQuantity" min="1" value="1" style="width: 80px; margin-left: 10px; padding: 8px; border: 1px solid #E2E8F0; border-radius: 6px;">
                </div>
                <p style="margin-top: 12px;"><strong>Estimated total:</strong> <span id="modalEstimate">${(service.rate || 0).toLocaleString()}</span> UGX</p>
            </div>
        `;
        const qtyInput = document.getElementById('modalQuantity');
        const estimateSpan = document.getElementById('modalEstimate');
        if (qtyInput && estimateSpan) {
            qtyInput.addEventListener('input', () => {
                estimateSpan.textContent = ((service.rate || 0) * (parseInt(qtyInput.value) || 1)).toLocaleString();
            });
        }
        modalAddBtn.onclick = () => {
            const qty = parseInt(document.getElementById('modalQuantity')?.value) || 1;
            addToCart(service.id, qty);
            closeModal();
        };
    } else {
        modalPricing.innerHTML = `<input type="hidden" id="modalQuantity" value="1">`;
        modalAddBtn.onclick = () => {
            addToCart(service.id, 1);
            closeModal();
        };
    }

    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) modal.style.display = 'none';
}

// ==================== 5. SERVICES PAGE ====================

function loadCategoriesList() {
    const container = document.getElementById('categoriesList');
    if (!container) return;

    container.innerHTML = serviceData.map(category => `
        <div class="category-block">
            <div class="category-header" onclick="toggleCategory(this)">
                <h3><i class="${category.icon}" style="margin-right: 10px;"></i> ${category.name} (${category.services.length} services)</h3>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="services-list" style="display: none;">
                ${category.services.map(service => {
                    const priceDisplay = service.displayPrice
                        || (service.rate ? `${service.rate.toLocaleString()} UGX` : 'Quote');
                    return `
                        <div class="service-item">
                            <span class="service-name" onclick="viewService(${service.id})">${service.name}</span>
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <small style="color: #20B2AA;">${priceDisplay}</small>
                                <button class="add-to-cart-btn" onclick="addToCart(${service.id}); event.stopPropagation();">+ Add</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `).join('');

    const firstServicesList = document.querySelector('.services-list');
    if (firstServicesList) firstServicesList.style.display = 'grid';
}

function toggleCategory(element) {
    const servicesList = element.nextElementSibling;
    const icon = element.querySelector('i:last-child');
    if (servicesList.style.display === 'none' || getComputedStyle(servicesList).display === 'none') {
        servicesList.style.display = 'grid';
        if (icon) icon.style.transform = 'rotate(0deg)';
    } else {
        servicesList.style.display = 'none';
        if (icon) icon.style.transform = 'rotate(-90deg)';
    }
}

// ==================== 6. CART PAGE ====================

function loadCart() {
    const cartContainer = document.getElementById('cartItems');
    const summaryContainer = document.getElementById('cartSummary');
    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart" style="text-align: center; padding: 60px;">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; color: #CBD5E0;"></i>
                <h3>Your cart is empty</h3>
                <p>Browse services and add items to your cart</p>
                <a href="services.html" class="btn-primary" style="display: inline-block; margin-top: 20px; text-decoration: none;">Browse Services</a>
            </div>
        `;
        if (summaryContainer) summaryContainer.innerHTML = '';
        return;
    }

    let subtotal = 0;
    cartContainer.innerHTML = cart.map(item => {
        const itemTotal = (item.price || 0) * (item.quantity || 1);
        subtotal += itemTotal;
        return `
            <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid #E2E8F0;">
                <div>
                    <h4 style="margin-bottom: 8px;">${item.name}</h4>
                    <p style="color: #666; font-size: 0.85rem;">${item.category}</p>
                    <small>${item.displayPrice || item.price?.toLocaleString() + ' UGX'}</small>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: bold; color: #20B2AA;">${itemTotal.toLocaleString()} UGX</div>
                    <div style="margin-top: 8px;">
                        <span style="margin-right: 10px;">Qty: ${item.quantity || 1}</span>
                        <button onclick="removeFromCart(${item.serviceId})" style="background: none; border: none; color: #E53E3E; cursor: pointer;">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const serviceFee = Math.round(subtotal * 0.1);
    const total = subtotal + serviceFee;

    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <div style="background: white; border-radius: 16px; padding: 24px;">
                <h3 style="margin-bottom: 20px;">Order Summary</h3>
                <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #E2E8F0;">
                    <span>Subtotal</span><span>${subtotal.toLocaleString()} UGX</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #E2E8F0;">
                    <span>Service fee (10%)</span><span>${serviceFee.toLocaleString()} UGX</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 16px 0; font-size: 1.2rem; font-weight: bold;">
                    <strong>Total</strong><strong>${total.toLocaleString()} UGX</strong>
                </div>
                <button class="btn-primary" onclick="checkout()" style="width: 100%; margin-top: 20px; padding: 14px; background: #20B2AA; color: white; border: none; border-radius: 8px; cursor: pointer;">Proceed to Checkout</button>
                <a href="services.html" style="display: block; text-align: center; margin-top: 16px; color: #20B2AA; text-decoration: none;">Continue Shopping</a>
            </div>
        `;
    }
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Your cart is empty', true);
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    const total = subtotal + Math.round(subtotal * 0.1);
    const orderRef = 'AFS-' + Date.now().toString().slice(-8);

    if (!confirm(`Order Summary:\n\nTotal: ${total.toLocaleString()} UGX\n\nClick OK to place order. Our team will contact you within 10 minutes.`)) return;

    const order = { id: orderRef, date: new Date().toISOString(), items: cart, total, status: 'pending' };
    const orders = JSON.parse(localStorage.getItem('afriserve_orders') || '[]');
    orders.push(order);
    localStorage.setItem('afriserve_orders', JSON.stringify(orders));
    localStorage.setItem('afriserve_cart', '[]');
    updateCartCount();

    alert(`✅ Order placed!\n\nOrder ID: ${orderRef}\nTotal: ${total.toLocaleString()} UGX\n\nOur team will contact you within 10 minutes.`);
    window.location.href = 'index.html';
}

// ==================== 7. SEARCH ====================

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    if (!searchBtn || !searchInput) return;

    const go = () => {
        const term = searchInput.value.toLowerCase().trim();
        if (term) {
            localStorage.setItem('searchTerm', term);
            window.location.href = 'services.html';
        }
    };

    searchBtn.addEventListener('click', go);
    searchInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') go();
    });
}

// ==================== 8. INIT ====================

document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();

    if (document.getElementById('categoriesList')) loadCategoriesList();
    setupSearch();
    updateCartCount();

    if (window.location.pathname.includes('cart.html')) loadCart();

    document.querySelectorAll('.close').forEach(btn => btn.addEventListener('click', closeModal));
    window.addEventListener('click', e => {
        if (e.target.classList && e.target.classList.contains('modal')) closeModal();
    });

    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    if (loginBtn) loginBtn.addEventListener('click', () => showToast('Sign in coming soon!'));
    if (signupBtn) signupBtn.addEventListener('click', () => showToast('Sign up coming soon!'));

    console.log('AfriServe ready!');
});
