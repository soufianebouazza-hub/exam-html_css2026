// On sélectionne le bouton et le menu avec leurs id HTML.
const hamburger = document.querySelector('#hamburger');
const navigation = document.querySelector('#navigation');

// Le seuil doit être identique à celui de la media query CSS.
const mobile = window.matchMedia('(max-width: 768px)');

// Cette fonction synchronise l'affichage du menu et l'état du bouton.
function changerMenu(ouvrir) {
  // true ajoute la classe ouvert ; false la retire.
  navigation.classList.toggle('ouvert', ouvrir);
  // Les lecteurs d'écran connaissent ainsi l'état actuel du menu.
  hamburger.setAttribute('aria-expanded', String(ouvrir));
  hamburger.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
}

// Au clic, on inverse l'état : fermé devient ouvert et inversement.
// Un vrai button fonctionne aussi avec Entrée et Espace, sans code supplémentaire.
hamburger.addEventListener('click', () => {
  const estOuvert = hamburger.getAttribute('aria-expanded') === 'true';
  changerMenu(!estOuvert);
});

// Sur mobile, choisir un lien referme la navigation.
navigation.addEventListener('click', (evenement) => {
  if (evenement.target.closest('a') && mobile.matches) {
    changerMenu(false);
    // On évite de laisser le focus sur un lien devenu invisible.
    hamburger.focus();
  }
});

// Échap ferme le menu et replace le focus clavier sur le bouton.
document.addEventListener('keydown', (evenement) => {
  if (evenement.key === 'Escape' && navigation.classList.contains('ouvert')) {
    changerMenu(false);
    hamburger.focus();
  }
});

// Si la fenêtre passe de mobile à ordinateur (ou inversement), on réinitialise.
mobile.addEventListener('change', () => {
  // On déplace le focus si l'élément actif va être masqué par le changement.
  if (mobile.matches && navigation.contains(document.activeElement)) {
    hamburger.focus();
  } else if (!mobile.matches && document.activeElement === hamburger) {
    navigation.querySelector('a').focus();
  }
  changerMenu(false);
});

// On active le bouton et le comportement repliable après avoir installé le JS.
// Sans JavaScript, hidden reste présent et la classe js n'est jamais ajoutée.
hamburger.hidden = false;
document.documentElement.classList.add('js');
