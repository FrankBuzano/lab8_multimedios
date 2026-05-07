import { getShowData, getEpisodeList } from "./services/tvmaze.js";

const ID = "2993";

const $header = document.querySelector("header");
const $episodes = document.querySelector(".episodes");

// Cada episodio
const createEpisodeHTML = (episode) => {
  const rating = Math.floor(episode.rating) || 0;
  return `<div class="episode episode-${episode.number} rating-${rating}">${episode.number}</div>`;
};

// Cada temporada (data = array de episodios, number = temporada)
const createSeasonHTML = (data, number) => {
  const episodesHTML = data.map(ep => createEpisodeHTML(ep)).join("");
  return `
    <article class="season">
      <header class="season-header">T${number}</header>
      ${episodesHTML}
    </article>`;
};

const show = await getShowData(ID);       // { name, rating, image }
const seasons = await getEpisodeList(ID); // { 1: [ { number, season, rating }, ... ], 2: ... }

// Renderizar header
$header.setHTMLUnsafe(`
  <img class="poster" src="${show.image}">
  <h1>${show.name}</h1>
`);

// Recorre cada temporada y llama a createSeasonHTML
const list = Object.values(seasons).map((season, index) => createSeasonHTML(season, index + 1));
$episodes.setHTMLUnsafe(list.join(""));
