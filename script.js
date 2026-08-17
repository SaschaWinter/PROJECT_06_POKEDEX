let pokemonData = [];
let pokemonNameList = [];
let offset = 0;
const BATCH_SIZE = 20;

const pokemonCache = {};

const pokemonContainer = document.getElementById("pokemonContainer");
const loadMoreButton = document.getElementById("loadMoreButton");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const notFoundMessage = document.getElementById("notFoundMessage");
const dialogElement = document.getElementById("pokemonDialog");
const dialogContent = document.getElementById("dialogContent");

async function loadPokemonNameList() {
    const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=2000",
    );
    const data = await response.json();

    pokemonNameList = data.results.map((entry) => entry.name);
}

async function loadPokemon() {
    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${BATCH_SIZE}&offset=${offset}`,
    );
    const data = await response.json();

    const detailPromises = data.results.map((entry) =>
        fetchPokemonDetails(entry.name),
    );
    const newPokemon = await Promise.all(detailPromises);

    pokemonData = pokemonData.concat(newPokemon);
    offset += BATCH_SIZE;

    renderNewCards(newPokemon);
}

async function fetchPokemonDetails(name) {
    if (pokemonCache[name]) {
        return pokemonCache[name];
    }

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await response.json();

    const pokemon = {
        id: data.id,
        name: capitalizeFirstLetter(data.name),
        image: data.sprites.other["official-artwork"].front_default,
        types: data.types.map((entry) => entry.type.name),
        stats: data.stats.map((entry) => ({
            name: entry.stat.name,
            value: entry.base_stat,
        })),
    };

    pokemonCache[name] = pokemon;
    return pokemon;
}

function renderNewCards(newPokemon) {
    const startIndex = pokemonData.length - newPokemon.length;

    newPokemon.forEach((pokemon, i) => {
        pokemonContainer.innerHTML += createPokemonCard(startIndex + i);
    });
}

function renderAllCards() {
    pokemonContainer.innerHTML = "";

    pokemonData.forEach((pokemon, index) => {
        pokemonContainer.innerHTML += createPokemonCard(index);
    });
}

async function loadMore() {
    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Loading...";

    await loadPokemon();

    loadMoreButton.disabled = false;
    loadMoreButton.textContent = "Load More";
}

function handleSearchInput() {
    const query = searchInput.value.trim();
    searchButton.disabled = query.length < 3;

    if (query.length === 0) {
        notFoundMessage.hidden = true;
        renderAllCards();
    }
}

async function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const matchingNames = pokemonNameList.filter((name) =>
        name.includes(query),
    );

    const matches = await Promise.all(matchingNames.map(fetchPokemonDetails));

    addNewPokemonToData(matches);
    renderSearchResults(matches);
}

function addNewPokemonToData(matches) {
    matches.forEach((pokemon) => {
        const alreadyKnown = pokemonData.some(
            (entry) => entry.id === pokemon.id,
        );
        if (!alreadyKnown) {
            pokemonData.push(pokemon);
        }
    });
}

function renderSearchResults(matches) {
    pokemonContainer.innerHTML = "";
    notFoundMessage.hidden = matches.length > 0;

    matches.forEach((pokemon) => {
        const index = pokemonData.indexOf(pokemon);
        pokemonContainer.innerHTML += createPokemonCard(index);
    });
}

function openDialog(index) {
    const pokemon = pokemonData[index];
    dialogContent.innerHTML = createDialogContent(pokemon);
    dialogElement.showModal();
}

function closeDialog() {
    dialogElement.close();
}

async function init() {
    await loadPokemonNameList();
    await loadPokemon();
}

init();
