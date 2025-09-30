const pokemonName = document.getElementById("pokemonName");
const button = document.getElementById("button");
const result = document.getElementById("result");

button.addEventListener("click", findPokemon);
pokemonName.addEventListener("keydown", (e) => {
  if (e.key === "Enter") findPokemon();
});

async function findPokemon() {
  const realPokemon = pokemonName.value.toLowerCase();
  if (!realPokemon) {
    result.textContent = "Enter A Pokemon name";
  }

  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${realPokemon}`
    );
    if (!response.ok) {
      throw new Error("Pokémon not found!");
    }
    const data = await response.json();

    const imgSrc =
      data.sprites.other?.["official-artwork"]?.front_default ||
      data.sprites.front_default;

    result.innerHTML = `<h2>${data.name}</h2>
      <img src="${imgSrc}">`;
  } catch (error) {
    console.error(error);
  }
}
