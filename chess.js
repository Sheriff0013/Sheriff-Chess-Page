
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
  'alapin': 'White/e4/Scicilienne/Alapin.html'
};

// Fonction de redirection
function redirection() {
  if (compareSearchTerm(opening, searchInput) === true) {
    window.location.href = opening;
  } else {
    return false;
    alert("Ouverture non trouvée")
    if (confirm("Voulez-vous la rechercher sur lichess.org ?")) {
      window.location.href = "https://www.lichess.org/openings";
    }
    else {
      return false;
    }
  }
}
// Fonction de comparaison des termes de recherche
function compareSearchTerm(opening, searchInput) {
  if (opening.includes(searchInput)) {
    return true;
  } else {
    return false;
  }
}

// Fonction de recherche des ouvertures suggestive
function suggestions(opening, searchInput) {
  let suggestions = [];
  for (let opening in openings) {
    if (opening.includes(searchInput)) {
      suggestions.push(opening);
    }
  }
  return suggestions;
  document.getElementById('suggestions').innerHTML = suggestions.join(', ');
}


// Fonction de recherche des ouvertures globale
function searchOpenings() {
  const searchTerm = toLowerCase(document.getElementById('searchInput').value);

  //barre de recherche en attente d'entrée
  eventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function () {
      searchOpenings();
    });
  });

  compareSearchTerm(opening, searchInput);
  redirection();
}