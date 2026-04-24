const typeColors = {
  fire: '#FF4500', water: '#1E90FF', grass: '#3CB371',
  electric: '#FFD700', psychic: '#FF69B4', ice: '#00CED1',
  dragon: '#7B68EE', dark: '#4A4A4A', fairy: '#FF85C2',
  normal: '#A8A878', fighting: '#C03028', flying: '#98D8D8',
  poison: '#A040A0', ground: '#E0C068', rock: '#B8A038',
  bug: '#A8B820', ghost: '#705898', steel: '#B8B8D0',
};

async function buscarPokemon() {
  const nombre = document.getElementById("inputPokemon").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");
  const loading = document.getElementById("loading");

  if (nombre === "") {
    resultado.innerHTML = `<p class="error">Escribí un Pokémon</p>`;
    return;
  }

  loading.innerText = "Buscando...";
  resultado.innerHTML = "";

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
    if (!res.ok) throw new Error("No existe");
    const data = await res.json();

    const tipos = data.types.map(t => t.type.name);
    const colorPrincipal = typeColors[tipos[0]] || '#cc0000';

    const badgesHTML = tipos.map(t =>
      `<span class="badge" style="background:${typeColors[t] || '#888'}">${t}</span>`
    ).join('');

    const statsHTML = data.stats.map(s => {
      const val = s.base_stat;
      const pct = Math.min((val / 255) * 100, 100);
      return `
        <div class="stat-row">
          <span class="stat-name">${s.stat.name.replace('special-', 'sp.')}</span>
          <span class="stat-val">${val}</span>
          <div class="stat-bar"><div class="stat-fill" style="width:${pct}%; background:${colorPrincipal}"></div></div>
        </div>`;
    }).join('');

    resultado.innerHTML = `
      <div class="card" style="--color: ${colorPrincipal}">
        <div class="card-header">
          <span class="pokedex-num">#${String(data.id).padStart(3,'0')}</span>
          <h2>${data.name}</h2>
          <div class="badges">${badgesHTML}</div>
        </div>
        <div class="card-body">
          <div class="img-wrapper">
            <img src="${data.sprites.other['official-artwork'].front_default || data.sprites.front_default}" alt="${data.name}">
          </div>
          <div class="info-grid">
            <div class="info-box"><span>Peso</span><strong>${(data.weight / 10).toFixed(1)} kg</strong></div>
            <div class="info-box"><span>Altura</span><strong>${(data.height / 10).toFixed(1)} m</strong></div>
            <div class="info-box"><span>Exp base</span><strong>${data.base_experience ?? '?'}</strong></div>
            <div class="info-box"><span>Habilidades</span><strong>${data.abilities.map(a => a.ability.name).join(', ')}</strong></div>
          </div>
          <div class="stats">${statsHTML}</div>
        </div>
      </div>`;

  } catch {
    resultado.innerHTML = `<p class="error">Pokémon no encontrado 😢</p>`;
  }

  loading.innerText = "";
}

document.getElementById("inputPokemon").addEventListener("keydown", e => {
  if (e.key === "Enter") buscarPokemon();
});