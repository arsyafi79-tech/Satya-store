let cart = [];

function addToCart(product, price) {
    cart.push({product, price});
    alert(product + " berhasil ditambahkan ke keranjang!");
}

function filterProducts(category) {
    let products = document.querySelectorAll('.product');
    products.forEach(p => {
        if (category === 'all' || p.dataset.category === category) {
            p.style.display = 'block';
        } else {
            p.style.display = 'none';
        }
    });
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({behavior: 'smooth'});
}
