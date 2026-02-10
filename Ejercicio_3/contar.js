// Exportación de la función contarHasta para que pueda ser utilizada en otros archivos
// Función que recibe un número y, utilizando un ciclo, imprime todos los números desde 1 hasta el valor recibido
export const contarHasta = (numero) => {
    for (let i = 1; i <= numero; i++) {
        console.log(i);
    }
}