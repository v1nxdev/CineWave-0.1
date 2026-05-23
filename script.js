//made by Igor
//cinema app with search, trailers and details
const apiKey = "b4db5abc";

const search = document.querySelector("#search");
const moviesBox = document.querySelector("#movies");
const message = document.querySelector("#message");
const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modalContent");
const closeBtn = document.querySelector("#close");
const subtitle = document.querySelector("#subtitle");

let lang = "en";

const startMovies = ["Batman", "Avatar", "Spider Man", "Harry Potter", "Interstellar", "Joker"];

const words = {
  en: {
    subtitle: "Search movies, watch trailers and see details",
    placeholder: "Search movie...",
    popular: "Popular movies",
    searching: "Searching...",
    notFound: "Movie not found",
    error: "API connection error",
    details: "Details",
    trailer: "Trailer",
    watch: "Watch",
    year: "Year",
    genre: "Genre",
    runtime: "Runtime",
    director: "Director",
    actors: "Actors",
    plot: "Plot",
    rating: "IMDb rating"
  },
  ua: {
    subtitle: "Шукай фільми, дивись трейлери та деталі",
    placeholder: "Пошук фільму...",
    popular: "Популярні фільми",
    searching: "Пошук...",
    notFound: "Фільм не знайдено",
    error: "Помилка підключення до API",
    details: "Деталі",
    trailer: "Трейлер",
    watch: "Дивитись",
    year: "Рік",
    genre: "Жанр",
    runtime: "Тривалість",
    director: "Режисер",
    actors: "Актори",
    plot: "Опис",
    rating: "IMDb рейтинг"
  },
  ru: {
    subtitle: "Ищи фильмы, смотри трейлеры и детали",
    placeholder: "Поиск фильма...",
    popular: "Популярные фильмы",
    searching: "Поиск...",
    notFound: "Фильм не найден",
    error: "Ошибка подключения к API",
    details: "Детали",
    trailer: "Трейлер",
    watch: "Смотреть",
    year: "Год",
    genre: "Жанр",
    runtime: "Длительность",
    director: "Режиссёр",
    actors: "Актёры",
    plot: "Описание",
    rating: "IMDb рейтинг"
  }
};

window.addEventListener("load", () => {
  changeLang("en");
});

search.addEventListener("input", () => {
  const text = search.value.trim();

  if (text === "") {
    showStartMovies();
    return;
  }

  searchMovies(text);
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

function changeLang(newLang) {
  lang = newLang;
  subtitle.textContent = words[lang].subtitle;
  search.placeholder = words[lang].placeholder;

  if (search.value.trim() === "") {
    showStartMovies();
  } else {
    searchMovies(search.value);
  }
}

async function showStartMovies() {
  moviesBox.innerHTML = "";
  message.textContent = words[lang].popular;

  for (let name of startMovies) {
    const movie = await getMovieByTitle(name);

    if (movie && movie.Response === "True") {
      createMovieCard(movie);
    }
  }
}

async function searchMovies(text) {
  message.textContent = words[lang].searching;
  moviesBox.innerHTML = "";

  try {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${text}`);
    const data = await response.json();

    if (data.Response === "False") {
      message.textContent = words[lang].notFound;
      return;
    }

    message.textContent = "";

    for (let item of data.Search) {
      const movie = await getMovieById(item.imdbID);

      if (movie && movie.Response === "True") {
        createMovieCard(movie);
      }
    }
  } catch {
    message.textContent = words[lang].error;
  }
}

async function getMovieByTitle(movieTitle) {
  try {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&t=${movieTitle}`);
    return await response.json();
  } catch {
    return null;
  }
}

async function getMovieById(id) {
  try {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`);
    return await response.json();
  } catch {
    return null;
  }
}

function createMovieCard(movie) {
  const poster = movie.Poster !== "N/A"
    ? movie.Poster
    : "https://via.placeholder.com/300x450?text=No+Poster";

  const card = document.createElement("div");
  card.className = "movie";

  card.innerHTML = `
    <img src="${poster}" alt="${movie.Title}">
    <div class="movie-info">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
      <p>${movie.Genre}</p>
      <div class="buttons">
        <button onclick="showDetails('${movie.imdbID}')">${words[lang].details}</button>
        <a class="trailer" target="_blank" href="https://www.youtube.com/results?search_query=${movie.Title} ${movie.Year} trailer">${words[lang].trailer}</a>
        <a class="watch" target="_blank" href="https://www.imdb.com/title/${movie.imdbID}/">${words[lang].watch}</a>
      </div>
    </div>
  `;

  moviesBox.appendChild(card);
}

async function showDetails(id) {
  const movie = await getMovieById(id);

  if (!movie || movie.Response === "False") {
    return;
  }

  const poster = movie.Poster !== "N/A"
    ? movie.Poster
    : "https://via.placeholder.com/300x450?text=No+Poster";

  modalContent.innerHTML = `
    <div class="modal-content">
      <img src="${poster}" alt="${movie.Title}">
      <div>
        <h2>${movie.Title}</h2>
        <p><b>${words[lang].year}:</b> ${movie.Year}</p>
        <p><b>${words[lang].genre}:</b> ${movie.Genre}</p>
        <p><b>${words[lang].runtime}:</b> ${movie.Runtime}</p>
        <p><b>${words[lang].director}:</b> ${movie.Director}</p>
        <p><b>${words[lang].actors}:</b> ${movie.Actors}</p>
        <p><b>${words[lang].plot}:</b> ${movie.Plot}</p>
        <p><b>${words[lang].rating}:</b> ${movie.imdbRating}</p>
      </div>
    </div>
  `;

  modal.style.display = "flex";
}
