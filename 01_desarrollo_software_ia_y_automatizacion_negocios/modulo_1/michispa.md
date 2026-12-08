![Diagrama de flujo](./diagrama_de_flujo_michispa.jpg)

Algoritmo GestionReservaMichiSpa

    // 1. Declaración e Inicialización de Variables
    Definir nombreCliente, servicioSeleccionado, fechaTurno, horaTurno, codigoCupon Como Texto
    Definir precioBase, duracionMinutos, descuento, precioFinal, cupoDisponible Como Numero
    Definir esClienteVIP, turnoConfirmado Como Booleano

    cupoDisponible <- 1
    esClienteVIP <- Falso
    turnoConfirmado <- Falso

    // 2. Captura de Datos de Entrada
    Escribir "=== MICHI SPA - RESERVA DE TURNOS ==="

    Escribir "Ingrese su nombre y apellido:"
    Leer nombreCliente

    Escribir "Seleccione el servicio deseado:"
    Leer servicioSeleccionado

    Escribir "Ingrese la fecha deseada (YYYY-MM-DD):"
    Leer fechaTurno

    Escribir "Ingrese la hora deseada (HH:MM):"
    Leer horaTurno

    Escribir "Ingrese código de cupón (o presione Enter para omitir):"
    Leer codigoCupon

    // 3. Validación de Disponibilidad
    Si cupoDisponible > 0 Entonces

        Escribir "Verificando disponibilidad... ¡Cupo disponible!"

        // 4. Asignación de Precio y Duración según el Servicio
        Si servicioSeleccionado == "Baño Seco y Cepillado Anti-Pelos" Entonces

            precioBase <- 16000
            duracionMinutos <- 45

        Sino

            precioBase <- 12000
            duracionMinutos <- 30

        FinSi

        // 5. Evaluación de Descuento
        Si (codigoCupon == "PROMO20") O (esClienteVIP == Verdadero) Entonces

            descuento <- precioBase * 0.20
            Escribir "¡Se ha aplicado un 20% de descuento!"

        Sino

            descuento <- 0

        FinSi

        precioFinal <- precioBase - descuento

        // 6. Confirmación y Registro de la Reserva
        turnoConfirmado <- Verdadero

        Registrar reserva en el sistema

        Escribir "=========================================="
        Escribir "¡RESERVA CONFIRMADA CON ÉXITO!"
        Escribir "Cliente: ", nombreCliente
        Escribir "Servicio: ", servicioSeleccionado
        Escribir "Fecha y Hora: ", fechaTurno, " a las ", horaTurno
        Escribir "Duración: ", duracionMinutos, " minutos"
        Escribir "Monto Final a Pagar: $", precioFinal
        Escribir "=========================================="

    Sino

        // 7. Rechazo por falta de disponibilidad
        Escribir "Horario no disponible. Seleccione otra fecha"

    FinSi

FinAlgoritmo
