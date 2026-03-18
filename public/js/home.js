// Vérifier si l'utilisateur est connecté
const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));

if (!sessionUser) {
  // Aucun utilisateur connecté → retour login
  window.location.href = "index.html";
}

// Afficher les infos stockées localement
displayUser(sessionUser);

// recharger les infos depuis l'API (données à jour)
refreshUserFromAPI(sessionUser.id);


// ------------------------ FONCTIONS -----------------------

// Afficher les informations utilisateur
function displayUser(user) {
    document.getElementById("profilePicture").src =
        user.profilePicture || "test.png";
    document.getElementById("profilePicture_2").src =
        user.profilePicture || "test.png";

  document.getElementById("name").innerText = user.name;
  document.getElementById("username").innerText = "@" + user.username;
  // document.getElementById("email").innerText = user.email;
  // document.getElementById("bio").innerText = user.bio || "Aucune bio";
}


// Recharger l'utilisateur depuis l'API
async function refreshUserFromAPI(userId) {
  try {
    const response = await fetch(`http://localhost:3000/users/${userId}`);
    //http://localhost:3000/users?id=${userId}

    if (!response.ok) return;

    const freshUser = await response.json();

    // Mettre à jour la session
    localStorage.setItem("sessionUser", JSON.stringify(freshUser));

    // Mettre à jour l'affichage
    displayUser(freshUser);

  } catch (error) {
    console.warn("Impossible de rafraîchir l'utilisateur depuis l'API");
  }
}

/* --------------------------------------------------------*/

// TWEETS
// Charger et afficher les tweets au chargement de la page

loadTimeline();

async function loadTimeline() {
  try {
    const response = await fetch("http://localhost:3000/tweets");

    const tweets = await response.json();
    displayTweets(tweets);

  } catch (error) {
    console.error("Erreur chargement tweets :", error);
  }
}

async function displayTweets(tweets) {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = "";

  for (const tweet of tweets) {
    const user = await getUserById(tweet.userId);

    const response = await fetch(`http://localhost:3000/users/${user.id}`);
    const dataUser = await response.json();

    const div = document.createElement("div");
    div.className = "tweet";

    div.innerHTML = `
      <div class="conteneurMainHome2 flex-row">
                        <div class="conteneurMainHomeIMG">
                            <img src="${dataUser.profilePicture || 'test.png'}" alt="Profile Picture" width="50" height="50">
                        </div>
                        <div>
                            <div class="flex-row conteneurTitle">
                                <div class="ConteneurCNN flex-row">
                                    <a href="">${dataUser.name}</a>
                                    <img src="images/icons8-compte-vérifié-50 (1).png" height="30px" alt="">
                                    <span>@${dataUser.username}</span>
                                </div>
                                <span>.</span>
                                <span>${new Date(tweet.createdAt).toLocaleString()}</span>
                            </div>
                            <div class="conteneurPublication flex-column">
                                <p>
                                    ${tweet.content}
                                </p>
                            </div>
                            <a class="ConteneurIconePublication flex-row" href="">
                                <div class="flex-row">
                                    <img src="images/icons8-commentaire-50.png" height="20px"  alt="">
                                    <span>${tweet.replies}</span>
                                </div>
                                <div class="flex-row">
                                    <img src="images/icons8-retweet-24.png" height="20px" alt="">
                                    <span>${tweet.retweets}</span>
                                </div>
                                <div class="flex-row">
                                    <img src="images/icons8-aimer-50.png" height="20px" alt="">
                                    <span>${tweet.likes}</span>
                                </div>
                                <div class="flex-row">
                                    <img src="images/icons8-upload-64.png" height="20px" alt="">
                                </div>
                            </a>
                        </div>
                    </div>
                    <hr>
    `;

    timeline.appendChild(div);
  }
}

async function getUserById(id) {
  const response = await fetch(`http://localhost:3000/users/${id}`);
  return await response.json();
}

// Poster un nouveau tweet
// Écouter le clic sur le bouton "Tweeter"
document.getElementById("tweetBtn").addEventListener("click", async () => {
  const content = document.getElementById("tweetContent").value.trim();

  if (!content)
    return alert("Tweet vide");
// Créer l'objet du tweet
  const newTweet = {
    id: Date.now(),
    userId: sessionUser.id,
    content: content,
    media: [{
        "type": "image",
        "url": "https://bmm.com/bmm.jpg"
      }],
    likes: 0,
    retweets: 0,
    replies: [1],
    createdAt: new Date().toISOString()
  };

  // Envoyer le tweet à l'API JSON Server
  try {
    const response = await fetch("http://localhost:3000/tweets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTweet)
    });

    if (response.status === 201) {
      //document.getElementById("tweetContent").value = "";
      alert("Tweet posté avec succès ✅");
      // recharger le fil d'actualité
      loadTimeline(); 
    }

  } catch (error) {
    console.error("Erreur création tweet :", error);
  }
});