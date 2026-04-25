const API_KEY = "2f55f4a6ee39820f12fae7ff6825fa7e";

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

    div.innerHTML = `
    <h1>${start + index + 1}</h1>
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>Release Date: ${movie.release_date}</p>
        <p>Rating: ${movie.vote_average.toFixed(1)} </p>
        <p>Popularity: ${movie.popularity} </p>
        
      </div>
      <svg class="heart-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24"  
fill="currentColor" viewBox="0 0 24 24" >
<!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
<path d="M11.29 20.66c.2.2.45.29.71.29s.51-.1.71-.29l7.5-7.5c2.35-2.35 2.35-6.05 0-8.41-2.3-2.28-5.85-2.35-8.21-.2-2.36-2.15-5.91-2.09-8.21.2-2.35 2.36-2.35 6.06 0 8.41zM5.21 6.16C6 5.38 7 4.99 8.01 4.99s2.01.39 2.79 1.17l.5.5c.39.39 1.02.39 1.41 0l.5-.5c1.56-1.56 4.02-1.56 5.59 0 1.56 1.57 1.56 4.02 0 5.58l-6.79 6.79-6.79-6.79a3.91 3.91 0 0 1 0-5.58Z"></path>
</svg>
    `;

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