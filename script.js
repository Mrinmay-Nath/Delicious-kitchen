let cart = [];
let total = 0;

const menuSearch = document.getElementById("menuSearch");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const searchStatus = document.getElementById("searchStatus");

function filterMenu() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const items = document.querySelectorAll(".menu .item");
    let visibleCount = 0;

    items.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const itemCategory = item.dataset.category;
        const matchesSearch = text.includes(query);
        const matchesCategory = category === "All" || itemCategory === category;
        const isVisible = matchesSearch && matchesCategory;

        item.classList.toggle("hidden", !isVisible);
        if (isVisible) visibleCount++;
    });

    if (visibleCount === 0) {
        searchStatus.textContent = "No menu items match your search.";
    } else if (query || category !== "All") {
        searchStatus.textContent = visibleCount + " menu item" + (visibleCount === 1 ? "" : "s") + " found.";
    } else {
        searchStatus.textContent = "";
    }
}

menuSearch.addEventListener("submit", function (event) {
    event.preventDefault();
    filterMenu();
});

categorySelect.addEventListener("change", filterMenu);
searchInput.addEventListener("input", filterMenu);

function addToCart(name, price) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    if (found == false) {
        cart.push({name: name, price: price, quantity: 1});
    }
    showCart();
}

function showCart() {
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";
    total = 0;
    let count = 0;
    for (let i = 0; i < cart.length; i++) {
        let amount = cart[i].price * cart[i].quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <h4>${cart[i].name}</h4>
                <p>₹${amount}</p>
                <div class="quantity">
                    <button onclick="decrease(${i})">-</button>
                    <span>${cart[i].quantity}</span>
                    <button onclick="increase(${i})">+</button>
                </div>
            </div>`;
        total = total + amount;
        count = count + cart[i].quantity;
    }
    if (cart.length == 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }
    document.getElementById("total").innerText = total;
    document.getElementById("count").innerText = count;
}

function increase(index) {
    cart[index].quantity++;
    showCart();
}

function decrease(index) {
    cart[index].quantity--;
    if (cart[index].quantity == 0) {
        cart.splice(index, 1);
    }
    showCart();
}

function placeOrder() {
    if (cart.length == 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully!\nTotal Amount: Rs. " + total);
        cart = [];
        showCart();
    }
}
