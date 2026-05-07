import { getShowData, getEpisodeList } from "./services/tvmaze.js";

const ID = "28152";

const $header = document.querySelector("header");
const $episodes = document.querySelector(".episodes");

const createEpisodeHTML = (episode) => {
  const rating = Math.floor(episode.rating) || 0;
  return `<div class="episode episode-${episode.number} rating-${rating}">${episode.number}</div>`;
};

const createSeasonHTML = (data, number) => {
  const episodesHTML = data.map(ep => createEpisodeHTML(ep)).join("");
  return `
    <article class="season">
      <header class="season-header">T${number}</header>
      ${episodesHTML}
    </article>`;
};

const show = await getShowData(ID);
const seasons = await getEpisodeList(ID);

$header.setHTMLUnsafe(`
  <img class="poster" src="${show.image}">
  <h1>${show.name}</h1>
`);

const list = Object.values(seasons).map((season, index) => createSeasonHTML(season, index + 1));
$episodes.setHTMLUnsafe(list.join(""));
