// Importación de las funciones calcularSubtotal e calcularIva desde sus respectivos archivos
import { calcularSubtotal } from './subtotal.js';
import { calcularIva } from './impuesto.js';

// Exportación de la función calcularTotal desde el archivo total.js
export function calcularTotal(cantidad, precio) {
    const subtotal = calcularSubtotal(cantidad, precio); // Calcular el subtotal
    const iva = calcularIva(subtotal); // Calcular el IVA basado en el subtotal
    return subtotal + iva; // Retorna el total a pagar sumando el subtotal y el IVA
}