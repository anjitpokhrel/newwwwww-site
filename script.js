const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

const links = document.querySelectorAll(".navbar a");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    links.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    navbar.classList.remove("open");
  });
});
