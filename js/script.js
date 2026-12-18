const books = [
  { title: "Atomic Habits", author: "James Clear", category: "Educational", isbn: "9780735211292", price: "Rs. 2,495" },
  { title: "Deep Work", author: "Cal Newport", category: "Educational", isbn: "9781455586691", price: "Rs. 2,195" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Educational", isbn: "9780374533557", price: "Rs. 2,695" },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", category: "Educational", isbn: "9781982137274", price: "Rs. 2,395" },
  { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", category: "Educational", isbn: "9781612681139", price: "Rs. 1,495" },
  { title: "How to Win Friends & Influence People", author: "Dale Carnegie", category: "Educational", isbn: "9780671027032", price: "Rs. 699" },
  { title: "Make It Stick: The Science of Successful Learning", author: "Peter C. Brown", category: "Educational", isbn: "9780674729018", price: "Rs. 2,895" },
  { title: "Mindset: The New Psychology of Success", author: "Carol S. Dweck", category: "Educational", isbn: "9780345472328", price: "Rs. 1,995" },
  { title: "Educated", author: "Tara Westover", category: "Educational", isbn: "9780399590504", price: "Rs. 2,295" },
  { title: "The Elements of Style", author: "William Strunk Jr.", category: "Educational", isbn: "9780205309023", price: "Rs. 1,195" },

  { title: "The Prince", author: "Niccolò Machiavelli", category: "Political", isbn: "9780140449150", price: "Rs. 895" },
  { title: "Why Nations Fail", author: "Daron Acemoglu & James Robinson", category: "Political", isbn: "9780307719225", price: "Rs. 2,495" },
  { title: "The Republic", author: "Plato", category: "Political", isbn: "9780140455113", price: "Rs. 1,095" },
  { title: "The Communist Manifesto", author: "Karl Marx & Friedrich Engels", category: "Political", isbn: "9780140447576", price: "Rs. 795" },
  { title: "Prisoners of Geography", author: "Tim Marshall", category: "Political", isbn: "9781783962433", price: "Rs. 1,995" },
  { title: "The Origins of Political Order", author: "Francis Fukuyama", category: "Political", isbn: "9780374533229", price: "Rs. 2,795" },
  { title: "Pakistan: A Hard Country", author: "Anatol Lieven", category: "Political", isbn: "9780141038247", price: "Rs. 2,595" },
  { title: "World Order", author: "Henry Kissinger", category: "Political", isbn: "9780143127710", price: "Rs. 2,195" },
  { title: "Leviathan", author: "Thomas Hobbes", category: "Political", isbn: "9780140431957", price: "Rs. 1,295" },
  { title: "The Clash of Civilizations", author: "Samuel P. Huntington", category: "Political", isbn: "9780684844411", price: "Rs. 2,395" },

  { title: "1984", author: "George Orwell", category: "Fiction", isbn: "9780451524935", price: "Rs. 895" },
  { title: "The Kite Runner", author: "Khaled Hosseini", category: "Fiction", isbn: "9781594631931", price: "Rs. 1,895" },
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", isbn: "9780062315007", price: "Rs. 1,595" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", isbn: "9780060935467", price: "Rs. 1,695" },
  { title: "Pride and Prejudice", author: "Jane Austen", category: "Fiction", isbn: "9780141439518", price: "Rs. 795" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", isbn: "9780743273565", price: "Rs. 995" },
  { title: "Animal Farm", author: "George Orwell", category: "Fiction", isbn: "9780451526342", price: "Rs. 750" },
  { title: "The Silent Patient", author: "Alex Michaelides", category: "Fiction", isbn: "9781250301697", price: "Rs. 1,795" },
  { title: "Dune", author: "Frank Herbert", category: "Fiction", isbn: "9780441172719", price: "Rs. 2,195" },
  { title: "Peer-e-Kamil", author: "Umera Ahmad", category: "Fiction", isbn: "9789695033562", price: "Rs. 1,495" },

  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "History", isbn: "9780099590088", price: "Rs. 2,295" },
  { title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", isbn: "9780393317558", price: "Rs. 2,495" },
  { title: "The Silk Roads", author: "Peter Frankopan", category: "History", isbn: "9781408839997", price: "Rs. 2,395" },
  { title: "A History of the World", author: "Andrew Marr", category: "History", isbn: "9781447236825", price: "Rs. 2,195" },
  { title: "The Rise and Fall of the Third Reich", author: "William L. Shirer", category: "History", isbn: "9781451651683", price: "Rs. 3,495" },
  { title: "The Making of Pakistan", author: "K. K. Aziz", category: "History", isbn: "9789693502275", price: "Rs. 1,395" },
  { title: "The Anarchy", author: "William Dalrymple", category: "History", isbn: "9781408864395", price: "Rs. 2,595" },
  { title: "Destiny Disrupted", author: "Tamim Ansary", category: "History", isbn: "9781586488130", price: "Rs. 2,295" },
  { title: "A People's History of the United States", author: "Howard Zinn", category: "History", isbn: "9780062397348", price: "Rs. 2,695" },
  { title: "Genghis Khan and the Making of the Modern World", author: "Jack Weatherford", category: "History", isbn: "9780609809648", price: "Rs. 2,095" },

  { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science & Technology", isbn: "9780553380163", price: "Rs. 1,695" },
  { title: "Cosmos", author: "Carl Sagan", category: "Science & Technology", isbn: "9780345539434", price: "Rs. 1,995" },
  { title: "The Selfish Gene", author: "Richard Dawkins", category: "Science & Technology", isbn: "9780198788607", price: "Rs. 2,195" },
  { title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", category: "Science & Technology", isbn: "9780393609394", price: "Rs. 1,795" },
  { title: "Clean Code", author: "Robert C. Martin", category: "Science & Technology", isbn: "9780132350884", price: "Rs. 5,495" },
  { title: "The Innovators", author: "Walter Isaacson", category: "Science & Technology", isbn: "9781476708706", price: "Rs. 2,495" },
  { title: "The Gene: An Intimate History", author: "Siddhartha Mukherjee", category: "Science & Technology", isbn: "9781476733524", price: "Rs. 2,395" },
  { title: "Life 3.0: Being Human in the Age of AI", author: "Max Tegmark", category: "Science & Technology", isbn: "9781101970317", price: "Rs. 2,195" },
  { title: "The Design of Everyday Things", author: "Don Norman", category: "Science & Technology", isbn: "9780465050659", price: "Rs. 2,595" },
  { title: "A Short History of Nearly Everything", author: "Bill Bryson", category: "Science & Technology", isbn: "9780767908184", price: "Rs. 1,995" }
];

const form = document.getElementById("orderForm");
const feedback = document.getElementById("feedback");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const category = document.getElementById("category").value;
    const bookName = document.getElementById("bookName").value.trim().toLowerCase();
    const author = document.getElementById("author").value.trim().toLowerCase();
    const isbn = document.getElementById("isbn").value.trim().replace(/-/g, "");
    const quantity = document.getElementById("quantity").value;
    const delivery = document.querySelector('input[name="delivery"]:checked').value;

    if (!name || !email || !email.includes("@")) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Please enter your full name and a valid email address.";
      return;
    }

    if (!bookName && !author && !isbn) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Please enter a Book Name, Author, or ISBN to check availability.";
      return;
    }

    const match = books.find(function (b) {
      const catMatch = category === "All" || b.category === category;
      const titleMatch = bookName && b.title.toLowerCase().includes(bookName);
      const authorMatch = author && b.author.toLowerCase().includes(author);
      const isbnMatch = isbn && b.isbn === isbn;
      return catMatch && (titleMatch || authorMatch || isbnMatch);
    });

    if (match) {
      feedback.style.color = "#15803d";
      feedback.innerHTML =
        `<strong>In Stock!</strong> "${match.title}" by ${match.author} (${match.category}) is available at <strong>${match.price}</strong>.<br>` +
        `Order confirmed for <strong>${name}</strong> (Qty: ${quantity}, ${delivery}). Details sent to ${email}.`;
      form.reset();
    } else {
      feedback.style.color = "#b45309";
      feedback.textContent =
        "Book not currently listed in our 50-title catalogue. Your inquiry has been recorded, and we will email you at " +
        email + " once sourced!";
    }
  });
}

