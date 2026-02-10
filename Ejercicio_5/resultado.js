// Exportación de la función para mostrar el resultado final
export function mostrarResultado(numero, esPrimo) {
    if (esPrimo) {
        console.log(`El número ${numero} es primo.`);
    } else {
        console.log(`El número ${numero} no es primo.`);
    }
}