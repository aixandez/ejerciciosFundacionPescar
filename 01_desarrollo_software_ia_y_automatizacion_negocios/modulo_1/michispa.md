Definición del producto y modelo de negocio

Nombre de la plataforma: Michi Spa
Sector/Rubro: Peluquería / Estética para gatos
Propuesta de valor: Permite a los tutores de gatos reservar turnos de estética y cuidado en un entorno exclusivo libre de perros, visualizando horarios disponibles en tiempo real sin demoras por mensajería. Automatiza el bloqueo de agenda según la duración de cada servicio y aplica beneficios promocionales de forma inmediata.


Cliente ideal: Tutores de gatos de 20 a 45 años que priorizan el bienestar animal y buscan un servicio tranquilo y sin estrés para sus mascotas, gestionando sus turnos desde el teléfono móvil fuera del horario comercial. 
Necesidad principal: Confirmación rápida de disponibilidad horaria, certeza sobre el tiempo que durará la atención para evitar esperas innecesarias al gato y transparencia en el costo final.

Catálogo inicial de servicios: 
Servicio 1: Baño Seco y Cepillado Anti-Pelos | Duración aproximada: 45 minutos | Valor base: $16000
Servicio 2: Corte Higiénico con Recorte de Uñas y Limpieza Ocular/Auricular | Duración aproximada: 30 minutos | Valor base: $12000

Diccionario de datos y variables del sistema: nombre, tipo, valor y descripción.

nombreCliente, Texto (String), "Sofía Benítez", Nombre y apellido ingresado por el tutor en el formulario de reserva.
telefonoCliente, Texto (String), "+5491133445566", Número de contacto para enviar la confirmación del turno y recordatorios.
servicioSeleccionado, Texto (String), "Baño Seco y Cepillado Anti-Pelos", Servicio elegido del catálogo del spa felino.
precioBase, Número (Number), 16000, Monto base del servicio seleccionado antes de aplicar descuentos.
duracionMinutos, Número (Number), 45, Tiempo estimado de atención necesario para bloquear la agenda.
fechaTurno, Texto / Fecha (Date), "2026-12-10", Fecha solicitada para realizar el turno.
horaTurno, Texto / Hora (String), "16:30", Horario exacto de inicio solicitado para el servicio.
codigoCupon, Texto (String), "PROMO20", Código promocional ingresado por el usuario (opcional).
esClienteVIP, Booleano (Boolean), true, Indica si el cliente cuenta con beneficio por visitas frecuentes.
turnoConfirmado, Booleano (Boolean), false, Estado final que indica si la reserva quedó confirmada y registrada.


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