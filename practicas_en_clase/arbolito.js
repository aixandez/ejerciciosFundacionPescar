/*Objetivo
En equipo, programar en JavaScript puro un algoritmo que dibuje un arbolito de Navidad en la consola aplicando todo lo visto en el Módulo 2 (variables, tipos de datos, operadores, condicionales y bucles).

Reglas 
Nada hardcodeado: El código debe arrancar con una variable let altura = 7;. Cuando pase por las salas vamos a cambiar ese número para comprobar que el árbol se dibuja y escala solo.
Validación con condicionales y operadores: Verificar que altura esté dentro de un rango válido (sugiero que sea entre 3 y 20). Si no cumple, mostrar un mensaje de error y no dibujar el árbol.
JS básico (no usen.repeat()): Tanto los espacios como las hojas y el tronco hay que armarlo usando bucles (for y/o while) y concatenando texto paso a paso (linea = linea + "*").
Estructura mínima: Copa simétrica y tronco centrado.

Bonus
Colocar una estrella en la punta.
Repartir adornos (o, @, +) dentro de la copa usando condicionales y el operador módulo (%) sin tapar los bordes.
Hacer un contador de adornos y mostrar un mensaje final distinto según qué tan cargado quedó el árbol.
Sumar detalles creativos: regalos en la base, tronco con altura variable o un mensaje festivo. */

let altura = 8;
let esValido = true;

if (altura < 3 || altura > 20) {
  esValido = false;
  console.log("Error: la altura debe estar entre 3 y 20.");
}

if (esValido === true) {
  let adornos = 0;

  let estrella = "";
  for (let i = 1; i <= altura - 1; i++) {
    estrella = estrella + " ";
  }
  console.log(estrella + "★");

  for (let fila = 1; fila <= altura; fila++) {
    let linea = "";

    for (let i = 1; i <= altura - fila; i++) {
      linea = linea + " ";
    }

    let ancho = 2 * fila - 1;
    for (let j = 1; j <= ancho; j++) {

      if (j === 1 || j === ancho) {
        linea = linea + "*";
      } else if ((fila + j) % 4 === 0) {
        if (adornos % 3 === 0) {
          linea = linea + "o";
        } else if (adornos % 3 === 1) {
          linea = linea + "@";
        } else {
          linea = linea + "+";
        }
        adornos = adornos + 1;
      } else {
        linea = linea + "*";
      }
    }

    console.log(linea);
  }

  let alturaTronco = 2;
  if (altura >= 10) {
    alturaTronco = 3;
  }
  if (altura >= 15) {
    alturaTronco = 4;
  }

  for (let t = 1; t <= alturaTronco; t++) {
    let tronco = "";
    for (let i = 1; i <= altura - 2; i++) {
      tronco = tronco + " ";
    }
    tronco = tronco + "|||";
    console.log(tronco);
  }

  let anchoBase = 2 * altura - 1;
  let regalos = "";
  for (let j = 1; j <= anchoBase; j++) {
    if (j === 1 || j === anchoBase - 1) {
      regalos = regalos + "[";
    } else if (j === 2 || j === anchoBase) {
      regalos = regalos + "]";
    } else {
      regalos = regalos + " ";
    }
  }
  console.log(regalos);

  console.log("");
  console.log("Adornos colocados: " + adornos);

  if (adornos < 5) {
    console.log("Arbolito sencillo: agregale más adornos :(");
  } else if (adornos < 15) {
    console.log("Arbolito bien decorado");
  } else {
    console.log("Arbolito súper cargado");
  }

  console.log("¡Felices Fiestas! <3");
}
