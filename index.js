const cartCount = document.querySelector("#cart-count");
let cartItems = 0;

document.querySelectorAll(".friend-button").forEach((button) => {
    button.addEventListener("click", () => {
        const isAdded = button.classList.toggle("added");
        button.textContent = isAdded ? "Friend added" : "Add friend";
    });
});

document.querySelectorAll(".favorite").forEach((button) => {
    button.addEventListener("click", () => {
        const isActive = button.classList.toggle("active");
        button.setAttribute(
            "aria-label",
            isActive ? "Remove from favorites" : "Add to favorites"
        );
    });
});

document.querySelectorAll(".add-cart").forEach((button) => {
    button.addEventListener("click", () => {
        if (!button.classList.contains("added")) {
            cartItems += 1;
            cartCount.textContent = String(cartItems);
        }

        button.classList.add("added");
        button.textContent = "Added";

        window.setTimeout(() => {
            button.classList.remove("added");
            button.textContent = "Add to cart";
        }, 1200);
    });
});

const productSearch = document.querySelector("#product-search");
const productCards = document.querySelectorAll(".product-card");
const emptyState = document.querySelector("#empty-state");

productSearch.addEventListener("input", () => {
    const query = productSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
        const matches = card.dataset.name.includes(query);
        card.hidden = !matches;
        if (matches) {
            visibleCount += 1;
        }
    });

    emptyState.hidden = visibleCount !== 0;
});

