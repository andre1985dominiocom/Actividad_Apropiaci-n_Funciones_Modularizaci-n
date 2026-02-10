// Exportación de la función contarDivisores de un número
export function contarDivisores(numero) {
    let contador = 0;
    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            contador++;
        }
    }
    return contador;
}