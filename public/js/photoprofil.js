//Déclaration des variables
const secondaryContainer = document.querySelector(".conteneurSecondaire");
const btnNextProfil = document.querySelector(".btnConnectedMDP")
const closeWindows = document.getElementById("close")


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
    secondaryContainer.classList.add("blur");
    secondaryContainer.style.position = "fixed"
}


// liens pour fermer la fénêtre et revenir à la page principale

closeWindows.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground ()
    ouvrirLoad()
    setTimeout(() =>{
        window.location.href ='index.html';
        fermerLoad()
    },5000)
});
// bouton suivant de profil pour accéder au home
btnNextProfil.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground ()
    ouvrirLoad()
    setTimeout(() =>{
        window.location.href ='home.html';
        fermerLoad()
    },5000)
});