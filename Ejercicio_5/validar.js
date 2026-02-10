// Exportación de la función para validar si un número es primo
export function esNumeroPrimo(numero) {
    if (numero <= 1) return false; // Los números menores o iguales a 1 no son primos
    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i === 0) {
            return false; // Encontró un divisor, no es primo
        }
    }
    return true; // No encontró divisores, es primo
}