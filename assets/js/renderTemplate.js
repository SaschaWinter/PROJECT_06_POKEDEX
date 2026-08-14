function createPokemonCard(index) {
    const pokemon = pokemonData[index];
    const mainType = pokemon.types[0];

    return /*html*/ `
        <li>
            <button class="pokemonCard" style="--card-type-color: var(--type-${mainType})">
                <span class="pokemonNumber">${formatPokemonId(pokemon.id)}</span>

                <img
                    class="pokemonImage"
                    src="${pokemon.image}"
                    alt="${pokemon.name}"
                >

                <h2 class="pokemonName">${pokemon.name}</h2>

                <div class="pokemonTypes">
                    ${pokemon.types.map(createTypeBadge).join("")}
                </div>
            </button>
        </li>
    `;
}

function createTypeBadge(typeName) {
    return /*html*/ `
        <span class="pokemonType" style="--type-color: var(--type-${typeName})">
            <img src="./assets/icons/${typeName}.svg" alt="" />
            ${capitalizeFirstLetter(typeName)}
        </span>
    `;
}
