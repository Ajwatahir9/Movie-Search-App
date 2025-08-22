const keyAccess = "c15dfcc5";

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const movieContainer = document.getElementById("movie-container");

async function searchMovies() {
  let value = searchInput.value;

  const url = `https://www.omdbapi.com/?apikey=${keyAccess}&s=${value}`;
  console.log(url);
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

  movieContainer.innerHTML = "";
  if (data.Response === "False" || !data.Search) {
    movieContainer.textContent = "No movies found";
    return;
  }
  data.Search.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("movie-card");
    const poster = document.createElement("img");
    if (movie.Poster === "N/A") {
      poster.src = "placeholder.jpg";
    } else {
      poster.src = movie.Poster;
    }
    poster.alt = movie.Title;
    card.appendChild(poster);

    const title = document.createElement("h3");
    title.textContent = movie.Title;
    card.appendChild(title);

    const year = document.createElement("p");
    year.textContent = `Year: ${movie.Year}`;

    card.appendChild(year);
    movieContainer.appendChild(card);

const favButton = document.createElement("button");
favButton.textContent = "Add to Favorties";
favButton.addEventListener("click", () => {
    addToFavorties(movie.imdbID, movie.Title, movie.Year, movie.Poster);
});
card.appendChild(favButton);

  });
}

searchButton.addEventListener("click", searchMovies)
// Save movie to localStorage
function addToFavorties(id, title, year, poster) {
  let favorties = JSON.parse(localStorage.getItem("favorties")) || [];

  if (!favorties.some(movie => movie.id === id)) {
    favorties.push({ id, title, year, poster });
    localStorage.setItem("favorties", JSON.stringify(favorties));
    alert(`${title} added to favorties!`);
  } else {
    alert(`${title} is already in favorties!`);
  }
}


