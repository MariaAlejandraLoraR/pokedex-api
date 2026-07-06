const prompt = require('prompt-sync')();

async function buscarPokemon(nombre) {
  const url = 'https://pokeapi.co/api/v2/pokemon/' + nombre.toLowerCase();
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    console.log('Error:', respuesta.status);
    return null;
  }
  return await respuesta.json();
}

async function mostrarPokemon(datos) {
  console.log('\n=== DATOS DEL POKEMON ===');
  console.log('Nombre:', datos.name);
  console.log('ID:', datos.id);
  
  console.log('\nTipos:');
  for (const t of datos.types) {
    console.log('-', t.type.name);
  }
  
  console.log('\nStats:');
  for (const s of datos.stats) {
    console.log('-', s.stat.name + ':', s.base_stat);
  }
  
  console.log('\nHabilidades:');
  for (const a of datos.abilities) {
    console.log('-', a.ability.name);
  }
  console.log('=========================\n');
}

async function main() {
  let seguir = 's';
  
  while (seguir === 's') {
    const nombre = prompt('Escribe el nombre de un pokemon: ');
    const datos = await buscarPokemon(nombre);
    
    if (datos !== null) {
      await mostrarPokemon(datos);
    } else {
      console.log('Ese pokemon no existe o escribiste mal el nombre');
    }
    
    seguir = prompt('¿Quieres buscar otro? s/n: ');
  }
  
  console.log('Programa terminado. Chao con Adios Jj');
}

main();