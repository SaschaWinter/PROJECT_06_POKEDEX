function createPokemonCard(index) {
    const pokemon = pokemonData[index];
    const mainType = pokemon.types[0];

    return /*html*/ `
        <li>
            <button
                class="pokemonCard"
                style="--card-type-color: var(--type-${mainType})"
                onclick="openDialog(${index})"
            >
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

function createDialogContent(pokemon) {
    return /*html*/ `
        <img class="dialog-image" src="${pokemon.image}" alt="${pokemon.name}">
        <h2 class="dialog-name">${pokemon.name}</h2>

        <div class="pokemonTypes">
            ${pokemon.types.map(createTypeBadge).join("")}
        </div>

        <div class="dialog-stats">
            ${pokemon.stats.map(createStatRow).join("")}
        </div>
    `;
}

function createStatRow(stat) {
    const percentage = getStatPercentage(stat.value);
    const label = capitalizeFirstLetter(getStatLabel(stat.name));

    return /*html*/ `
        <div class="stat-row">
            <span class="stat-label">${label}</span>
            <span class="stat-bar">
                <span class="stat-bar-fill" style="width:${percentage}%"></span>
            </span>
            <span class="stat-value">${stat.value}</span>
        </div>
    `;
}
