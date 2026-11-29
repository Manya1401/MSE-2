const books = [
    {
        id: 1,
        name: "Engineering Mathematics-I",
        author: "N.P. Bali",
        price: 450,
        image: "https://placehold.co/120x160/1a365d/ffffff?text=Maths+I"
    },
    {
        id: 2,
        name: "Digital Logic Design",
        author: "M. Morris Mano",
        price: 550,
        image: "https://placehold.co/120x160/2b6cb0/ffffff?text=Digital+Logic"
    },
    {
        id: 3,
        name: "Let Us C",
        author: "Yashavant Kanetkar",
        price: 380,
        image: "https://placehold.co/120x160/2f855a/ffffff?text=Let+Us+C"
    },
    {
        id: 4,
        name: "Engineering Physics",
        author: "H.K. Malik",
        price: 420,
        image: "https://placehold.co/120x160/b7791f/ffffff?text=Physics"
    },
    {
        id: 5,
        name: "HTML & CSS Design",
        author: "Jon Duckett",
        price: 500,
        image: "https://placehold.co/120x160/c53030/ffffff?text=HTML+%26+CSS"
    },
    {
        id: 6,
        name: "Python Crash Course",
        author: "Eric Matthes",
        price: 600,
        image: "https://placehold.co/120x160/553c9a/ffffff?text=Python"
    }
];


let cart = [];


function displayBooks() {
    const bookList = document.getElementById("book-list");
    let htmlContent = "";

    for (let i = 0; i < books.length; i++) {
        htmlContent += `
            <div class="book-card">
                <img src="${books[i].image}" alt="${books[i].name}">
                <h3>${books[i].name}</h3>
                <p class="author">By ${books[i].author}</p>
                <p class="price">₹${books[i].price}</p>
                <button type="button" class="btn-add" onclick="addToCart(${i})">Add to Cart</button>
            </div>
        `;
    }

    bookList.innerHTML = htmlContent;
}


function addToCart(bookIndex) {
    const selectedBook = books[bookIndex];
    cart.push(selectedBook); 
    updateCart();
}


function removeFromCart(cartIndex) {
    cart.splice(cartIndex, 1); 
    updateCart();
}


function clearCart() {
    cart = []; 
    updateCart();
}


function updateCart() {
    const cartBody = document.getElementById("cart-body");
    const totalPriceElement = document.getElementById("total-price");

    let tableRows = "";
    let total = 0;

    if (cart.length === 0) {
        tableRows = `<tr><td colspan="4" style="text-align:center;">Your cart is empty.</td></tr>`;
    } else {
        for (let i = 0; i < cart.length; i++) {
            total = total + cart[i].price;
            tableRows += `
                <tr>
                    <td>${cart[i].name}</td>
                    <td>${cart[i].author}</td>
                    <td>₹${cart[i].price}</td>
                    <td>
                        <button type="button" class="btn-remove" onclick="removeFromCart(${i})">Remove</button>
                    </td>
                </tr>
            `;
        }
    }

    cartBody.innerHTML = tableRows;
    totalPriceElement.textContent = total;
}


displayBooks();
updateCart();