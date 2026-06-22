import './style.css'

const app = document.querySelector('#app')


//1.ecrans de jeu
app.innerHTML = `
<div id="ecran-accueil" class="ecran">
    <img src="/public/logo.png" alt="Logo Kawaii" class="logo" />
    <h1>Memory Kawaii</h1>
    <img src="/public/start.png" id="btn-jouer" class="bouton-image" alt="Bouton Jouer" />
</div>
  </div>

  <div id="ecran-jeu" class="ecran hidden">
    <div class="infos">
      <p>Nombre de coups : <span id="texte-coups">0</span></p>
    </div>
    <div id="plateau"></div>
  </div>

  <div id="ecran-fin" class="ecran hidden">
    <img src="/public/win.png" alt="gagné" class="logo" />
    <h1>Gagné !</h1>
    <p>Tu as trouvé toutes les paires en <span id="score-final">0</span> coups !</p>
    <img src="/public/restart.png" id="btn-rejouer" class="bouton-image" alt="Bouton Rejouer" />
  </div>
`;


//2. elements html
const ecranAccueil = document.getElementById('ecran-accueil');
const ecranJeu = document.getElementById('ecran-jeu');
const ecranFin = document.getElementById('ecran-fin');
const plateau = document.getElementById('plateau');
const btnJouer = document.getElementById('btn-jouer');
const btnRejouer = document.getElementById('btn-rejouer');
const texteCoups = document.getElementById('texte-coups');
const scoreFinal = document.getElementById('score-final');

//3. logique du jeu
const listeImages = [
  "bunny", "dog", "fox", "mouse", "owl", "whale",
  "alpaca", "cat", "chick", "hedgehog", "koala",
  "panda", "parrot", "penguin", "raccoon",
  "shark", "sloth", "tiger"
];

let imagesSelectionnees = [];
let tableauCartes = [];
let cartesRetournees = [];
let pairesTrouvees = 0;
let coup = 0;
let verrouillePlateau = false;



//4. fonctions du jeu
function initialiserJeu() {
  plateau.innerHTML = "";
  cartesRetournees = [];
  pairesTrouvees = 0;
  coup = 0;
  texteCoups.texteContent = coup;

  //selection de 8 animaux au hasard
let grandMelange = [...listeImages];
  
  grandMelange.sort(() => Math.random() - 0.5);

  imagesSelectionnees = grandMelange.slice(0, 8);

 //creation des paires de cartes
  tableauCartes = [...imagesSelectionnees, ...imagesSelectionnees];


  tableauCartes.sort(() => Math.random() - 0.5);
  // console.log("cartes pretes et mélangées :", tableauCartes);

 //generer les cartes dans le plateau
 for (let i = 0; i < tableauCartes.length; i++)  {
    const boutonCarte = document.createElement('button');
    boutonCarte.classList.add('carte');
    
   //affiche le verso de la carte par defaut
    const imageVerso = document.createElement('img');
    imageVerso.src = '/public/animals/back.jpeg';

    boutonCarte.appendChild(imageVerso);
    boutonCarte.dataset.animal = tableauCartes[i]; //memorise l'animal associe a la carte

    boutonCarte.addEventListener ('click' , gererClicCarte);

    plateau.appendChild(boutonCarte);
  }
}


//5. gestion des clics sur les cartes
function gererClicCarte(event) {
  const carteCliquee = event.currentTarget;
  const imageDeLaCarte = carteCliquee.querySelector('img');

  console.log("Clic sur l'animal :", carteCliquee.dataset.animal);

  //sécurité :verifie si le plateau est verrouillé
  if (verrouillePlateau) return;
  if (cartesRetournees.includes(carteCliquee)) return;
  if (!imageDeLaCarte.src.includes('back.jpeg'))  return;

  imageDeLaCarte.src = `/public/animals/${carteCliquee.dataset.animal}.jpeg`;
  cartesRetournees.push(carteCliquee);

  // Si 2 cartes retournées , on incrémente le score et on vérifie
  if (cartesRetournees.length === 2) {
    coup++;
    texteCoups.textContent = coup;
    verifierPaire();
  }
}


//6. verifier si les cartes forment une paire
function verifierPaire() {
  const carte1 = cartesRetournees[0];
  const carte2 = cartesRetournees[1];

 //si les cartes ont le même animal
  if (carte1.dataset.animal === carte2.dataset.animal) {
    pairesTrouvees++;
    console.log("Paire trouvée ! Total :", pairesTrouvees);
    cartesRetournees = [];

    if (pairesTrouvees ===
      imagesSelectionnees.length ) {

        scoreFinal.textContent = coup;

      setTimeout(() => {
        ecranJeu.classList.add('hidden');
        ecranFin.classList.remove('hidden');
      }, 500);
    }
  } 
  
  //si les cartes ne forment pas une paire
  else {
    verrouillePlateau = true;//bloque les clics

    //1 secondes pour voir les cartes avant de les retourner
    setTimeout(() => {
      carte1.querySelector('img').src = '/public/animals/back.jpeg';
      carte2.querySelector('img').src = '/public/animals/back.jpeg';
      cartesRetournees = [];
      verrouillePlateau = false;
    }, 1000);
  }
}

//7. btn pour naviguer entre les écrans
btnJouer.addEventListener('click',() => {
  ecranAccueil.classList.add('hidden');
  ecranJeu.classList.remove('hidden');
  initialiserJeu();
})

//afficher l'écran de fin test
// btnJouer.addEventListener('click',() => {
//   ecranAccueil.classList.add('hidden');
//   ecranFin.classList.remove('hidden'); 
// })

btnRejouer.addEventListener('click',() => {
  ecranFin.classList.add('hidden');
  ecranJeu.classList.remove('hidden');
  initialiserJeu();
});