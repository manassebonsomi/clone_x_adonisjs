//Déclaration des variables
const secondaryContainer = document.querySelector(".conteneurSecondaire");
const closeWindows = document.getElementById("close")
const btnChangeMdp = document.querySelector(".btnConnectedMDP")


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

btnChangeMdp.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground ()
    ouvrirLoad()
    setTimeout(() =>{
        window.location.href ='index.html';
        fermerLoad()
    },5000)
});