function addToCart(item) {
    alert(item + " has been added to your cart!");
}

function shopNow() {
    document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
}

function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}