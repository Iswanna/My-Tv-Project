//You can edit ALL of the code here
function setup() {
  const allEpisodes = getAllEpisodes(); 
  makePageForEpisodes(allEpisodes);
}


function createEpisodeCard(episode) {
  const template = document.getElementById("episode-template");
  const card = template.content.cloneNode(true);

  // Fill in the episode data
  card.querySelector(".episode-title").textContent = episode.name;
  card.querySelector(".season-number").textContent = `Season ${episode.season}`;
  card.querySelector(".episode-number").textContent = `Episode ${episode.number}`;

  // Create episode code (e.g. S01E05)
  const seasonCode = String(episode.season).padStart(2, '0');
  const episodeCode = String(episode.number).padStart(2, '0');
  card.querySelector(".episode-code").textContent = `S${seasonCode}E${episodeCode}`;

  // Set image
  card.querySelector(".episode-image").src = episode.image.medium;
  card.querySelector(".episode-image").alt = episode.name;

  //Set summary (remove HTML tags if needed)
  card.querySelector(".episode-summary").innerHTML = episode.summary || "No summary available";

  return card
}


// This function takes an array of episodes and displays them as cards on the page
function makePageForEpisodes(episodeList) {
  const rootElem = document.getElementById("root");
  rootElem.textContent = "";

  episodeList.forEach((episode) => {
    const episodeCard = createEpisodeCard(episode);
    rootElem.appendChild(episodeCard);
  })

  const episodeCount = document.getElementById("episode-count");
  episodeCount.textContent = `Got ${episodeList.length} episode(s)`
}

window.onload = setup;
