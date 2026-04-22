async function buscarPokemon() {
  const nombre = document.getElementById("inputPokemon").value.toLowerCase();
  const resultado = document.getElementById("resultado");
  const loading = document.getElementById("loading");

  if (nombre === "") {
    resultado.innerHTML = "Escribí un Pokémon";
    return;
  }

  loading.innerText = "Cargando...";
  resultado.innerHTML = "";

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

    if (!res.ok) {
      throw new Error("No existe");
    }

    const data = await res.json();

    const tipos = data.types.map(t => t.type.name).join(", ");

    resultado.innerHTML = `
      <h2>${data.name}</h2>
      <img src="${data.sprites.front_default}">
      <p>Tipo: ${tipos}</p>
      <p>Peso: ${data.weight}</p>
      <p>Altura: ${data.height}</p>
    `;

  } catch (error) {
    resultado.innerHTML = "Pokémon no encontrado";
  }

  loading.innerText = "";
}