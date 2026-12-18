// Get the form and the message area from form.html
const form = document.getElementById("orderForm");
const feedback = document.getElementById("feedback");

// Shows a message; type is "error" or "success"
function showMessage(text, type) {
  feedback.textContent = text;
  feedback.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading (there is no server)

  // Read the values (trim removes extra spaces)
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const book = document.getElementById("book").value;
  const quantity = Number(document.getElementById("quantity").value);

  // Simple email pattern: something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Check each field; "return" stops at the first problem
  if (name === "") {
    showMessage("Please enter your name.", "error");
    return;
  }
  if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }
  if (book === "") {
    showMessage("Please choose a book.", "error");
    return;
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    showMessage("Quantity must be a whole number, 1 or more.", "error");
    return;
  }

  // All checks passed
  showMessage("Thank you, " + name + "! Your request for " + quantity +
              " x " + book + " has been received (demo only).", "success");
  form.reset();
});
