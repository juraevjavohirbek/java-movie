const API_KEY = "2f55f4a6ee39820f12fae7ff6825fa7e";

// get movie id from url
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

// MOVIE DETAILS
const getMovieDetails = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`
  );
  const movie = await res.json();

  renderMovie(movie);
};

// ACTORS (CAST)
const getActors = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`
  );
  const data = await res.json();

  renderActors(data.cast);
};

// TREYLER
const getTrailer = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`
  );
  const data = await res.json();

  const trailers = data.results
    .filter(v => v.type === "Trailer" && v.site === "YouTube")
    .slice(0, 2);

  const container = document.querySelector(".trailer-container");
  container.innerHTML = "";

  trailers.forEach(trailer => {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${trailer.key}`;
    iframe.width = "100%";
    iframe.height = "400";
    iframe.allowFullscreen = true;

    container.appendChild(iframe);
  });
};



// RENDER MOVIE
const renderMovie = (movie) => {
  document.querySelector(".title").textContent = movie.title;
  document.querySelector(".original-title").textContent =
    movie.original_title;

  document.querySelector(".description").textContent =
    movie.overview;

  document.querySelector(".movie-poster img").src =
    `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  document.querySelector(".info-grid").innerHTML = `
    <span>Release Date:</span><span>${movie.release_date}</span>
    <span>Genre:</span><span>${movie.genres.map(g => g.name).join(", ")}</span>
    <span>Runtime:</span><span>${movie.runtime} min</span>
    <span>Budget:</span><span>$${movie.budget.toLocaleString()}</span>
    <span>Country:</span><span>${movie.production_countries.map(c => c.name).join(", ")}</span>
  `;
};

// RENDER ACTORS
const renderActors = (actors) => {
  const list = document.querySelector(".actors-list");
  list.innerHTML = "";

  actors.slice(0, 5).forEach(actor => {
    const li = document.createElement("li");
    li.textContent = `${actor.name} as ${actor.character}`;
    list.appendChild(li);
  });
};

// INIT
const init = async () => {
  await getMovieDetails();
  await getActors();
  await getTrailer();
};

init();
// menu toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});