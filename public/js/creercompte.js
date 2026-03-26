//Déclaration des variables
const secondaryContainer = document.querySelector(".conteneurSecondaire");
const btnNextCreateCompte = document.querySelector(".btn")
const closeWindows = document.getElementById("close")

// liens changés
const input = document.getElementById("contactInput")
const toggle = document.getElementById ("toogleContact")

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


// a. choix du champs inserer adresse mail ou num tél

toggle.addEventListener("click",function(e){
    e.preventDefault();
    if(input.type === "tel"){
        input.type = "email";
        input.placeholder = "Email"
        toggle.textContent = "Utiliser un numéro de téléphone"
    }else{
        input.type = "tel";
        input.placeholder = "Téléphone"
        toggle.textContent = "Utiliser un email"
    }
})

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

btnNextCreateCompte.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground ()
    ouvrirLoad()
    setTimeout(() =>{
        localStorage.setItem("typeAction", "creation");

        window.location.href ='inserercode.html';
        fermerLoad()
    },5000)
});