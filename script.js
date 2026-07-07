// Smooth scrolling for page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Welcome message
window.onload = function () {
  console.log("Welcome to Anzani Lusunzi's Professional Portfolio");
};
