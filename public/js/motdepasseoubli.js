const secondaryContainer = document.querySelector(".conteneurSecondaire");
const closeWindows = document.getElementById("close")
const btnNextMotDePassOubli = document.querySelector(".btnConnectedMDP")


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

// bouton suivant pour accéder à la page d'insertion code

btnNextMotDePassOubli.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground ()
    ouvrirLoad()
    setTimeout(() =>{
        localStorage.setItem("typeAction", "reset");
        window.location.href ='inserercode.html';
        fermerLoad()
    },5000)
});