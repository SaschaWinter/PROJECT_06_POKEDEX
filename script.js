let pokemonData = [];

const pokemonContainer = document.getElementById("pokemonContainer");

async function loadPokemon() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    const data = await response.json();

    const detailPromises = data.results.map((entry) =>
        fetchPokemonDetails(entry.name),
    );
    pokemonData = await Promise.all(detailPromises);

    renderAllCards();
}

async function fetchPokemonDetails(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await response.json();

    return {
        id: data.id,
        name: capitalizeFirstLetter(data.name),
        image: data.sprites.other["official-artwork"].front_default,
        types: data.types.map((entry) => entry.type.name),
    };
}

function renderAllCards() {
    pokemonData.forEach((pokemon, index) => {
        pokemonContainer.innerHTML += createPokemonCard(index);
    });
}

loadPokemon();
