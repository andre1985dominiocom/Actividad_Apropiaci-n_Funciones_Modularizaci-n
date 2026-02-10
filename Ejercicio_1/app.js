// 1. Crea una función llamada saludoPersonalizado que reciba
// un nombre como parámetro y retorne un mensaje de bienvenida.

// Importación de la función saludoPersonalizado desde el archivo saludos.js
import { saludoPersonalizado } from './saludos.js';

// Creación de una variable con el nombre del usuario y llamada a la función para obtener el mensaje de bienvenida
const nombreUsuario = 'Juan';
const mensajeBienvenida = saludoPersonalizado(nombreUsuario);
console.log(mensajeBienvenida);