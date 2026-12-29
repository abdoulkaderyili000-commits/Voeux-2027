// ==================================
// 1. RECUPERATION DES ELEMENTS HTML
// ==================================
const musiqueFond = document.getElementById("musiqueFond");
const accueil = document.getElementById("accueil");
const personnalisation = document.getElementById("personnalisation");
const message = document.getElementById("message");

const boutonCommencer = document.getElementById("commencer");
const boutonVoirMessage = document.getElementById("voirMessage");

const choixTeint = document.getElementById("choixTeint");
const zonePrenom = document.getElementById("zonePrenom");

const champPrenom = document.getElementById("prenom");

const titreMessage = document.getElementById("titreMessage");
const contenuMessage = document.getElementById("contenuMessage");


// ==================================
// 2. VARIABLES
// ==================================

let genre = "";
let teint = "";


// ==================================
// 3. AFFICHER LA PERSONNALISATION
// ==================================

boutonCommencer.addEventListener("click", function() {

    // Masquer la page d'accueil
    accueil.style.display = "none";

    // Afficher la personnalisation
    personnalisation.style.display = "flex";

    // Lancer la musique
    musiqueFond.play().catch(function(erreur) {
        console.log("Lecture audio impossible :", erreur);
    });

});


// ==================================
// 4. CHOISIR LE GENRE
// ==================================

function choisirGenre(sexe) {

    genre = sexe;

    if (genre === "homme") {

        choixTeint.style.display = "none";

        zonePrenom.style.display = "block";

    }

    else if (genre === "femme") {

        choixTeint.style.display = "block";

        zonePrenom.style.display = "none";

    }

}


// ==================================
// 5. CHOISIR LE TEINT
// ==================================

function choisirTeint(couleur) {

    teint = couleur;

    zonePrenom.style.display = "block";

}


// ==================================
// 6. EFFET MACHINE A ECRIRE
// ==================================

function ecrireMessage(texte) {

    contenuMessage.textContent = "";

    let i = 0;

    const vitesse = 35;

    const intervalle = setInterval(function() {

        contenuMessage.textContent += texte.charAt(i);

        i++;

        if (i >= texte.length) {

            clearInterval(intervalle);

        }

    }, vitesse);

}


// ==================================
// 7. AFFICHER LE MESSAGE PERSONNALISE
// ==================================

boutonVoirMessage.addEventListener("click", function() {

    const prenom = champPrenom.value.trim();

    // Vérifier le prénom

    if (prenom === "") {

        alert("Entre d'abord ton prénom 😊");

        return;

    }


    let texte = "";


    // MESSAGE POUR UN HOMME

    if (genre === "homme") {

        texte = `Mon frère,

Je te souhaite une très bonne fin d'année et 
une excellente année 2027. Que cette nouvelle année 
t'apporte beaucoup de bonheur, de santé et 
de réussite dans tout ce que tu entreprendras. 
Profite bien et prends soin de toi ! ❤️


Si tu as un ami qui s'appelle "Djalil" eloigne toi de lui
Je sais pourquoi je dis ça 😊`;

    }


    // MESSAGE POUR UNE FEMME AU TEINT CLAIR

    else if (genre === "femme" && teint === "claire") {

        texte = `Bonne fin d'année à toi femme claire! ❤️ 
        On dit souvent que femme claire = problème clair, 
        mais moi je refuse de croire aux rumeurs… même si 
        vous êtes parfois de véritables dossiers sans solution ! 🤣
        Que 2027 vous apporte le bonheur, la santé et 
        surtout un peu moins de problèmes pour nos pauvres cœurs. 
        Profitez bien, mes belles complications ! 😂🥂❤️`;

    }


    // MESSAGE POUR UNE FEMME AU TEINT FONCE

    else if (genre === "femme" && teint === "foncee") {

        texte = `Bonne fin d'année à toi, 
        La belle femme au teint foncé ! ❤️🥰 
        On dit souvent que les femmes sont des problèmes, 
        mais vous, les femmes au teint foncé, 
        vous êtes plutôt des trésors qu'on ne se lasse jamais de découvrir. 
        😂❤️ Vous avez une beauté, un charme et 
        une douceur qui méritent tout l'amour du monde. 
        Je vous porte une affection particulière parce que, 
        franchement, vous êtes les meilleures ! 😍 
        Que 2027 t'apporte tout le bonheur que ton magnifique 
        cœur mérite. Ne change surtout pas, 
        reste cette belle personne que tu es. ❤️🥂`;

    }


    // ==================================
    // 8. AFFICHAGE FINAL
    // ==================================

    titreMessage.textContent = `Cher(e) ${prenom} ❤️`;

    personnalisation.style.display = "none";

    message.style.display = "flex";

    ecrireMessage(texte);

});
// ==================================
// 9. ANIMATION DES FEUX D'ARTIFICE
// ==================================

const zoneFeux = document.getElementById("feuxArtifice");

function creerFeuArtifice() {

    const couleurs = [
        "#ffd700",
        "#ff4444",
        "#00ccff",
        "#ffffff",
        "#ff69b4"
    ];

    const centreX = Math.random() * window.innerWidth;
    const centreY = Math.random() * window.innerHeight;

    for (let i = 0; i < 25; i++) {

        const etincelle = document.createElement("div");

        etincelle.classList.add("etincelle");

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 100 + 30;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        etincelle.style.left = centreX + "px";
        etincelle.style.top = centreY + "px";

        etincelle.style.backgroundColor =
            couleurs[Math.floor(Math.random() * couleurs.length)];

        etincelle.style.setProperty("--x", x + "px");
        etincelle.style.setProperty("--y", y + "px");

        zoneFeux.appendChild(etincelle);

        setTimeout(() => {
            etincelle.remove();
        }, 1500);

    }

}


// Lancer les feux d'artifice toutes les 1,5 secondes

setInterval(creerFeuArtifice, 1500);
// ==================================
// PARTAGE SUR WHATSAPP
// ==================================

const boutonPartager = document.getElementById("partagerWhatsApp");

boutonPartager.addEventListener("click", function() {

    const prenom = champPrenom.value.trim();

    const texte = `${prenom}, je te souhaite une merveilleuse année 2027 ! ❤️

Découvre ton message personnalisé ici :
${window.location.href}`;

    const lienWhatsApp =
        "https://wa.me/?text=" + encodeURIComponent(texte);

    window.open(lienWhatsApp, "_blank");

});