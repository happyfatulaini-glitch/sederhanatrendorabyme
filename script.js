// Mengambil data dari LocalStorage
let products = JSON.parse(
    localStorage.getItem("wishlist")
) || [];

// Menampilkan produk
function showProducts() {
    const list = document.getElementById("wishlist");

    list.innerHTML = "";

    products.forEach((product, index) => {
        list.innerHTML += `
            <li>
                ${product}
                <button onclick="deleteProduct(${index})">
                    Hapus
                </button>
            </li>
        `;
    });
}

// Menambahkan produk
function addProduct() {
    const input = document.getElementById("product");

    if (input.value.trim() === "") {
        alert("Masukkan nama produk!");
        return;
    }

    products.push(input.value);

    // Menyimpan data ke LocalStorage
    localStorage.setItem(
        "wishlist",
        JSON.stringify(products)
    );

    input.value = "";

    showProducts();
}

// Menghapus produk
function deleteProduct(index) {
    products.splice(index, 1);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(products)
    );

    showProducts();
}

// Menampilkan data saat halaman dibuka
showProducts();
