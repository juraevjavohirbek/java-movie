const API_KEY = "2f55f4a6ee39820f12fae7ff6825fa7e";

const getMovies = async () => {
  let allMovies = [];
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`,
    );
    const data = await res.json();
    allMovies = [...allMovies, ...data.results];
  }

  return allMovies;
};
getMovies().then((movies) => {
  console.log(movies);
});

const fillSliderWithTopRated = async () => {
  const movies = await getMovies();

  const topMovies = movies
    .sort((a, b) => b.vote_average - a.vote_average)
    .slice(0, 4);

  const slides = document.querySelectorAll(".slide");

  slides.forEach((img, index) => {
    if (topMovies[index]) {
      img.src = `https://image.tmdb.org/t/p/w500${topMovies[index].poster_path}`;
    }
  });
};

fillSliderWithTopRated();


// slider
function showSlide(i) {
  slides = document.querySelectorAll(".slide");
  dots = document.querySelectorAll(".dot");

  slides.forEach((s) => s.classList.remove("active"));
  dots.forEach((d) => d.classList.remove("active"));

  slides[i].classList.add("active");
  dots[i].classList.add("active");

  index = i;
}

function goToSlide(i) {
  showSlide(i);
}

// auto slide
setInterval(() => {
  slides = document.querySelectorAll(".slide");

  index = (index + 1) % slides.length;
  showSlide(index);
}, 4000);

const getTop = async(api)=>{
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=1`,
  );
  const data = await res.json();
  return data.results
  console.log(data.results);
}

const fillTop = async()=>{
  const topMovies = await getTop();
  const topContainer = document.querySelector(".top-container");
  topMovies.forEach((movie)=>{
    if(!movie.vote_average ==0){
    const card = document.createElement("div");
    card.classList.add("top-card");
    card.innerHTML = `
    <a href="../html/showMovie.html?id=${movie.id}" class="fav-link">
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" class="movie-poster" />
          <h3 class="movie-title">${movie.title}</h3>
          <p class="movie-rating">Rating: ${movie.vote_average.toFixed(1)}/10</p>
    </a>
    `;
    topContainer.appendChild(card);}
  });

}

fillTop();

// menu toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
