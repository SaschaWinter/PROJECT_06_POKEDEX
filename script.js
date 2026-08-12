let pokemonData = [];


async function loadPokemon() {
    const response = await fetch(
        "https://pokeapi.co/api/v2/pokedex/1/"
    );

    const data = await response.json();

    console.log(data);
}


loadPokemon();
