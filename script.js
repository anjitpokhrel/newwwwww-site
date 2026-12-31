const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Open and close navbar
menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

// Active link effect
const links = document.querySelectorAll(".navbar a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    links.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    // Close navbar after selecting a link
    navbar.classList.remove("open");
  });
});
