// 2. Diseña una función llamada calcularPromedio que reciba tres notas y retorne el promedio final del estudiante.
// Si el promedio es mayor o igual a 3.0, muestra un mensaje indicando que aprobó; de lo contrario, que reprobó.
// Aplica operadores lógicos y condicionales.

// Importación de la función calcularPromedio desde el archivo promedios.js
import { calcularPromedio } from './promedios.js';

// Creación de variables con las notas del estudiante y llamada a la función para obtener el promedio y el estado
const nota1 = 3.5;
const nota2 = 4.0;
const nota3 = 2.8;
const resultado = calcularPromedio(nota1, nota2, nota3);
console.log(resultado);