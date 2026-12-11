// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES
// Emprendimiento: Michi Spa
//
// REGLA 1: SI hay cupos disponibles Y la agenda no está bloqueada, ENTONCES
// se autoriza la reserva y se descuenta un cupo. SINO, se rechaza.
//
// REGLA 2: SI el cliente es VIP O ingresa el cupón "PROMO20", ENTONCES se
// aplica un 20% de descuento. SINO, se mantiene el precio base.

// 1. DICCIONARIO DE DATOS
const NOMBRE_NEGOCIO = "Michi Spa";

let nombreCliente = "Sofía Benítez";
let servicioSeleccionado = "Baño Seco y Cepillado Anti-Pelos";
let precioBaseServicio = 0;
let cuposDisponiblesDia = 2;
let esClienteVIP = false;
let codigoCuponIngresado = "";
let agendaBloqueada = false;

// 2. MOTOR DE DECISIONES
function procesarReserva(escenario) {
    console.log(`\n===== ${NOMBRE_NEGOCIO} | ${escenario} =====`);

    // Precio según el servicio
    if (servicioSeleccionado === "Baño Seco y Cepillado Anti-Pelos") {
        precioBaseServicio = 16000;
    } else if (servicioSeleccionado === "Corte Higiénico con Recorte de Uñas y Limpieza Ocular/Auricular") {
        precioBaseServicio = 12000;
    } else {
        console.log(`[ERROR] Servicio no válido: ${servicioSeleccionado}`);
        return;
    }

    // Regla 1: disponibilidad
    if (cuposDisponiblesDia > 0 && !agendaBloqueada) {
        cuposDisponiblesDia--;

        // Regla 2: descuento
        let descuento = 0;
        if (esClienteVIP || codigoCuponIngresado === "PROMO20") {
            descuento = precioBaseServicio * 0.20;
        }
        const precioFinal = precioBaseServicio - descuento;

        console.log(`[RESERVA CONFIRMADA]
Cliente: ${nombreCliente}
Servicio: ${servicioSeleccionado}
Precio base: $${precioBaseServicio}
Descuento: $${descuento}
Total a pagar: $${precioFinal}
Cupos restantes: ${cuposDisponiblesDia}`);
    } else {
        console.log(`[RECHAZADO] No hay disponibilidad para ${nombreCliente}.`);
    }
}

// 3. ESCENARIOS DE PRUEBA
// A: cliente estándar con cupo
esClienteVIP = false;
codigoCuponIngresado = "";
cuposDisponiblesDia = 2;
procesarReserva("Escenario A");

// B: cliente VIP con descuento
esClienteVIP = true;
codigoCuponIngresado = "PROMO20";
cuposDisponiblesDia = 5;
procesarReserva("Escenario B");

// C: sin disponibilidad
cuposDisponiblesDia = 0;
procesarReserva("Escenario C");