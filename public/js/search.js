const secondaryContainer = document.querySelector(".conteneurSecondaire");
const closeWindows = document.getElementById("close")
const btnNextSearch = document.querySelector(".btnConnectedMDP")
const mdpOubli = document.querySelector(".lien-connexion")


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
// liens pour aller vers la page d'insertion mdp si l'on se connecte

btnNextSearch.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground();
    ouvrirLoad();

    setTimeout(() => {
        secondaryContainer.classList.remove("blur");
        window.location.href = 'motdepasseoubli.html';
        fermerLoad();
    }, 5000);
});
// liens qui mène vers le choix de où envoyer le code au cas où le mdp est oublié
