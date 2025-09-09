// Example JS: show an alert when page loads
window.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome to APJS Elegance Salon!");
});

// Example: highlight nav when clicked
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    alert(`You clicked on ${link.textContent}`);
  });
});
