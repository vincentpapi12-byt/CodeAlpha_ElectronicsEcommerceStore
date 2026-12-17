
const productList = document.getElementById("productList");
const editModal = document.getElementById("editModal");
const editName = document.getElementById("editName");
const editPrice = document.getElementById("editPrice");
const editInStock = document.getElementById("editInStock");
const cancelEdit = document.getElementById("cancelEdit");
const editForm = document.getElementById("editForm");
let editingProductId = null;


function displayProducts(products) {
    productList.innerHTML = "";

    products.forEach(product => {
        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: R${product.price}</p>
            <p>${product.inStock ? "In Stock" : "Out of Stock"}</p>
            <button class="edit-button" data-id="${product._id}">Edit</button>
            <button class="delete-button" data-id="${product._id}">Delete</button>
        `;

        productList.appendChild(productCard);
    });


    const editButtons = document.querySelectorAll(".edit-button");

    editButtons.forEach(button => {
        button.addEventListener("click", async() => {
           const id = button.dataset.id;
           editingProductId = id;

        const response = await fetch(`/products/${id}`);
        const product = await response.json();

        editName.value = product.name;
        editPrice.value = product.price;
        editInStock.checked = product.inStock;

        editModal.style.display = "flex";
        });

      

    });
      const deleteButtons = document.querySelectorAll(".delete-button");

        deleteButtons.forEach(button => {
            button.addEventListener("click", async () => {
               const id = button.dataset.id;

            const confirmDelete = confirm("Are you sure you want to delete this product?");

            if (!confirmDelete) {
                return;
            }

           try {
    const response = await fetch(`/products/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.message);
        return;
    }

    alert("Product deleted successfully!");

    loadProducts();

} catch (error) {
    console.error("Error deleting product:", error);
}
            });
        });
}

cancelEdit.addEventListener("click", () => {
    editModal.style.display = "none";
});

editForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const updatedProduct = {
        name: editName.value,
        price: Number(editPrice.value),
        inStock: editInStock.checked
    };

    const response = await fetch(`/products/${editingProductId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedProduct)
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.message);
        return;
    }

    editModal.style.display = "none";
    loadProducts();

    alert("Product updated successfully!");
});

async function loadProducts() {
    console.log("loadProducts is running");
    try {
       const response = await fetch("/products");

       console.log("Response status:", response.status);

        const products = await response.json();
        console.log("Products received:", products);

        displayProducts(products);

    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

loadProducts();



const productForm = document.getElementById("productForm");

productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const price = Number(document.getElementById("price").value);
    const inStock = document.getElementById("inStock").checked;

    const newProduct = {
        name,
        price,
        inStock
    };

    try {
        const response = await fetch("/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message);
            return;
        }

        alert("Product added successfully!");

        productForm.reset();

        loadProducts();

    } catch (error) {
        console.error("Error adding product:", error);
    }
});
