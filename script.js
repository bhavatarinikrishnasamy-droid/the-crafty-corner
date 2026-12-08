
function orderProduct(productName) {
    const message = `Hello The Crafty Corner! 💗

I would like to order: ${productName}

Please share the details. Thank you!`;

    window.open(
        "https://wa.me/918072513815?text=" + encodeURIComponent(message),
        "_blank"
    );
}

// CUSTOM ORDER FORM
document.addEventListener("DOMContentLoaded", function () {
    const customOrderForm = document.getElementById("customOrderForm");

    if (customOrderForm) {
        customOrderForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("customerName").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const product = document.getElementById("customerProduct").value;
            const details = document.getElementById("customerDetails").value.trim();
            const selectedDate = document.getElementById("requiredDate").value;
            const date = selectedDate.split("-").reverse().join("-");

            if (!name || !phone || !product || !details || !date) {
                alert("Please fill all the details!");
                return;
            }

            const message = `Hello The Crafty Corner! 💗

I would like to place a custom order.

Name: ${name}
My WhatsApp Number: ${phone}
Product: ${product}
Design Details: ${details}
Required Date: ${date}

Please share the details. Thank you!`;

            const whatsappURL =
                "https://wa.me/918072513815?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");
        });
    }

    // CUSTOMER REVIEWS - WHATSAPP
    const reviewForm = document.getElementById("reviewForm");

    if (reviewForm) {
        reviewForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("reviewName").value.trim();
            const rating = document.getElementById("reviewRating").value;
            const review = document.getElementById("reviewMessage").value.trim();

            if (!name || !rating || !review) {
                alert("Please fill all review details!");
                return;
            }

            const stars = "★".repeat(Number(rating));

            const message = `Hello The Crafty Corner! 💗

I would like to share my review.

Customer Name: ${name}
Rating: ${stars} (${rating}/5)
Review: ${review}

Thank you!`;

            const whatsappURL =
                "https://wa.me/918072513815?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");
        });
    }
});

// PRODUCT SEARCH
function searchProducts() {
    const searchInput = document.getElementById("productSearch");
    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    products.forEach(function (product) {
        product.style.display =
            product.innerText.toLowerCase().includes(searchValue)
                ? ""
                : "none";
    });
}

// BACK TO TOP
document.addEventListener("DOMContentLoaded", function () {
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
