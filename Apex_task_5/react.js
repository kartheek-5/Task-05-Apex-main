
var products = [
    { name: "iPhone 13", category: "mobile", price: 70000 },
    { name: "Samsung S22", category: "mobile", price: 65000 },
    { name: "HP Laptop", category: "laptop", price: 55000 },
    { name: "MacBook Air", category: "laptop", price: 90000 }
];


function displayProducts(data) {
    var container = document.getElementById("productContainer");
    container.innerHTML = "";

    data.forEach(function(p) {
        container.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Price: ₹${p.price}</p>
            </div>
        `;
    });
}


function updateProducts() {
    var search = document.getElementById("searchBox").value.toLowerCase();
    var filter = document.getElementById("categoryFilter").value;
    var sort = document.getElementById("sortPrice").value;

    var result = products.filter(function(p) {
        var matchesSearch = p.name.toLowerCase().includes(search);
        var matchesFilter = (filter === "all" ? true : p.category === filter);
        return matchesSearch && matchesFilter;
    });

    if (sort === "low") result.sort((a,b) => a.price - b.price);
    if (sort === "high") result.sort((a,b) => b.price - a.price);

    displayProducts(result);
}

document.getElementById("searchBox").addEventListener("input", updateProducts);
document.getElementById("categoryFilter").addEventListener("change", updateProducts);
document.getElementById("sortPrice").addEventListener("change", updateProducts);

displayProducts(products);


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var msg = document.getElementById("message").value.trim();
    var output = document.getElementById("formMsg");

    if (name === "" || email === "" || msg === "") {
        output.textContent = "All fields are required!";
        output.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        output.textContent = "Enter a valid email!";
        output.style.color = "red";
        return;
    }

    output.textContent = "Message sent successfully!";
    output.style.color = "green";

    document.getElementById("contactForm").reset();
});
