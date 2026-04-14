function enterStore(){
    window.location.href = "main.html";
}

function showSection(sectionId){
    let sections = document.querySelectorAll(".section");

    sections.forEach(function(section){
        section.classList.remove("active-section");
    });

    document.getElementById(sectionId).classList.add("active-section");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

let cart = [];
let total = 0;

function addToCart(product, price, image){
    cart.push({product, price, image});
    total += price;

    updateCart();
}

function updateCart(){
    let cartItems = document.getElementById("cartItems");
    let cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    if(cart.length === 0){
        cartItems.innerHTML = "<p class='empty-cart'>No items yet.</p>";
    } else {
        cart.forEach(item => {
            let cartCard = document.createElement("div");
            cartCard.className = "cart-item-card";

            cartCard.innerHTML = `
                <img src="${item.image}" alt="${item.product}">
                <div class="cart-item-info">
                    <h4>${item.product}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
            `;

            cartItems.appendChild(cartCard);
        });
    }

    cartTotal.textContent = total.toFixed(2);
}

function placeOrder(){
    let msg = document.getElementById("orderMessage");

    msg.style.display = "block";
    msg.innerHTML = "Order placed successfully! Track it in Status.";
}

function searchProducts(value){
    let cards = document.querySelectorAll(".product-card");
    let keyword = value.toLowerCase();

    cards.forEach(card => {
        let name = card.getAttribute("data-name");

        if(name.includes(keyword)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}