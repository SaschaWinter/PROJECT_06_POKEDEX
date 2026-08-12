function createPokemonCard(index) {
    const pokemon = pokemonData[index];

    return /*html*/ `
        <li>
            <button class="pokemonCard">
                <span class="pokemonNumber">#${pokemon.id}</span>

                <img
                    class="pokemonImage"
                    src="${pokemon.image}"
                    alt="${pokemon.name}"
                >

                <h2 class="pokemonName">${pokemon.name}</h2>

                <div class="pokemonTypes">
                    ${pokemon.types}
                </div>
            </button>
        </li>
    `;
}
