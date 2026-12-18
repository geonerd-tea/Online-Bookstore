// Complete 15-book inventory (3 per category)
const books = [
  // Educational (3)
  { title: "Atomic Habits", author: "James Clear", category: "Educational", isbn: "9780735211292", price: "Rs. 2,495" },
  { title: "Deep Work", author: "Cal Newport", category: "Educational", isbn: "9781455586691", price: "Rs. 2,195" },
  { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", category: "Educational", isbn: "9781612681139", price: "Rs. 1,495" },

  // Political (3)
  { title: "The Prince", author: "Niccolò Machiavelli", category: "Political", isbn: "9780140449150", price: "Rs. 895" },
  { title: "Why Nations Fail", author: "Daron Acemoglu & James Robinson", category: "Political", isbn: "9780307719225", price: "Rs. 2,495" },
  { title: "Pakistan: A Hard Country", author: "Anatol Lieven", category: "Political", isbn: "9780141038247", price: "Rs. 2,595" },

  // Fiction (3)
  { title: "1984", author: "George Orwell", category: "Fiction", isbn: "9780451524935", price: "Rs. 895" },
  { title: "The Kite Runner", author: "Khaled Hosseini", category: "Fiction", isbn: "9781594631931", price: "Rs. 1,895" },
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", isbn: "9780062315007", price: "Rs. 1,595" },

  // History (3)
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "History", isbn: "9780099590088", price: "Rs. 2,295" },
  { title: "The Silk Roads", author: "Peter Frankopan", category: "History", isbn: "9781408839997", price: "Rs. 2,395" },
  { title: "The Anarchy", author: "William Dalrymple", category: "History", isbn: "9781408864395", price: "Rs. 2,595" },

  // Science & Technology (3)
  { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science & Technology", isbn: "9780553380163", price: "Rs. 1,695" },
  { title: "Clean Code", author: "Robert C. Martin", category: "Science & Technology", isbn: "9780132350884", price: "Rs. 5,495" },
  { title: "Life 3.0: Being Human in the Age of AI", author: "Max Tegmark", category: "Science & Technology", isbn: "9781101970317", price: "Rs. 2,195" }
];

// Built-in offline cover fallback (prevents broken image icons if offline)
const offlineCover = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://w3.org" width="80" height="120" viewBox="0 0 80 120">
    <rect width="80" height="120" rx="6" fill="#1e293b"/>
    <rect x="8" y="8" width="64" height="104" rx="3" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="40" y="55" font-family="Arial" font-size="11" fill="#f8fafc" text-anchor="middle" font-weight="bold">BOOK</text>
    <text x="40" y="72" font-family="Arial" font-size="9" fill="#cbd5e1" text-anchor="middle">COVER</text>
  </svg>`
);

const form = document.getElementById("orderForm");
const feedback = document.getElementById("feedback");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const category = document.getElementById("category").value;
    const bookName = document.getElementById("bookName").value.trim().toLowerCase();
    const author = document.getElementById("author").value.trim().toLowerCase();
    const isbn = document.getElementById("isbn").value.trim().replace(/-/g, "");
    const quantity = document.getElementById("quantity").value;
    const deliveryInput = document.querySelector('input[name="delivery"]:checked');

    // 1. Validate Name & Email
    if (!name || !email || !email.includes("@")) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Please enter your full name and a valid email address.";
      return;
    }

    // 2. Ensure at least one search field is filled
    if (!bookName && !author && !isbn) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Please enter a Book Name, Author, or ISBN to check availability.";
      return;
    }

    // 3. Validate Quantity & Delivery
    if (!quantity || Number(quantity) < 1) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Please enter a valid quantity of at least 1.";
      return;
    }

    const delivery = deliveryInput ? deliveryInput.value : "Standard Delivery";

    // 4. Search the 15-book catalogue
    const match = books.find(function (b) {
      const catMatch = category === "All" || b.category === category;
      const titleMatch = bookName && b.title.toLowerCase().includes(bookName);
      const authorMatch = author && b.author.toLowerCase().includes(author);
      const isbnMatch = isbn && b.isbn === isbn;
      return catMatch && (titleMatch || authorMatch || isbnMatch);
    });

    // 5. Display result with cover image
    if (match) {
      const coverUrl = `https://openlibrary.org{match.isbn}-M.jpg?default=false`;

      feedback.style.color = "#15803d";
      feedback.innerHTML =
        `<div style="display: flex; align-items: center; gap: 15px; margin-top: 10px;">` +
          `<img src="${coverUrl}" alt="${match.title}" style="width: 80px; border-radius: 4px; border: 1px solid #ccc;" ` +
          `onerror="this.onerror=null; this.src='${offlineCover}';">` +
          `<div>` +
            `<strong>In Stock!</strong> "${match.title}" by ${match.author} (${match.category}) is available at <strong>${match.price}</strong>.<br>` +
            `Order confirmed for <strong>${name}</strong> (Qty: ${quantity}, ${delivery}). Details sent to ${email}.` +
          `</div>` +
        `</div>`;
      form.reset();
    } else {
      feedback.style.color = "#b45309";
      feedback.textContent =
        "Book not currently listed in our 15-title catalogue. Your inquiry has been recorded, and we will email you at " +
        email + " once sourced!";
    }
  });
}


