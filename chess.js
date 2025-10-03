// Fonction de recherche des ouvertures
function searchOpenings() {
  const searchTerm = toLowerCase(document.getElementById('searchInput').value);



  // Liste des ouvertures disponibles
  const openings = {
    'italienne': 'White/e4/Italian/Italian.html',
    'scotch': 'White/e4/Scotch/Scotch.html',
    'française': 'Black/e4/French/French.html',
    'scandinave': 'Black/e4/Scandinave/Scandinave.html',
    'nimzo': 'Black/d4/Nimzo/Nimzo-Indian.html',
    'indienne': 'Black/d4/Indienne/Indian.html',
    'ouest-indienne': 'Black/d4/Indienne/Indian.html',
    'nimzo-indienne': 'Black/d4/Nimzo/Nimzo-Indian.html',
    'indienne nimzo': 'Black/d4/Nimzo/Nimzo-Indian.html',
    'scicilienne': 'White/e4/Scicilienne/Ouverte.html',
    'scicilienne alapin': 'White/e4/Scicilienne/Alapin.html',
    'scicilienne ouverte': 'White/e4/Scicilienne/Ouverte.html',
    'alapin': 'White/e4/Scicilienne/Alapin.html';
  };

  //barre de recherche en attente d'entrée
  eventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function () {
      searchOpenings();
    });
  });
}