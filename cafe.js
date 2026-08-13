// ==========================================
// 1. Get Add To Cart Buttons
// ==========================================

const addToCartButtons = document.querySelectorAll('.add-to-cart');


// ==========================================
// 2. Get Cart Elements
// ==========================================

const cartCountElement = document.getElementById('cart-count');

const cartIcon = document.querySelector('.cart-icon');


// ==========================================
// 3. Get Cart From LocalStorage
// ==========================================

let cart = JSON.parse(localStorage.getItem('cart')) || [];


// ==========================================
// 4. Update Cart Count
// ==========================================

function updateCartCount() {

    let count = 0;

    cart.forEach(function(product) {

        count += product.quantity;

    });

    if (cartCountElement) {

        cartCountElement.textContent = count;

    }
}


// ==========================================
// 5. Update Count When Page Opens
// ==========================================

updateCartCount();


// ==========================================
// 6. Add Product To Cart
// ==========================================

addToCartButtons.forEach(function(button) {

    button.addEventListener('click', function(e) {

        e.preventDefault();


        // ==================================
        // Get Product Data From HTML
        // ==================================

        const product = {

            id: button.dataset.id,

            name: button.dataset.name,

            price: Number(button.dataset.price),

            image: button.dataset.image,

            quantity: 1

        };


        // ==================================
        // Check If Product Already Exists
        // ==================================

        const existingProduct = cart.find(function(item) {

            return item.id === product.id;

        });


        // ==================================
        // If Product Exists
        // ==================================

        if (existingProduct) {

            existingProduct.quantity++;

        }


        // ==================================
        // If Product Is New
        // ==================================

        else {

            cart.push(product);

        }


        // ==================================
        // Save Cart In LocalStorage
        // ==================================

        localStorage.setItem(
            'cart',
            JSON.stringify(cart)
        );


        // ==================================
        // Update Cart Number
        // ==================================

        updateCartCount();


        // ==================================
        // Flying +1 Animation
        // ==================================

        let flyer = document.createElement('div');

        flyer.classList.add('flying-item');

        flyer.textContent = '+1';


        // Get Button Position

        let rect = button.getBoundingClientRect();


        flyer.style.left = rect.left + 'px';

        flyer.style.top = rect.top + 'px';


        // Add Flyer To Page

        document.body.appendChild(flyer);


        // ==================================
        // Get Cart Position
        // ==================================

        if (cartIcon) {

            let cartRect = cartIcon.getBoundingClientRect();


            // Move Flyer To Cart

            setTimeout(function() {

                flyer.style.left = cartRect.left + 'px';

                flyer.style.top = cartRect.top + 'px';

                flyer.style.opacity = '0';

                flyer.style.transform = 'scale(0.5)';

            }, 10);

        }


        // ==================================
        // Remove Flyer
        // ==================================

        setTimeout(function() {

            flyer.remove();

        }, 800);


        // ==================================
        // Optional Message
        // ==================================

        console.log(
            product.name + ' added to cart'
        );

    });

});