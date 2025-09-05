const data = [
  "Delfín",
  "Tiburón blanco",
  "Tiburón martillo",
  "Tiburón ballena",
  "Ballena azul",
  "Ballena jorobada",
  "Orca (ballena asesina)",
  "Cachalote",
  "Narval",
  "Beluga",
  "Foca",
  "Lobo marino",
  "Morsa",
  "Manatí",
  "Dugongo",
  "Pingüino emperador",
  "Pingüino de Humboldt",
  "Tortuga laúd",
  "Tortuga verde",
  "Tortuga carey",
  "Caballito de mar",
  "Pulpo común",
  "Pulpo gigante",
  "Calamar gigante",
  "Calamar de Humboldt",
  "Sepia",
  "Medusa",
  "Medusa melena de león",
  "Coral",
  "Anémona de mar",
  "Estrella de mar",
  "Erizo de mar",
  "Pepino de mar",
  "Cangrejo rojo",
  "Cangrejo araña",
  "Cangrejo de río",
  "Langosta",
  "Bogavante",
  "Camarón",
  "Gamba",
  "Kril",
  "Atún rojo",
  "Atún aleta amarilla",
  "Bonito",
  "Sardina",
  "Anchoa",
  "Salmón",
  "Bacalao",
  "Merluza",
  "Róbalo",
  "Pez espada",
  "Marlín azul",
  "Pez vela",
  "Pez payaso",
  "Pez cirujano (Dory)",
  "Pez globo",
  "Pez ángel",
  "Pez loro",
  "Pez león",
  "Pez aguja",
  "Morena",
  "Anguila",
  "Raya",
  "Mantarraya gigante",
  "Raya eléctrica",
  "Pez manta diablo",
  "Pez abisal (pez linterna)",
  "Tiburón de Groenlandia",
  "Tiburón mako",
  "Tiburón tigre",
  "Tiburón toro",
  "Tiburón nodriza",
  "Tiburón zorro",
  "Medusa caja (cubomedusa)",
  "Caballa",
  "Dorado (mahi-mahi)",
  "Lenguado"
];


const searchInput = document.getElementById("search");
const suggestionsList = document.getElementById("suggestions");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  suggestionsList.innerHTML = "";
  if (!query) {
    suggestionsList.style.display = "none";
    return;
  }
  const matches = data.filter(item => item.toLowerCase().includes(query));
  if (matches.length > 0) {
    matches.forEach(match => {
      const li = document.createElement("li");
      li.textContent = match;
      li.addEventListener("click", () => {
        searchInput.value = match;
        suggestionsList.style.display = "none";
      });
      suggestionsList.appendChild(li);
    });
    suggestionsList.style.display = "block";
  } else {
    suggestionsList.style.display = "none";
  }
});
