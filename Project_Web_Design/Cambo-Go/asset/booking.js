const modal = document.createElement("div");
modal.className = "modal-overlay";
modal.hidden = true;

const box = document.createElement("div");
box.className = "modal-box";
box.setAttribute("role", "dialog");
box.setAttribute("aria-modal", "true");

const closeBtn = document.createElement("button");
closeBtn.type = "button";
closeBtn.className = "modal-close";
closeBtn.setAttribute("aria-label", "Close");
closeBtn.textContent = "×";

const title = document.createElement("h2");
const summary = document.createElement("p");
summary.className = "modal-summary";

const form = document.createElement("form");

// Helper: builds one <label> + <input>/<textarea>
function makeField(labelText, id, type, required) {
  const label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = labelText;

  const input = document.createElement(type === "textarea" ? "textarea" : "input");
  input.id = id;
  input.name = id;
  if (type === "textarea") input.rows = 3;
  else input.type = type;
  input.required = required;

  label.appendChild(input);
  return label;
}

form.appendChild(makeField("Full name", "book-name", "text", true));
form.appendChild(makeField("Email", "book-email", "email", true));
form.appendChild(makeField("Phone number", "book-phone", "tel", true));
form.appendChild(makeField("Travel date", "book-date", "date", true));
form.appendChild(makeField("Number of travelers", "book-people", "number", true));
form.appendChild(makeField("Special requests (optional)", "book-notes", "textarea", false));

const peopleInput = form.querySelector("#book-people");
peopleInput.min = 1;
peopleInput.value = 1;

// Can't book a date in the past
form.querySelector("#book-date").min = new Date().toISOString().split("T")[0];

const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.className = "btn";
submitBtn.textContent = "Confirm booking";
form.appendChild(submitBtn);

const thanks = document.createElement("p");
thanks.className = "modal-thanks";
thanks.hidden = true;

box.append(closeBtn, title, summary, form, thanks);
modal.appendChild(box);
document.body.appendChild(modal);

// ---- open / close ----
function openModal(tour, price) {
  title.textContent = "Book: " + tour;
  summary.textContent = "Price: " + price + " per person. Fill in your details below.";
  form.hidden = false;
  thanks.hidden = true;
  form.reset();
  peopleInput.value = 1;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  form.querySelector("#book-name").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".book-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    openModal(btn.dataset.tour, btn.dataset.price);
  });
});

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", function (e) {
  if (e.target === modal) closeModal(); // click on the dark background
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = form.querySelector("#book-name").value;
  form.hidden = true;
  thanks.textContent = "Thank you, " + name + "! We received your request and will email you within one working day.";
  thanks.hidden = false;
});