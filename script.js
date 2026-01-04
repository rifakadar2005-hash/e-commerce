/* ---------- Users & Auth ---------- */
function register() {
    const name = regName.value;
    const email = regEmail.value;
    const password = regPassword.value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) {
        alert("Email already registered");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered Successfully!");
    showSection('login');
}

function login() {
    const email = loginEmail.value;
    const password = loginPassword.value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        showNav();
        showSection('home');
        showProducts();
    } else {
        alert("Invalid credentials");
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    hideNav();
    showSection('login');
}

/* ---------- Navigation ---------- */
function showSection(section) {
    const sections = ['login', 'register', 'home', 'cart', 'checkout', 'confirmation', 'dashboard'];
    sections.forEach(s => document.getElementById(s + 'Section').classList.add('hidden'));
    document.getElementById(section + 'Section').classList.remove('hidden');
}

function showNav() {
    navBar.classList.remove("hidden");
}

function hideNav() {
    navBar.classList.add("hidden");
}

/* ---------- Products ---------- */
const productList = [
    { id: 1, name: "Nike Shoes", price: 4000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoQxIBOQaMFomO9yBbTutITxrrv6WzsaqkZg&s" },
    { id: 2, name: "Blue T-Shirt", price: 800, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ91mLHShxwWo2W42NJje3YsHYVgWfXYSZ6g&s" },
    { id: 3, name: "Luxury Watch", price: 12000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzDkzNXkbFPvX_e8d_H5j0qzliUD21Bc6waw&s" },
    { id: 4, name: "Leather Bag", price: 3500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBY0BtQNEBoxHNRWj6_VIbPaabQMQYTq21Fg&s" }
];

function showProducts() {
    products.innerHTML = "";
    productList.forEach(p => {
        products.innerHTML += `
        <div class="product">
            <img src="${p.img}">
            <div>${p.name} - ₹${p.price}</div>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
    });
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(productList.find(p => p.id === id));
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

/* ---------- Cart ---------- */
function showCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((p, i) => {
        cartItems.innerHTML += `
        <div class="cart-item">
            <span>${p.name} - ₹${p.price}</span>
            <button onclick="removeItem(${i})">Remove</button>
        </div>`;
        total += p.price;
    });

    totalSpan = document.getElementById("total");
    totalSpan.innerText = total;
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

/* ---------- Checkout ---------- */
function placeOrder() {
    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;

    if (!address || !phone) {
        alert("Fill all fields");
        return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    const user = JSON.parse(localStorage.getItem("currentUser"));

    const order = {
        id: "ORD" + Math.floor(Math.random() * 10000),
        userEmail: user.email,   // 🔴 IMPORTANT
        items: cart,
        address,
        phone,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    document.getElementById("orderId").innerText = order.id;
    showSection("confirmation");
}


/* ---------- Dashboard ---------- */
function loadDashboard() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
        showSection("login");
        return;
    }

    document.getElementById("username").innerText = user.name;

    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // 🔴 Filter orders by logged-in user's email
    const userOrders = allOrders.filter(
        order => order.userEmail === user.email
    );

    const container = document.getElementById("orders");
    container.innerHTML = "";

    if (userOrders.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    userOrders.forEach(order => {
        container.innerHTML += `
        <div class="product">
            <p><strong>Order ID:</strong> ${order.id}</p>
            <p><strong>Items:</strong> ${order.items.length}</p>
            <p><strong>Date:</strong> ${order.date}</p>
        </div>
        `;
    });
}


/* ---------- Init ---------- */
showSection('login');
