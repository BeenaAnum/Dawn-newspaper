// // Show Current Date in Top Bar
// const dateElement = document.getElementById("date");
// const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
// dateElement.textContent = new Date().toLocaleDateString("en-US", options);

// // Mobile Menu Toggle
// const toggle = document.querySelector(".menu-toggle");
// const nav = document.querySelector(".navbar ul");

// toggle.addEventListener("click", () => {
//   nav.classList.toggle("active");
// });
document.getElementById("date").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});

document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".navbar ul").classList.toggle("active");
});

document.querySelectorAll(".showMsg").forEach(link => {
  link.onclick = e => {
    e.preventDefault();
    let extra = link.previousElementSibling;
    let show = extra.style.display === "inline";
    extra.style.display = show ? "none" : "inline";
    link.textContent = show ? "Read More" : "Read Less";
  };
});
function vanish(){
  document.getElementById('disapper').classList.add('hidden')
}