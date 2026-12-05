// Order form functionality
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('orderForm');
    
    // Add-on prices
    const addonPrices = {
        'extra-caramel': 4000,
        'extra-shot': 10000
    };
    
    // Initialize add-on quantities
    const addonQuantities = {
        'extra-caramel': 0,
        'extra-shot': 0
    };
    
    // Load cart from localStorage
    loadCartItems();
    
    // Add-on quantity control functionality
    const addonButtons = document.querySelectorAll('.add-ons .qty-btn');
    addonButtons.forEach(button => {
        button.addEventListener('click', function() {
            const item = this.dataset.item;
            const isPlus = this.classList.contains('plus');
            const quantityElement = document.getElementById(item + '-qty');
            
            if (isPlus) {
                addonQuantities[item]++;
            } else {
                if (addonQuantities[item] > 0) {
                    addonQuantities[item]--;
                }
            }
            
            quantityElement.textContent = addonQuantities[item];
            updateTotalPrice();
        });
    });
    
    // Load cart items from localStorage
    function loadCartItems() {
        const cart = JSON.parse(localStorage.getItem('mrCoffeeCart')) || [];
        const cartItemsContainer = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        
        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            updateTotalPrice();
            return;
        }
        
        emptyCart.style.display = 'none';
        
        // Clear existing items
        const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
        existingItems.forEach(item => item.remove());
        
        // Add cart items
        cart.forEach((item, index) => {
            const cartItem = createCartItemElement(item, index);
            cartItemsContainer.appendChild(cartItem);
        });
        
        updateTotalPrice();
    }
    
    // Create cart item element
    function createCartItemElement(item, index) {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rp. ${item.price.toLocaleString('id-ID')}</div>
            </div>
            <div class="cart-item-controls">
                <div class="cart-quantity-controls">
                    <button type="button" class="qty-btn minus" data-index="${index}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button type="button" class="qty-btn plus" data-index="${index}">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-index="${index}">×</button>
            </div>
            <div class="cart-item-total">Rp. ${(item.price * item.quantity).toLocaleString('id-ID')}</div>
        `;
        
        // Add event listeners for quantity controls
        const minusBtn = cartItem.querySelector('.minus');
        const plusBtn = cartItem.querySelector('.plus');
        const removeBtn = cartItem.querySelector('.remove-item-btn');
        
        minusBtn.addEventListener('click', () => updateCartItemQuantity(index, -1));
        plusBtn.addEventListener('click', () => updateCartItemQuantity(index, 1));
        removeBtn.addEventListener('click', () => removeCartItem(index));
        
        return cartItem;
    }
    
    // Update cart item quantity
    function updateCartItemQuantity(index, change) {
        let cart = JSON.parse(localStorage.getItem('mrCoffeeCart')) || [];
        
        if (cart[index]) {
            cart[index].quantity += change;
            
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            
            localStorage.setItem('mrCoffeeCart', JSON.stringify(cart));
            loadCartItems();
        }
    }
    
    // Remove cart item
    function removeCartItem(index) {
        let cart = JSON.parse(localStorage.getItem('mrCoffeeCart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('mrCoffeeCart', JSON.stringify(cart));
        loadCartItems();
    }
    
    // Update total price
    function updateTotalPrice() {
        const cart = JSON.parse(localStorage.getItem('mrCoffeeCart')) || [];
        let total = 0;
        
        // Calculate cart items total
        cart.forEach(item => {
            total += item.price * item.quantity;
        });
        
        // Add add-ons total
        for (const addon in addonQuantities) {
            total += addonQuantities[addon] * addonPrices[addon];
        }
        
        document.getElementById('totalPrice').textContent = 'Rp. ' + total.toLocaleString('id-ID');
        
        // Enable/disable order button based on cart content
        const placeOrderBtn = document.querySelector('.place-order-btn');
        if (cart.length === 0 && Object.values(addonQuantities).every(qty => qty === 0)) {
            placeOrderBtn.disabled = true;
            placeOrderBtn.textContent = 'CART IS EMPTY';
        } else {
            placeOrderBtn.disabled = false;
            placeOrderBtn.textContent = 'PLACE ORDER';
        }
    }
    
    // Form validation
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });
        
        // Validate name
        const name = document.getElementById('orderName').value.trim();
        if (!name) {
            document.getElementById('nameError').textContent = 'Name is required';
            isValid = false;
        }
        
        // Validate email
        const email = document.getElementById('email').value.trim();
        const emailPattern = /^[^\s@]+@(gmail\.com|hotmail\.com|yahoo\.com|binus\.ac\.id)$/;
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required';
            isValid = false;
        } else if (!emailPattern.test(email)) {
            document.getElementById('emailError').textContent = 'Email must be @gmail.com, @hotmail.com, @yahoo.com, or @binus.ac.id';
            isValid = false;
        }
        
        // Validate password
        const password = document.getElementById('password').value;
        const specialCharPattern = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
        if (!password) {
            document.getElementById('passwordError').textContent = 'Password is required';
            isValid = false;
        } else if (!specialCharPattern.test(password)) {
            document.getElementById('passwordError').textContent = 'Password must contain at least one special character';
            isValid = false;
        }
        
        // Validate gender
        const gender = document.getElementById('gender').value;
        if (!gender) {
            document.getElementById('genderError').textContent = 'Gender is required';
            isValid = false;
        }
        
        // Validate date of birth
        const dob = document.getElementById('dateOfBirth').value;
        if (!dob) {
            document.getElementById('dobError').textContent = 'Date of birth is required';
            isValid = false;
        }
        
        // Check if cart has items
        const cart = JSON.parse(localStorage.getItem('mrCoffeeCart')) || [];
        if (cart.length === 0 && Object.values(addonQuantities).every(qty => qty === 0)) {
            alert('Please add items to your cart before placing an order.');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            alert('Order placed successfully! Thank you for choosing Mr.Coffee.');
            
            // Clear cart and form
            localStorage.removeItem('mrCoffeeCart');
            form.reset();
            
            // Reset add-on quantities
            for (const addon in addonQuantities) {
                addonQuantities[addon] = 0;
                document.getElementById(addon + '-qty').textContent = '0';
            }
            
            // Reload cart display
            loadCartItems();
        }
    });
    
    // Initialize total price
    updateTotalPrice();
});