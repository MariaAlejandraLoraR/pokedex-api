async function buscarPokemon(nombre) {
  const url = 'https://pokeapi.co/api/v2/pokemon/' + nombre.toLowerCase();
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    console.log('Error:', respuesta.status);
    return null;
  }
  return await respuesta.json();
}

// Llamo a la función con 'pikachu' para probar
async function main() {
  const datos = await buscarPokemon('pikachu');
  
  if (datos !== null) {
    console.log('Nombre:', datos.name);
    console.log('ID:', datos.id);
    console.log('Tipos:');
    for (const t of datos.types) {
      console.log(t.type.name);
    }
  } else {
    console.log('No encontré ese pokemon');
  }
}

main();