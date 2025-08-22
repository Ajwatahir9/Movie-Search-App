const favortiesContainer = document.getElementById("favorties-container");

// Load favorites from localStorage
function loadFavorties() {
  let favorties = JSON.parse(localStorage.getItem("favorties")) || [];

  favortiesContainer.innerHTML = "";

  if (favorties.length === 0) {
    favortiesContainer.innerHTML = "<p>No favorties added yet!</p>";
    return;
  }

  favorties.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.innerHTML = `
      <img src="${movie.poster !== "N/A" ? movie.poster : 'placeholder.jpg'}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>Year: ${movie.year}</p>
      <button onclick="removeFromFavorties('${movie.id}')">Remove </button>
    `;

    favortiesContainer.appendChild(card);
  });
}

// Remove movie from favorites
function removeFromFavorties(id) {
  let favorties = JSON.parse(localStorage.getItem("favorties")) || [];
  favorties = favorties.filter(movie => movie.id !== id);
  localStorage.setItem("favorties", JSON.stringify(favorties));
  loadFavorties(); // reload favorites list
}

// Load favorties on page load
window.onload = loadFavorties;
