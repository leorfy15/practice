console.log("JS is connected! 🚀");
const button = document.getElementById("theme-toggle");

button.addEventListener("click", () => {
  document.body.dataset.theme =
    document.body.dataset.theme === "dark" ? "light" : "dark";
});