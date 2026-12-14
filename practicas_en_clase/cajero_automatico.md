# Objetivo

Diseñar el algoritmo y redactar el pseudocódigo correspondiente para simular una extracción de efectivo en un cajero automático.

## Sintaxis de referencia

- `INICIO / FIN`
- `DEFINIR` — Declaración de variables (saldo, pin, monto).
- `LEER` — Ingreso de datos por parte del usuario.
- `MOSTRAR` — Salida de mensajes en pantalla.
- `SI ... ENTONCES ... SINO ... FIN SI` — Estructuras condicionales.
- `MIENTRAS ... HACER ... FIN MIENTRAS` — Estructuras repetitivas.

## Requerimientos obligatorios

1. Definir un PIN correcto preestablecido (por ejemplo, 7777) y un saldo inicial de $100.000.
2. Solicitar el PIN al usuario. En caso de ser incorrecto, informar el error y finalizar la ejecución.
3. Si el PIN es válido, solicitar el monto a retirar.
4. Verificar que el importe ingresado sea válido y que exista saldo suficiente para realizar la operación.
5. Si la validación resulta exitosa, descontar el monto e informar el saldo restante. En caso contrario, indicar el motivo específico del rechazo.

---

INICIO

    DEFINIR pinCorrecto, pinIngresado como entero
    DEFINIR saldo, monto como float

    pinCorrecto <- 7777
    saldo <- 100000
    monto <- 0

    MOSTRAR "Bienvenido al cajero automático"
    MOSTRAR "Ingrese el pin para empezar"
    LEER pinIngresado

    SI pinIngresado != pinCorrecto ENTONCES
        MOSTRAR "PIN ingresado no válido, no se podrá seguir con la operación."
    SINO

        MIENTRAS monto != -1 HACER

            MOSTRAR "Ingrese el monto que quiera retirar (-1 para finalizar operación) [Saldo disponible: " + saldo + "]"
            LEER monto

            SI monto == -1 ENTONCES
                MOSTRAR "Gracias por operar con nosotros"

            SINO
                SI monto <= 0 ENTONCES
                    MOSTRAR "Monto inválido, ingrese un importe mayor a cero."

                SINO
                    SI monto > saldo ENTONCES
                        MOSTRAR "Saldo insuficiente para realizar la operación."

                    SINO
                        saldo <- saldo - monto
                        MOSTRAR "Retiro exitoso. Nuevo saldo: " + saldo
                    FIN SI
                FIN SI
            FIN SI

        FIN MIENTRAS

    FIN SI

FIN