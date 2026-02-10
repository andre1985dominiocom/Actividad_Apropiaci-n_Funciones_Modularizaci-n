// 4. Crea un pequeño programa que calcule el valor total de una compra.
// Debes usar al menos tres funciones:
// Una función para calcular el subtotal (cantidad × precio).
// Otra función para calcular el IVA (19%).
// Una tercera función que retorne el total a pagar.
// Usa retornos de valor y combina los resultados entre funciones.

// Importación de la función calcularTotal desde el archivo total.js
import { calcularTotal } from './total.js';

// Definición de la cantidad y el precio por unidad
const cantidad = 5; // Cantidad de productos
const precio = 25000; // Precio por unidad

// Cálcular el total a pagar utilizando la función calcularTotal
const totalPagar = calcularTotal(cantidad, precio);
console.log(`El total a pagar es: ${totalPagar}`);