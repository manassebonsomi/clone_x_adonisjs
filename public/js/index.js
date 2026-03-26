
// Page index

// Déclaration des variables
const mainContainer = document.querySelector(".conteneurPrincipal");
const btnLien = document.getElementById("creer")
const btnConnecter = document.querySelector(".lien-connexion");


// Fonctions génériques

function ouvrirLoad(){
    loader.classList.remove('chargement');
    loader.classList.add('active');
}
function fermerLoad(){
    loader.classList.add('chargement');
    loader.classList.remove('active');
}


function principalbackground (){
    mainContainer.classList.add("blur");
    mainContainer.style.position = "fixed"
}


//  1. Accès à la page de création compte


btnLien.addEventListener("click", function(e) {
    e.preventDefault();

    ouvrirLoad()
    principalbackground ()
    setTimeout(() =>{
        localStorage.setItem("typeAuth", "creation");
        window.location.href ='creercompte.html';
        fermerLoad()
    },5000)
});


// 2. Accès à la page se connecter2

btnConnecter.addEventListener("click", function(e) {
    e.preventDefault();

    ouvrirLoad()
    principalbackground ()
    setTimeout(() =>{
        localStorage.setItem("typeAuth", "login");
        window.location.href ='seconnecter2.html';
        fermerLoad()
    },5000)
});














