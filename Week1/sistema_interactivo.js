// Entrada de datos del usuario
// Se solicita nombre y edad usando prompt()

const nombre = prompt("¿Cuál es tu nombre?");
const edadInput = prompt("¿Cuántos años tienes?");

//  Validación de la edad
// Se verifica que el valor ingresado sea un número válido

 
const edad = Number(edadInput);
 
if (isNaN(edad)) {
  console.error("Error: Por favor, ingresa una edad válida en números.");
} else {
    if (edad < 18) {
    // Mensaje para menores de 18 años
    alert(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`);
    console.log(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`);
  } else {
    // Mensaje para mayores o iguales a 18 años
    alert(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`);
    console.log(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`);
  }
}
