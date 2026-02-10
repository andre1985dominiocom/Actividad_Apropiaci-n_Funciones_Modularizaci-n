// Exportación de la función calcularPromedio para que pueda ser utilizada en otros archivos
// Función que recibe tres notas, calcula el promedio y retorna un mensaje indicando si el estudiante aprobó o reprobó
export function calcularPromedio(nota1, nota2, nota3) {
    const promedio = (nota1 + nota2 + nota3) / 3;
    if (promedio >= 3.0) {
        return 'El promedio es ' + promedio.toFixed(2) + '. ¡Aprobaste!';
    } else {
        return 'El promedio es ' + promedio.toFixed(2) + '. Reprobaste.';
    }
}