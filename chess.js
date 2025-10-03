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

  // Recherche dans les ouvertures avec auto-completion en temps réél
  let matches = [];
  document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');
    for (const [key, path] of Object.entries(openings)) {
      if (key.includes(searchTerm)) {
        window.location.href = path;
        return;
      }
      // Si aucune correspondance trouvée
      else {
        alert('Ouverture non trouvée, redirection vers Lichess/Openings');
        window.location.href = 'https://lichess.org/openings';
        return;
      }
    }
  });
  if (matches.length > 0) {
    const suggestions = matches.join(', ');
    showSuggestions(matches);
  }

  /*
  // Recherche dans les ouvertures sans auto-completion
  for (const [key, path] of Object.entries(openings)) {
    if (key.includes(searchTerm)) {
      window.location.href = path;
      return;
    }
  }
  */

}// Créer une liste déroulante avec les suggestions
function showSuggestions(matches) {
  const suggestionsDiv = document.getElementById('suggestions');
  suggestionsDiv.innerHTML = '';

  matches.forEach(match => {
    const suggestion = document.createElement('div');
    suggestion.className = 'suggestion-item';
    suggestion.textContent = match;
    suggestion.onclick = () => selectSuggestion(match);
    suggestionsDiv.appendChild(suggestion);
  });

  suggestionsDiv.style.display = 'block';
}

