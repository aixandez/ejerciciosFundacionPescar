/*

CONSIGNA: Abre un editor de texto y redacta la instrucción que le enviarás a la Inteligencia Artificial.
El prompt debe basarse estrictamente en la temática de tu plataforma (peluquería, canchas de fútbol, consultorio médico, barbería, etc.)
e incluir los 4 bloques obligatorios: Pedir el código, contexto de datos de entrada, reglas lógicas de negocio y restricciones técnicas.

En mi caso, escribí el prompt y decidí utilizar GitHub Copilot para generar el código.

Prompt utilizado: 
Rol y objetivo:
Trabajá como un desarrollador JavaScript enfocado en lógica de negocio y flujos de atención. Generá el código base para el archivo principal (app.js) de mi sistema de reservas y cobros MICHI SPA, el cual tengo almacenado en las carpetas "Modulo_1" y "Modulo_2".

1. Datos iniciales y simulación de operación:
- Definí una constante con el nombre del establecimiento.
- Creá variables con let que representen una operación actual en mostrador (nombre del cliente, opción elegida, monto abonado y demás datos necesarios).
- Definí constantes con los valores vigentes de cada servicio o turno disponible.

2. Lógica de decisión y validación de pago:
- Evaluá la selección del usuario usando estructuras if, else if y else.
- Comprobá si el importe entregado alcanza para cubrir el precio correspondiente.
- Cuando el monto sea suficiente: calculá el cambio a devolver e imprimí un resumen de reserva confirmada en la consola.
- Cuando el monto sea insuficiente: informá en consola o mediante alerta el importe exacto que resta pagar.
- Cuando la opción ingresada no figure entre las disponibles: mostrá un mensaje de error en el bloque else final.

3. Criterios técnicos y estilo:
- Entregá solo JavaScript estándar (vanilla JS), ordenado y fácil de leer.
- Usá nomenclatura camelCase en variables y constantes, agregá comentarios breves donde aporte claridad y evitá recursos avanzados (como clases, async/await, librerías externas o métodos complejos) que no correspondan a programación básica.

*/
const nombreEstablecimiento = "Michi Spa";

const precioBanoSeco = 16000;
const precioCorteHigienico = 12000;
const duracionBanoSeco = 45;
const duracionCorteHigienico = 30;

let nombreCliente = "Sofía Benítez";
let telefonoCliente = "+5491133445566";
let servicioSeleccionado = "Baño Seco y Cepillado Anti-Pelos";
let fechaTurno = "2026-12-10";
let horaTurno = "16:30";
let montoAbonado = 18000;
let precioServicio = 0;
let duracionMinutos = 0;
let turnoConfirmado = false;

console.log(`=== ${nombreEstablecimiento} | Reserva en mostrador ===`);

if (servicioSeleccionado === "Baño Seco y Cepillado Anti-Pelos") {
  precioServicio = precioBanoSeco;
  duracionMinutos = duracionBanoSeco;
} else if (
  servicioSeleccionado ===
  "Corte Higiénico con Recorte de Uñas y Limpieza Ocular/Auricular"
) {
  precioServicio = precioCorteHigienico;
  duracionMinutos = duracionCorteHigienico;
} else {
  console.log(`Error: el servicio "${servicioSeleccionado}" no está disponible.`);
}

if (precioServicio > 0) {
  if (montoAbonado >= precioServicio) {
    const cambio = montoAbonado - precioServicio;
    turnoConfirmado = true;

    console.log(`Reserva confirmada: ${turnoConfirmado}`);
    console.log(`Cliente: ${nombreCliente}`);
    console.log(`Teléfono: ${telefonoCliente}`);
    console.log(`Servicio: ${servicioSeleccionado}`);
    console.log(`Fecha y hora: ${fechaTurno} a las ${horaTurno}`);
    console.log(`Duración: ${duracionMinutos} minutos`);
    console.log(`Total: $${precioServicio}`);
    console.log(`Abonado: $${montoAbonado}`);
    console.log(`Cambio: $${cambio}`);
  } else {
    const importeRestante = precioServicio - montoAbonado;
    console.log(`Pago insuficiente. Restan $${importeRestante} por pagar.`);
  }
}
