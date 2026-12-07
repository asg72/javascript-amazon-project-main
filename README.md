# Amazon E-Commerce Clone (Vanilla JavaScript)

A multi-page Amazon e-commerce web application built with **HTML, CSS, and Vanilla JavaScript**. This project simulates a complete online shopping workflow—from browsing and searching products to managing a shopping cart, placing orders, and tracking deliveries.

🔗 **Live Demo:** [View Deployed Site](https://asg72.github.io/javascript-amazon-project-main/amazon.html)

---

## ✨ Features

* **Product Catalog & Search (`amazon.html`):** Browse products dynamically loaded via asynchronous requests (`async/await`), filter items using the interactive search bar, select quantities, and add items to the cart.
* **Interactive Cart & Checkout (`checkout.html`):** Built using the **MVC (Model-View-Controller)** pattern to separate data state from DOM rendering. Supports updating item quantities, removing items, choosing delivery options, and calculating taxes and totals in real time.
* **Order History (`orders.html`):** Displays placed orders with timestamps, order totals, and an interactive **"Buy it again"** feature.
* **Package Tracking (`tracking.html`):** Tracks delivery progress for individual order items with dynamic status updates and progress indicators.
* **Persistent State:** Uses `localStorage` to retain cart items and order history across page reloads.
* **Automated Testing (`tests/`):** Includes unit and integration tests covering cart operations, data models, and asynchronous product loading.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+ Modules)
* **Architecture:** Model-View-Controller (MVC), Object-Oriented Programming (OOP)
* **Storage & Data:** `localStorage`, Fetch / Async-Await
* **Hosting:** GitHub Pages

---

## 📂 Project Structure

```text
javascript-amazon-project-main/
├── backend/         # Mock backend data and API responses
├── data/            # Cart, orders, products, and delivery option models
├── images/          # Product photos, icons, and UI assets
├── script/          # Page controllers and modular JS logic
├── styles/          # Page-specific and shared CSS stylesheets
├── tests/           # Unit and async test suites
├── amazon.html      # Main storefront / product listing page
├── checkout.html    # Cart review and payment summary page
├── orders.html      # Past orders and "Buy it again" page
└── tracking.html    # Live package delivery tracking page
