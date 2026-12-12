// Product List

const products = [

    { id: 1, name: "Notebook Set", category: "Stationery", price: 120, icon: "📓" },

    { id: 2, name: "Blue & Black Pens", category: "Stationery", price: 60, icon: "🖊️" },

    { id: 3, name: "Highlighter Pack", category: "Stationery", price: 90, icon: "🖍️" },

    { id: 4, name: "Pencil & Eraser Kit", category: "Stationery", price: 45, icon: "✏️" },

    { id: 5, name: "Geometry Box", category: "Stationery", price: 110, icon: "📐" },

    { id: 6, name: "Sticky Notes", category: "Stationery", price: 75, icon: "🗒️" },

    { id: 7, name: "Exam Writing Pad", category: "Study", price: 85, icon: "📋" },

    { id: 8, name: "Scientific Calculator", category: "Study", price: 450, icon: "🧮" },

    { id: 9, name: "Textbook", category: "Study", price: 350, icon: "📚" },

    { id: 10, name: "File Folder", category: "Study", price: 55, icon: "📁" },

    { id: 11, name: "Flash Cards", category: "Study", price: 99, icon: "🗂️" },

    { id: 12, name: "Desk Organizer", category: "Study", price: 180, icon: "🗃️" },

    { id: 13, name: "Water Bottle", category: "Campus", price: 220, icon: "🧴" },

    { id: 14, name: "Lunch Box", category: "Campus", price: 260, icon: "🍱" },

    { id: 15, name: "College Backpack", category: "Campus", price: 699, icon: "🎒" },

    { id: 16, name: "ID Card Holder", category: "Campus", price: 50, icon: "🪪" },

    { id: 17, name: "Umbrella", category: "Campus", price: 299, icon: "☂️" },

    { id: 18, name: "Coffee Mug", category: "Campus", price: 150, icon: "☕" },

    { id: 19, name: "USB Drive 32GB", category: "Tech", price: 399, icon: "💾" },

    { id: 20, name: "Wireless Mouse", category: "Tech", price: 499, icon: "🖱️" },

    { id: 21, name: "Earphones", category: "Tech", price: 299, icon: "🎧" },

    { id: 22, name: "Phone Stand", category: "Tech", price: 129, icon: "📱" },

    { id: 23, name: "Laptop Sleeve", category: "Tech", price: 349, icon: "💻" },

    { id: 24, name: "USB-C Cable", category: "Tech", price: 199, icon: "🔌" }

];


// Category

let category = "All";


// Cart Data

let cart = JSON.parse(localStorage.getItem("studoraCart") || "{}");


// Currency Format

const money = n =>
    "₹" + Math.round(n).toLocaleString("en-IN");


// Select Category

function setCategory(value, button) {

    category = value;

    document.querySelectorAll(".filters button")
        .forEach(b => b.classList.remove("active"));

    button.classList.add("active");

    renderProducts();

}


// Display Products

function renderProducts() {

    const term = document
        .getElementById("search")
        .value.toLowerCase();

    const shown = products.filter(p =>

        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(term)

    );

    document.getElementById("productCount")
        .textContent = shown.length + " products";

    document.getElementById("products").innerHTML =

        shown.map(p => `

        <article class="card">

            <div class="emoji">${p.icon}</div>

            <h3>${p.name}</h3>

            <div class="category">${p.category}</div>

            <div class="price-row">

                <span class="price">
                    ${money(p.price)}
                </span>

                <button class="add"
                    onclick="addToCart(${p.id})">
                    Add +
                </button>

            </div>

        </article>

        `).join("") || "<p>No products found.</p>";

}


// Add Product to Cart

function addToCart(id) {

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

}


// Change Quantity

function changeQty(id, delta) {

    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {

        delete cart[id];

    }

    saveCart();

}


// Save Cart

function saveCart() {

    localStorage.setItem(
        "studoraCart",
        JSON.stringify(cart)
    );

    renderCart();

}


// Display Cart and Calculate Bill

function renderCart() {

    let entries = Object.entries(cart);

    document.getElementById("cartCount")
        .textContent = entries.reduce(
            (s, [id, q]) => s + q, 0
        );

    let subtotal = entries.reduce(
        (s, [id, q]) =>
            s + products.find(p => p.id == id).price * q,
        0
    );


    document.getElementById("cartItems").innerHTML =

        entries.length

            ? entries.map(([id, q]) => {

                let p = products.find(x => x.id == id);

                return `

            <div class="cart-item">

                <div>

                    ${p.name}

                    <br>

                    <b>${money(p.price * q)}</b>

                </div>

                <div class="qty">

                    <button onclick="changeQty(${id},-1)">
                        −
                    </button>

                    ${q}

                    <button onclick="changeQty(${id},1)">
                        +
                    </button>

                </div>

            </div>

            `;

            }).join("")

            : '<p class="empty">Your cart is empty.</p>';


    // Bill Calculation

    let discount = subtotal * 0.10;

    let taxable = subtotal - discount;

    let gst = taxable * 0.18;

    let delivery =
        subtotal === 0 || subtotal >= 1000 ? 0 : 50;

    let total = taxable + gst + delivery;


    // Display Bill

    document.getElementById("subtotal")
        .textContent = money(subtotal);

    document.getElementById("discount")
        .textContent = "-" + money(discount);

    document.getElementById("gst")
        .textContent = money(gst);

    document.getElementById("delivery")
        .textContent = delivery ? money(delivery) : "Free";

    document.getElementById("total")
        .textContent = money(total);

}


// Place Order

function checkout() {

    if (!Object.keys(cart).length) {

        alert("Please add products to your cart first.");

        return;

    }

    alert("Thank you! Your demo order has been placed.");

    cart = {};

    saveCart();

}


// Run Website

renderProducts();

renderCart();