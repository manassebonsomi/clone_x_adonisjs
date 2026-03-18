/* ------------- Login one ------------------ */

const logForm = document.getElementById("loginForm_e1");

if (logForm) {
  logForm.addEventListener("submit", async (e) => {
    e.preventDefault(); 

    const input = document.getElementById("loginInfo").value.trim();

    if (!input) {
      alert("Veuillez entrer votre email ou numéro de téléphone.");
      return;
    }

    try {
      // Récupérer tous les users
      const response = await fetch("http://localhost:3000/users");
      const users = await response.json();

      // Vérification email OU téléphone
      const user = users.find(u =>
        u.email === input || u.phone === input
      );

      if (!user) {
        alert("Aucun compte trouvé avec ces informations.");
        return;
      }

      // Sauvegarde pour l'étape 2
      localStorage.setItem("loginUser", JSON.stringify(user));

      // Redirection vers l'étape 2
      window.location.href = "two_connect.html";

    } catch (error) {
      console.error("Erreur :", error);
      alert("Erreur réseau.");
    }
  });
}

/* ---------------- Login two ---------------------- */
const logForm_e2 = document.getElementById("loginForm_e2");

if (logForm_e2) {
  logForm_e2.addEventListener("submit", (e) => {
    e.preventDefault();

    const password = document.getElementById("loginPassword").value.trim();
    const user = JSON.parse(localStorage.getItem("loginUser"));

    if (!user) {
      alert("Session expirée. Recommencez la connexion.");
      window.location.href = "one_connect.html";
      return;
    }

    // Vérifier mot de passe
    if (!password) {
      alert("Veuillez entrer le mot de passe");
      return;
    }

    if (password === user.password) {
      alert("Connexion réussie");

      //  Création session utilisateur
      localStorage.setItem("sessionUser", JSON.stringify(user));
      // Nettoyer les données temporaires
      localStorage.removeItem("loginUser");

      // rédirection vers la page d'accueil
      window.location.href = "home.html";
    } else {
      alert("Mot de passe incorrect");
    }
  });
}
