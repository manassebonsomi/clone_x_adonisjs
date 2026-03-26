//Déclaration des variables
const secondaryContainer = document.querySelector(".conteneurSecondaire");
const closeWindows = document.getElementById("close")
const btnNextInsertionCode = document.querySelector(".btnConnectedMDP")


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


btnNextInsertionCode.addEventListener("click", function(e) {
    e.preventDefault();

    principalbackground();
    ouvrirLoad();

    // récupérer le type d'action
    const action = localStorage.getItem("typeAction");

    // On enregistre une info (si tu en as besoin)
    localStorage.setItem("cacherLienA", "oui");

    setTimeout(() => {

        if (action === "creation") {
            window.location.href = "seconnecter1.html";
        } 
        else if (action === "reset") {
            window.location.href = "changementmotdepasse.html";
        } 
        else {
            alert("Erreur : action inconnue");
        }

        fermerLoad();

    }, 5000);
});




// btnNextInsertionCode.addEventListener("click", function(e) {
//     e.preventDefault();

//     principalbackground();
//     ouvrirLoad();

//     // On enregistre une info
//     localStorage.setItem("cacherLienA", "oui");

//     setTimeout(() => {
//         window.location.href = 'seconnecter1.html';
//         fermerLoad();
//     }, 5000);
// });


// btnSuivant.addEventListener("click", function () {

//     // récupérer le type d'action
//     const action = localStorage.getItem("typeAction");

//     // (optionnel) vérifier le code ici
//     // ex: if(codeCorrect) { ... }

//     if (action === "creation") {
//         // 👉 aller vers connexion normale
//         window.location.href = "seconnecter1.html";
//     } 
//     else if (action === "reset") {
//         // 👉 aller vers changement mot de passe
//         window.location.href = "changementmotdepasse.html";
//     } 
//     else {
//         alert("Erreur : action inconnue");
//     }
// });