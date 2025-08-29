const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let fromTop = window.scrollY;

  navLinks.forEach(link => {
    let section = document.querySelector(link.hash);

    if (
      section.offsetTop <= fromTop + 60 &&
      section.offsetTop + section.offsetHeight > fromTop + 60
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});