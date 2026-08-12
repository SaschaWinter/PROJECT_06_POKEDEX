function capitalizeFirstLetter(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatPokemonId(id) {
    return `#${String(id).padStart(3, "0")}`;
}

function getStatLabel(statName) {
    return statName.replace("-", " ");
}

function getStatPercentage(baseStat) {
    const MAX_STAT = 180;
    return Math.min(100, Math.round((baseStat / MAX_STAT) * 100));
}

function lockBodyScroll() {
    document.body.classList.add("no-scroll");
}

function unlockBodyScroll() {
    document.body.classList.remove("no-scroll");
}
