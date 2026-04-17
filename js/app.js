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
