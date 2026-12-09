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
let index = 0;

function showSlide(i) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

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
  const slides = document.querySelectorAll(".slide");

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
    if(movie.vote_average !== 0){
    const releaseYear = movie.release_date
      ? new Date(movie.release_date).getFullYear()
      : "New";
    const card = document.createElement("div");
    card.classList.add("top-card");
    card.innerHTML = `
    <a href="./html/showMovie.html?id=${movie.id}" class="fav-link">
      <div class="top-poster-wrap">
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" class="movie-poster" alt="${movie.title}" />
        <span class="top-rating"><i class="fa-solid fa-star"></i>${movie.vote_average.toFixed(1)}</span>
        <span class="top-year">${releaseYear}</span>
      </div>
      <div class="top-card-info">
        <h3 class="movie-title">${movie.title}</h3>
        <span class="top-details">View details <i class="fa-solid fa-arrow-right"></i></span>
      </div>
    </a>
    `;
    topContainer.appendChild(card);}
  });

  setupTopMoviesScroll();
}

fillTop();

const setupTopMoviesScroll = () => {
  const topContainer = document.querySelector(".top-container");

  if (!topContainer) return;

  let autoScrollFrame;
  let isAutoScrollPaused = false;

  const runAutoScroll = () => {
    if (!isAutoScrollPaused) {
      const maxScroll = topContainer.scrollWidth - topContainer.clientWidth;

      if (topContainer.scrollLeft >= maxScroll - 1) {
        topContainer.scrollLeft = 0;
      } else {
        topContainer.scrollLeft += 0.55;
      }
    }

    autoScrollFrame = window.requestAnimationFrame(runAutoScroll);
  };

  const pauseAutoScroll = () => {
    isAutoScrollPaused = true;
  };

  const resumeAutoScroll = () => {
    isAutoScrollPaused = false;
  };

  runAutoScroll();

  topContainer.addEventListener("mouseenter", pauseAutoScroll);
  topContainer.addEventListener("mouseleave", resumeAutoScroll);
  topContainer.addEventListener("touchstart", pauseAutoScroll, { passive: true });
  topContainer.addEventListener("touchend", resumeAutoScroll);

  let isDragging = false;
  let didMove = false;
  let startX = 0;
  let startScroll = 0;

  topContainer.addEventListener("pointerdown", (event) => {
    isDragging = true;
    didMove = false;
    startX = event.clientX;
    startScroll = topContainer.scrollLeft;
    topContainer.classList.add("dragging");
    pauseAutoScroll();
  });

  topContainer.addEventListener("pointermove", (event) => {
    if (!isDragging) return;

    if (Math.abs(event.clientX - startX) > 6) {
      didMove = true;
    }

    topContainer.scrollLeft = startScroll - (event.clientX - startX);
  });

  topContainer.addEventListener("pointerup", () => {
    isDragging = false;
    topContainer.classList.remove("dragging");
    resumeAutoScroll();
  });

  topContainer.addEventListener("pointercancel", () => {
    isDragging = false;
    topContainer.classList.remove("dragging");
    resumeAutoScroll();
  });

  topContainer.addEventListener("click", (event) => {
    const link = event.target.closest(".top-card a");

    if (!link) return;

    if (didMove) {
      event.preventDefault();
      didMove = false;
      return;
    }

    window.location.href = link.href;
  });
};

// menu toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
