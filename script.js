const slimPlanProducts = [
    {
        title: "Wellosophy Meal Replacement for Weight Control Vanilla Flavour",
        category: "Meal Replacement",
        price: 149990
    },
    {
        title: "Wellosophy Meal Replacement for Weight Control Chocolate Flavour",
        category: "Meal Replacement",
        price: 149990
    },
    {
        title: "Wellosophy Omega 3 Fish Oil Capsule",
        category: "Wellness Supplements",
        price: 45990
    },
    {
        title: "Wellosophy Wellness Pack Woman",
        category: "Wellness Supplements",
        price: 89990
    }
];
async function fetchProducts() {
    displayProducts();

    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
}

fetchProducts();

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

function displayProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = slimPlanProducts.filter(product => {
        const matchesSearch =
            product.title.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const productList = document.getElementById("product-list");

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = filteredProducts.map(product => `
        <div>
            <h3>${product.title}</h3>
            <p>${product.category}</p>
            <p>₦${product.price.toLocaleString()}</p>
            <button onclick="addToCart()">Add to Cart</button>
        </div>
    `).join("");
}

searchInput.addEventListener("input", displayProducts);
categoryFilter.addEventListener("change", displayProducts);

let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cart-count").textContent = cartCount;
}