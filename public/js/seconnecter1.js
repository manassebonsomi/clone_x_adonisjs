//Déclaration des variables
const secondaryContainer = document.querySelector(".conteneurSecondaire");
const btnEntrerMdp = document.querySelector(".btnConnectedMDP")
const closeWindows = document.getElementById("close")

// déclaration des lien et de input 
const passwordInput = document.getElementById("password");
const lienOublie = document.getElementById("lienmdpoublie");


// Exemple de mot de passe pour enregistrement et connexion

btnEntrerMdp.addEventListener("click", function(e) {
    e.preventDefault();

    const valeur = passwordInput.value.trim();

    const motDePasseStocke = localStorage.getItem("motDePasse");
    const typeAuth = localStorage.getItem("typeAuth");

    // 👉 CRÉATION DE COMPTE
    if (typeAuth === "creation") {

        if (valeur === "") {
            alert("Veuillez créer un mot de passe");
        } else {
            localStorage.setItem("motDePasse", valeur);
            alert("Compte créé avec succès !");
            window.location.href = "photoprofil.html";
        }

    } 
    // 👉 CONNEXION
    else if (typeAuth === "login") {

        if (!motDePasseStocke) {
            alert("Aucun compte trouvé");
            return;
        }

        if (valeur === "" || valeur !== motDePasseStocke) {
            alert("Mot de passe incorrect ou champ vide");
            lienOublie.classList.remove("chargement");
        } else {
            alert("Connexion réussie !");
            window.location.href = "home.html";
        }

    } 
    else {
        alert("Erreur : type d'authentification inconnu");
    }
});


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
// Au cas où c'est l'enregistrement de la première fois l'user ne verra 
// pas la case mot de passe oublié. Il n'aura que à inserer son mdp


window.addEventListener("DOMContentLoaded", () => {
    const cacher = localStorage.getItem("cacherLienA");

    if (cacher === "oui") {
        lienOublie.style.display = "none";
    }else {
        lienOublie.style.display = "flex";
    }

    // Optionnel : nettoyer après usage
    localStorage.removeItem("cacherLienA");
});
// liens qui mène vers le choix de où envoyer le code au cas où le mdp est oublié

lienOublie.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground ()
    ouvrirLoad()
    setTimeout(() =>{
        window.location.href ='searchX.html';
        fermerLoad()
    },5000)
});