// Message quand la page se charge
console.log("Bienvenue sur ton premier site web 🚀");

// Petite interaction avec le bouton
document.getElementById("btnMessage").addEventListener("click", function() {
  alert("Bravo ! Tu viens de te faire scammer 🎉");
});
// Sélection des liens du menu
const menuLinks = document.querySelectorAll("nav a");

// Ajouter la classe "active" sur le lien correspondant à la section visible
window.addEventListener("scroll", () => {
  let current = "";
  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 60) { // 60 = marge avant le scroll
      current = section.getAttribute("id");
    }
  });

  menuLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    alert("Tu vas à la section " + link.textContent + " !");
  });
});
