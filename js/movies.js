const API_KEY = "2f55f4a6ee39820f12fae7ff6825fa7e";

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

let allMovies = [];
let filteredMovies = [];

let currentPage = 1;
const moviesPerPage = 10;

const movieList = document.querySelector(".movie-list");
const pagination = document.querySelector(".pagination");

//fetch movies
const getMovies = async () => {
  let movies = [];

  for (let page = 1; page <= 10; page++) {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`
    );

    const data = await res.json();
    movies = movies.concat(data.results);
  }

  return movies;
};

//display movies
const renderMovies = () => {
  movieList.innerHTML = "";

  const start = (currentPage - 1) * moviesPerPage;
  const end = start + moviesPerPage;

  const pageMovies = filteredMovies.slice(start, end);

  pageMovies.forEach((movie, index) => {
    const div = document.createElement("div");
    div.className = "movie";
    const releaseYear = movie.release_date
      ? new Date(movie.release_date).getFullYear()
      : "Unknown";
    const releaseDate = movie.release_date || "Unknown";

    div.innerHTML = `
    <a href="../html/showMovie.html?id=${movie.id}">
    <h1>${start + index + 1}</h1>
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
      <div class="movie-info">
        <div class="movie-heading">
          <span class="movie-year">${releaseYear}</span>
          <h3>${movie.title}</h3>
        </div>
        <div class="movie-meta">
          <span class="meta-chip">
            <i class="fa-regular fa-calendar"></i>
            <span>Release</span>
            <strong>${releaseDate}</strong>
          </span>
          <span class="meta-chip rating-chip">
            <i class="fa-solid fa-star"></i>
            <span>Rating</span>
            <strong>${movie.vote_average.toFixed(1)}</strong>
          </span>
          <span class="meta-chip">
            <i class="fa-solid fa-chart-line"></i>
            <span>Popular</span>
            <strong>${Math.round(movie.popularity)}</strong>
          </span>
        </div>
        <div class="movie-card-footer">
          <span class="details-link">View details</span>
          <i class="fa-solid fa-arrow-right"></i>
        </div>
      </div>
    </a>
      <i class="fa-regular fa-heart heart-icon"></i>
    `;

    // icon
    const heart = div.querySelector(".heart-icon");

    // get favorites from localStorage
    const favorities = JSON.parse(localStorage.getItem("favorites")) || [];

    //active icon if movie is in favorites
    if(favorities.some(fav => fav.id === movie.id)) {
      heart.classList.add("active", "fa-solid");
      heart.classList.remove("fa-regular");
    }

    heart.addEventListener("click", () => {
      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      const exists = favorites.some(fav => fav.id === movie.id);

      if (exists){
        favorites = favorites.filter(fav => fav.id !== movie.id);

        heart.classList.remove("active", "fa-solid");
        heart.classList.add("fa-regular");
      }else {
        favorites.push(movie);

        heart.classList.add("active", "fa-solid");
        heart.classList.remove("fa-regular");
       }
      localStorage.setItem("favorites", JSON.stringify(favorites));
    })

    movieList.appendChild(div);
  });
};
 //pegination
const renderPagination = () => {
  pagination.innerHTML = "";

  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);

  const createBtn = (text, page) => {
    const btn = document.createElement("button");
    btn.innerText = text;

    btn.onclick = () => {
      if (page < 1 || page > totalPages) return;

      currentPage = page;
      updateUI();
    };

    return btn;
  };

  // prev
  pagination.appendChild(createBtn("<", currentPage - 1));

  let start = currentPage - 2;
  let end = currentPage + 2;

  if (start < 1) {
    start = 1;
    end = 5;
  }

  if (end > totalPages) {
    end = totalPages;
    start = totalPages - 4;
  }

  if (start < 1) start = 1;

  for (let i = start; i <= end; i++) {
    const btn = createBtn(i, i);
    if (i === currentPage) btn.classList.add("active");
    pagination.appendChild(btn);
  }

  // next
  pagination.appendChild(createBtn(">", currentPage + 1));
};

//update UI
const updateUI = () => {
  renderMovies();
  renderPagination();

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

//initialize
const init = async () => {
  allMovies = await getMovies();
  filteredMovies = [...allMovies];

  updateUI();
};

init();

//sort movies
const sortList = document.querySelectorAll("#sortList li");

sortList.forEach(item => {
  item.addEventListener("click", () => {
    const type = item.dataset.value;

    sortMovies(type);
  });
});

const sortMovies = (type) => {
  if (type === "all") {
    filteredMovies = [...allMovies];
  }

  if (type === "rating") {
    filteredMovies.sort((a, b) => b.vote_average - a.vote_average);
  }

  if (type === "popularity") {
    filteredMovies.sort((a, b) => b.popularity - a.popularity);
  }

  if (type === "release_date") {
    filteredMovies.sort((a, b) =>
      new Date(b.release_date) - new Date(a.release_date)
    );
  }

  if (type === "a-z") {
    filteredMovies.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  currentPage = 1;
  updateUI();
};

sortList.forEach(item => {
  item.addEventListener("click", () => {
    sortList.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

