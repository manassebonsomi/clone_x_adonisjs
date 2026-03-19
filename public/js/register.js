/* ------ SWITCH EMAIL OR PHONE ----------------*/
const phoneField = document.getElementById("regPhone");
const emailField = document.getElementById("regEmail");
const usePhone = document.getElementById("usePhone");
const useEmail = document.getElementById("useEmail");
let val = false;

document.getElementById("useEmail")?.addEventListener("click", () => {
  val = true;
  phoneField.style.display = "none";
  emailField.style.display = "block";
  usePhone.style.display = "block";
  useEmail.style.display = "none";
});

document.getElementById("usePhone")?.addEventListener("click", () => {
  emailField.style.display = "none";
  phoneField.style.display = "block";
  usePhone.style.display = "none";
  useEmail.style.display = "block";
});



/* ---- Registration ---- */
const regForm = document.getElementById("registerForm");
if(regForm){
    regForm.addEventListener("submit", e=>{
        e.preventDefault();

        let nom = regName.value;
        nom = nom.replace(/\s+/g, "");
        nameUser  = nom.toLowerCase();
        usernameUser = nameUser.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        const user = {
            name: regName.value,
            phone: regPhone.value,
            username : usernameUser,
            email: regEmail.value,
            mois: regMois.value,
            jour: regJour.value,
            annee: regAnnee.value,
        };

    if (!user.name) {
    alert("Veuillez remplir le champ nom");
    return;
  } // Twitter-like : email OU phone
    if (val==true) {
      if (!regEmail.value.trim()) {
        alert("Veuillez entrer une adresse email");
        return;
      }
      user.email = regEmail.value.trim();
      user.phone = "";
    } else {
      if (!regPhone.value.trim()) {
        alert("Veuillez entrer un numéro de téléphone");
        return;
      }
      user.phone = regPhone.value.trim();
      user.email = "";
    }

    // Sauvegarde temporaire
    localStorage.setItem("registerData", JSON.stringify(user));

    });
}

/* ---- Registration STEP 2 ---- */

const regForm_e2 = document.getElementById("registerForm_e2");

if (regForm_e2) {
  regForm_e2.addEventListener("submit", async e => {
    e.preventDefault();

    const pass = regPass.value;

    if (!pass) {
      alert("Veuillez entrer un mot de passe");
      return;
    }

    const dataUser = JSON.parse(localStorage.getItem("registerData"));

    if (!dataUser) {
      alert("Erreur : données de l'étape 1 manquantes");
      return;
    }


  });
}
