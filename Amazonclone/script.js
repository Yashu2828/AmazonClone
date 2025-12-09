/*// Scroll to top when "Back to Top" is clicked
document.querySelector("BackToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});*/

// Scroll to top on "Back to Top" click
document.getElementById('BackToTop').addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

// Alert on clicking "Cart"
document.getElementById(".nav-cart").addEventListener("click", () => {
    alert("Your cart is empty!");
});

// Search functionality (basic example)
document.getElementById(".search-icon").addEventListener("click", () => {
    const input = document.querySelector(".search-input").value;
    if (input.trim() !== "") {
        alert(`Searching for "${input}"...`);
        // Later: redirect or show results dynamically
    } else {
        alert("Please enter something to search.");
    }
});

// Optional: Add hover effect on box images
const boxes = document.getElementById(".box-img");
boxes.forEach(box => {
    box.addEventListener("mouseenter", () => {
        box.style.opacity = "0.8";
    });
    box.addEventListener("mouseleave", () => {
        box.style.opacity = "1";
    });
});
