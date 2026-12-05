// Menu page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Menu category switching
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuSections = document.querySelectorAll('.menu-section');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            // Remove active class from all buttons and sections
            categoryBtns.forEach(b => b.classList.remove('active'));
            menuSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            btn.classList.add('active');
            document.getElementById(category).classList.add('active');
        });
    });

    // Quantity controls for menu items
    const quantityControls = document.querySelectorAll('.quantity-selector');
    
    quantityControls.forEach(control => {
        const minusBtn = control.querySelector('.minus');
        const plusBtn = control.querySelector('.plus');
        const quantitySpan = control.querySelector('.quantity');
        
        let quantity = 1;
        
        minusBtn.addEventListener('click', () => {
            if (quantity > 1) {
                quantity--;
                quantitySpan.textContent = quantity;
            }
        });
        
        plusBtn.addEventListener('click', () => {
            quantity++;
            quantitySpan.textContent = quantity;
        });
    });

    // Add to cart functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const menuItem = this.closest('.menu-item');
            const itemId = menuItem.dataset.item;
            const itemPrice = parseInt(menuItem.dataset.price);
            const itemName = menuItem.querySelector('h3').textContent;
            const quantity = parseInt(menuItem.querySelector('.quantity').textContent);
            
            // Get existing cart from localStorage
            let cart = JSON.parse(localStorage.getItem('mrCoffeeCart')) || [];
            
            // Check if item already exists in cart
            const existingItemIndex = cart.findIndex(item => item.id === itemId);
            
            if (existingItemIndex > -1) {
                // Update quantity if item exists
                cart[existingItemIndex].quantity += quantity;
            } else {
                // Add new item to cart
                cart.push({
                    id: itemId,
                    name: itemName,
                    price: itemPrice,
                    quantity: quantity
                });
            }
            
            // Save cart to localStorage
            localStorage.setItem('mrCoffeeCart', JSON.stringify(cart));
            
            // Show success message
            showAddToCartMessage(itemName, quantity);
            
            // Reset quantity to 1
            menuItem.querySelector('.quantity').textContent = '1';
        });
    });

    // Show add to cart success message
    function showAddToCartMessage(itemName, quantity) {
        // Create message element
        const message = document.createElement('div');
        message.className = 'cart-message';
        message.innerHTML = `
            <div class="cart-message-content">
                <span>✓ ${quantity}x ${itemName} added to cart!</span>
                <a href="./order.html">View Cart</a>
            </div>
        `;
        
        // Add styles
        message.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #8B4513, #A0522D);
            color: white;
            padding: 1rem;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .cart-message-content {
                display: flex;
                align-items: center;
                gap: 1rem;
            }
            .cart-message-content a {
                color: #D2B48C;
                text-decoration: none;
                font-weight: bold;
                padding: 0.3rem 0.8rem;
                background: rgba(255,255,255,0.2);
                border-radius: 15px;
                transition: background 0.3s ease;
            }
            .cart-message-content a:hover {
                background: rgba(255,255,255,0.3);
            }
        `;
        document.head.appendChild(style);
        
        // Add to page
        document.body.appendChild(message);
        
        // Remove after 3 seconds
        setTimeout(() => {
            message.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }, 300);
        }, 3000);
    }
});