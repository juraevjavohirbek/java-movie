const API_KEY = "2f55f4a6ee39820f12fae7ff6825fa7e";

// get movie id from url
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");
const loading = document.getElementById("movieLoading");
const layout = document.querySelector(".layout");
const trailerSection = document.querySelector(".trailer");

const showMovieContent = () => {
  loading.classList.add("is-hidden");
  layout.classList.remove("is-hidden");
  trailerSection.classList.remove("is-hidden");
};

const showLoadingError = () => {
  loading.innerHTML = `
    <div class="loading-error">
      <i class="fa-solid fa-circle-exclamation"></i>
      <p>Movie could not be loaded.</p>
      <a href="../html/movies.html">Back to movies</a>
    </div>
  `;
};

// MOVIE DETAILS
const getMovieDetails = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`
  );

  if (!res.ok) throw new Error("Movie details request failed");

  const movie = await res.json();

  renderMovie(movie);
};

// ACTORS (CAST)
const getActors = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`
  );

  if (!res.ok) throw new Error("Actors request failed");

  const data = await res.json();

  renderActors(data.cast);
};

// TREYLER
const getTrailer = async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`
  );

  if (!res.ok) throw new Error("Trailer request failed");

  const data = await res.json();

  const trailers = data.results
    .filter(v => v.type === "Trailer" && v.site === "YouTube")
    .slice(0, 2);

  const container = document.querySelector(".trailer-container");
  container.innerHTML = "";

  if (trailers.length === 0) {
    container.innerHTML = "<p class='empty-trailer'>No trailer available.</p>";
    return;
  }

  trailers.forEach(trailer => {
    const key = encodeURIComponent(trailer.key);
    const iframe = document.createElement("iframe");
    iframe.title = trailer.name || "Movie trailer";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.src = "https://www.youtube.com/embed/" + key;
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
    movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "../img/logo.svg";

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

  if (actors.length === 0) {
    list.innerHTML = "<li>No actor information available.</li>";
    return;
  }

  actors.slice(0, 5).forEach(actor => {
    const li = document.createElement("li");
    const actorImage = actor.profile_path
      ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
      : "";

    li.innerHTML = `
      <div class="actor-photo">
        ${
          actorImage
            ? `<img src="${actorImage}" alt="${actor.name}" />`
            : `<i class="fa-regular fa-user"></i>`
        }
      </div>
      <div class="actor-text">
        <strong>${actor.name}</strong>
        <span>${actor.character ? `as ${actor.character}` : "Actor"}</span>
      </div>
    `;

    list.appendChild(li);
  });
};

// INIT
const init = async () => {
  try {
    if (!movieId) throw new Error("Missing movie id");

    await getMovieDetails();
    await getActors();
    await getTrailer();
    showMovieContent();
  } catch (error) {
    showLoadingError();
    console.error(error);
  }
};

init();
// menu toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
