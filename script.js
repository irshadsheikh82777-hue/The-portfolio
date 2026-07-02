const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  alert("Thank you for visiting my portfolio! 😊");
});

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Message sent successfully! 🚀");
});

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

hiddenElements.forEach((el) => observer.observe(el));