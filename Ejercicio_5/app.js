// 5. Diseña un algoritmo que permita determinar si un número es primo, usando modularización.
// Divide la solución en varias funciones (por ejemplo: una para validar el número,
// otra para contar divisores y otra para mostrar el resultado final).
// Aplica buenas prácticas de nombrado y claridad en el código.

import { esNumeroPrimo } from './validar.js';
import { mostrarResultado } from './resultado.js';
import { contarDivisores } from './contar.js';
import prompt from 'prompt-sync';

const input = prompt();

// Función principal para ejecutar el algoritmo
function main() {
    const numero = parseInt(input('Ingresar un número entero: '), 10);

    if (isNaN(numero) || numero < 1) {
        console.log('Por favor, ingresar un número entero positivo válido.');
        return;
    }

    const primo = esNumeroPrimo(numero);
    const divisores = contarDivisores(numero);

    console.log(`El número ${numero} tiene ${divisores} divisores.`);
    mostrarResultado(numero, primo);
}

main();