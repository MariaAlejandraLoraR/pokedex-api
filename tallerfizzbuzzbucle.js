// EJERCICIO 1 - FizzBuzz
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

console.log("-------------------");

// EJERCICIO 2 - Tabla del 7
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

console.log("-------------------");

// EJERCICIO 3 - Turnos
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(`Pedido ${i} -> Persona A`);
  } else {
    console.log(`Pedido ${i} -> Persona B`);
  }
}

console.log("-------------------");

// EJERCICIO 4 - Promedio de ventas
let ventas = [120000, 95000, 150000, 80000, 200000];
let suma = 0;

for (let i = 0; i < ventas.length; i++) {
  suma += ventas[i];
}

let promedio = suma / ventas.length;
console.log("Promedio:", promedio);

console.log("-------------------");

// EJERCICIO 5 - Venta más alta
let mayor = ventas[0];

for (let i = 1; i < ventas.length; i++) {
  if (ventas[i] > mayor) {
    mayor = ventas[i];
  }
}

console.log("Venta más alta:", mayor);
