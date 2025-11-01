// Initialize menu items if not exists
const initializeMenu = () => {
    if (!localStorage.getItem('restaurant_menu')) {
        const defaultMenu = [
            { id: 1, name: 'Idly', category: 'Breakfast', price: 30.00, image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=300&fit=crop', description: 'Soft and fluffy steamed rice cakes' },
            { id: 2, name: 'Puttu', category: 'Breakfast', price: 35.00, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', description: 'Steamed rice cake with coconut' },
            { id: 3, name: 'Dosa', category: 'Breakfast', price: 40.00, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', description: 'Crispy fermented crepe' },
            { id: 4, name: 'Puri', category: 'Breakfast', price: 25.00, image: 'https://images.unsplash.com/photo-1563379091339-03246963d6d9?w=400&h=300&fit=crop', description: 'Deep-fried bread' },
            { id: 5, name: 'Pongal', category: 'Breakfast', price: 45.00, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop', description: 'Rice and lentil dish' },
            { id: 6, name: 'Vadai', category: 'Breakfast', price: 30.00, image: 'https://images.unsplash.com/photo-1573821663912-989925718710?w=400&h=300&fit=crop', description: 'Crispy lentil fritters' },
            { id: 7, name: 'Upuma', category: 'Breakfast', price: 35.00, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', description: 'Semolina savory porridge' },
            { id: 8, name: 'Adai', category: 'Breakfast', price: 50.00, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', description: 'Multi-lentil dosa' },
            { id: 9, name: 'Chapathi', category: 'Bread', price: 20.00, image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop', description: 'Flatbread' },
            { id: 10, name: 'Lemon Rice', category: 'Rice', price: 55.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop', description: 'Tangy lemon flavored rice' },
            { id: 11, name: 'Tomato Rice', category: 'Rice', price: 55.00, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop', description: 'Tomato and spice flavored rice' },
            { id: 12, name: 'Sambar Rice', category: 'Rice', price: 60.00, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', description: 'Rice with sambar curry' }
        ];
        localStorage.setItem('restaurant_menu', JSON.stringify(defaultMenu));
    }
};

// Load and display menu
const loadMenu = () => {
    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';

    menu.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(item.name)}'">
            <div class="menu-item-info">
                <h3>${item.name}</h3>
                <p class="category">${item.category}</p>
                <p class="price">₹${item.price.toFixed(2)}</p>
                <p class="description">${item.description || ''}</p>
                <button class="btn-add-cart" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
};

// Cart functions
const getCart = () => {
    return JSON.parse(localStorage.getItem('restaurant_cart')) || [];
};

const saveCart = (cart) => {
    localStorage.setItem('restaurant_cart', JSON.stringify(cart));
};

const addToCart = (itemId) => {
    const menu = JSON.parse(localStorage.getItem('restaurant_menu')) || [];
    const item = menu.find(m => m.id === itemId);
    
    if (!item) return;

    const cart = getCart();
    const existingItem = cart.find(c => c.itemId === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            itemId: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartDisplay();
};

const removeFromCart = (itemId) => {
    const cart = getCart();
    const filteredCart = cart.filter(c => c.itemId !== itemId);
    saveCart(filteredCart);
    updateCartDisplay();
};

const updateQuantity = (itemId, change) => {
    const cart = getCart();
    const item = cart.find(c => c.itemId === itemId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart(cart);
            updateCartDisplay();
        }
    }
};

const clearCart = () => {
    if (confirm('Are you sure you want to clear the cart?')) {
        localStorage.removeItem('restaurant_cart');
        updateCartDisplay();
    }
};

const updateCartDisplay = () => {
    const cart = getCart();
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const payBtn = document.getElementById('pay-now-btn');
    const printBtn = document.getElementById('print-bill-btn');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        payBtn.disabled = true;
        printBtn.disabled = true;
        return;
    }

    let total = 0;
    cartItems.innerHTML = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="item-price">₹${item.price.toFixed(2)} × ${item.quantity}</p>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.itemId}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.itemId}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.itemId})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);
    payBtn.disabled = false;
    printBtn.disabled = false;
};

// Payment functions
const openPaymentModal = () => {
    const modal = document.getElementById('payment-modal');
    modal.style.display = 'block';
};

const closePaymentModal = () => {
    const modal = document.getElementById('payment-modal');
    modal.style.display = 'none';
};

const confirmPayment = () => {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    // Generate bill number
    const billNumber = 'BILL-' + Date.now();
    const date = new Date();
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Create transaction
    const transaction = {
        id: Date.now(),
        billNumber: billNumber,
        date: date.toISOString(),
        items: cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: total,
        timestamp: date.getTime()
    };

    // Save transaction
    const transactions = JSON.parse(localStorage.getItem('restaurant_transactions')) || [];
    transactions.push(transaction);
    localStorage.setItem('restaurant_transactions', JSON.stringify(transactions));

    // Clear cart
    localStorage.removeItem('restaurant_cart');
    updateCartDisplay();
    
    // Close modal
    closePaymentModal();
    
    alert('Payment confirmed! Bill number: ' + billNumber);
};

// Print bill
const printBill = () => {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    const billNumber = 'BILL-' + Date.now();
    const date = new Date();
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update print bill content
    document.getElementById('bill-number').textContent = billNumber;
    document.getElementById('bill-date').textContent = date.toLocaleString();
    
    const printItems = document.getElementById('print-items');
    printItems.innerHTML = '';
    cart.forEach(item => {
        const billItem = document.createElement('div');
        billItem.className = 'bill-item';
        billItem.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        `;
        printItems.appendChild(billItem);
    });

    document.getElementById('print-total').textContent = total.toFixed(2);

    // Trigger print
    window.print();
};

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeMenu();
    loadMenu();
    updateCartDisplay();

    // Clear cart button
    document.getElementById('clear-cart-btn').addEventListener('click', clearCart);

    // Pay now button
    document.getElementById('pay-now-btn').addEventListener('click', openPaymentModal);

    // Print bill button
    document.getElementById('print-bill-btn').addEventListener('click', printBill);

    // Modal close
    document.querySelector('.close').addEventListener('click', closePaymentModal);
    document.getElementById('cancel-payment-btn').addEventListener('click', closePaymentModal);

    // Confirm payment
    document.getElementById('confirm-payment-btn').addEventListener('click', confirmPayment);

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('payment-modal');
        if (e.target === modal) {
            closePaymentModal();
        }
    });
});

