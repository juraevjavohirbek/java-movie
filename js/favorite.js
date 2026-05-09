const container = document.querySelector(".favorite-list");

const renderFavorites = () => {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  container.innerHTML = "";

  if (favorites.length === 0) {
    container.innerHTML = "<p>No favorite movies yet.</p>";
    return;
  }

  favorites.forEach((movie) => {
    const div = document.createElement("div");
    div.className = "favorite-card";

    div.innerHTML = `
    <a href="../html/showMovie.html?id=${movie.id}" class="fav-link">
      <div class="img-wrapper">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">
        </div>
        
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-rating">Rating: ${movie.vote_average.toFixed(1)}</p>
        </a>
        <i class="fa-solid fa-heart remove-heart"></i>
    `;

    div.querySelector(".remove-heart").addEventListener("click", () => {
      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      const updated = favorites.filter((fav) => fav.id !== movie.id);

      localStorage.setItem("favorites", JSON.stringify(updated));

      renderFavorites(); // qayta render
    });

    container.appendChild(div);
  });
};

renderFavorites();

// menu toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});