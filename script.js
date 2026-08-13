let pokemonData = [];

const pokemonContainer = document.getElementById("pokemonContainer");

async function loadPokemon() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    const data = await response.json();

    for (const entry of data.results) {
        await loadPokemonDetails(entry.name);
    }

    renderAllCards();
}

async function loadPokemonDetails(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await response.json();

    pokemonData.push({
        id: data.id,
        name: capitalizeFirstLetter(data.name),
        image: data.sprites.front_default,
        types: data.types.map((entry) => entry.type.name),
    });
}

function renderAllCards() {
    pokemonData.forEach((pokemon, index) => {
        pokemonContainer.innerHTML += createPokemonCard(index);
    });
}

loadPokemon();
