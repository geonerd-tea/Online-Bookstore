// Sample data: replace with your real books and prices
const books = [
  {title:"The Quiet Harbour", author:"Sample Author A", cat:"Fiction", price:1200},
  {title:"Letters at Dusk", author:"Sample Author B", cat:"Fiction", price:950},
  {title:"Stars for Beginners", author:"Sample Author C", cat:"Science", price:1500},
  {title:"The Living Soil", author:"Sample Author D", cat:"Science", price:1350},
  {title:"Milo and the Kite", author:"Sample Author E", cat:"Children", price:600},
  {title:"Goodnight, Little Owl", author:"Sample Author F", cat:"Children", price:550}
];
let cart = {}; // book index -> quantity
try { cart = JSON.parse(localStorage.getItem("cart")) || {}; } catch (e) {}
const $ = id => document.getElementById(id);
const money = n => "Rs " + n.toLocaleString("en-PK");

function showBooks(){
  const q = $("search").value.trim().toLowerCase();
  const c = $("category").value;
  const html = books.map((b, i) => {
    const match = (b.title + " " + b.author).toLowerCase().includes(q) && (!c || b.cat === c);
    return match ? `<article class="book">
      <img class="cover" src="images/book${i + 1}.svg" alt="Cover of ${b.title}">
      <h3>${b.title}</h3>
      <p>${b.author}</p>
      <strong>${money(b.price)}</strong>
      <button data-add="${i}">Add to cart</button>
    </article>` : "";
  }).join("");
  $("grid").innerHTML = html || "<p>No books found. Try another search or category.</p>";
}

function showCart(){
  let total = 0, count = 0;
  const rows = Object.entries(cart).map(([i, qty]) => {
    const b = books[i];
    total += b.price * qty;
    count += qty;
    return `<div class="row"><span>${b.title} × ${qty}<br>${money(b.price * qty)}</span>
      <button data-remove="${i}" aria-label="Remove one ${b.title}">Remove one</button></div>`;
  }).join("");
  $("items").innerHTML = rows || "<p>Your cart is empty.</p>";
  $("total").textContent = money(total);
  $("count").textContent = count;
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
}

document.addEventListener("click", e => {
  const { add, remove } = e.target.dataset;
  if (add !== undefined) cart[add] = (cart[add] || 0) + 1;
  if (remove !== undefined && --cart[remove] === 0) delete cart[remove];
  if (add !== undefined || remove !== undefined) showCart();
});
$("openCart").addEventListener("click", () => $("cart").showModal());
$("closeCart").addEventListener("click", () => $("cart").close());
if ($("grid")) {
  $("search").addEventListener("input", showBooks);
  $("category").addEventListener("change", showBooks);
  showBooks();
}
if ($("rows")) {
  $("rows").innerHTML = books.map((b, i) => `<tr><td>${b.title}</td><td>${b.author}</td><td>${b.cat}</td><td>${money(b.price)}</td><td><button data-add="${i}">Add to cart</button></td></tr>`).join("");
}
if ($("contactForm")) {
  $("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    $("formNote").textContent = "Demo only: your message was not sent. Connect this form to a server.";
  });
}
showCart();
