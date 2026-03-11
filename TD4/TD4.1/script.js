let div = document.getElementById("maDiv");




div.addEventListener("click", function() {
    div.className = "nouvelleClasse";
});




div.addEventListener("mouseover", function() {
    div.classList.add("rouge");
});


div.addEventListener("mouseout", function() {
    div.classList.remove("rouge");
});