// ---- TASK 2: seleccion de elementos del DOM ----

// selecciona el input por su id
const inputNota = document.getElementById("inputNota");

// selecciona el boton por su id
const btnAgregar = document.getElementById("btnAgregar");

// selecciona la lista usando querySelector
const listaNotas = document.querySelector("#listaNotas");

// confirma en consola que los elementos existen
console.log("input:", inputNota);
console.log("boton:", btnAgregar);
console.log("lista:", listaNotas);


// ---- TASK 5: arreglo en memoria para guardar las notas ----

// intenta cargar las notas guardadas del localStorage, si no hay devuelve un arreglo vacio
let notas = JSON.parse(localStorage.getItem("notas")) || [];

// muestra cuantas notas se cargaron al iniciar
console.log("notas cargadas al iniciar:", notas.length);


// ---- TASK 5: funcion para guardar el arreglo en localStorage ----

// convierte el arreglo a texto y lo guarda en el navegador
const guardarEnStorage = () => {
  localStorage.setItem("notas", JSON.stringify(notas));
  console.log("notas guardadas en localStorage:", notas);
};


// ---- TASK 4: funcion para eliminar una nota del DOM ----

const eliminarNota = (li, texto) => {
  // remueve el elemento li de la lista
  listaNotas.removeChild(li);

  // elimina el texto del arreglo en memoria
  notas = notas.filter(n => n !== texto);

  // guarda el arreglo actualizado
  guardarEnStorage();

  console.log("nota eliminada:", texto);
};


// ---- TASK 3: funcion para crear y agregar una nota al DOM ----

const agregarNota = (texto) => {
  // crea un elemento li
  const li = document.createElement("li");

  // le pone el texto de la nota
  li.textContent = texto;

  // crea el boton de eliminar
  const btnEliminar = document.createElement("button");

  // le pone el texto al boton
  btnEliminar.textContent = "Eliminar";

  // cuando se hace click en eliminar, llama a la funcion eliminarNota
  btnEliminar.onclick = () => eliminarNota(li, texto);

  // agrega el boton dentro del li
  li.appendChild(btnEliminar);

  // agrega el li a la lista del DOM
  listaNotas.appendChild(li);

  console.log("nota agregada al DOM:", texto);
};


// ---- TASK 5: renderizar notas guardadas al cargar la pagina ----

// recorre el arreglo cargado del localStorage y muestra cada nota
notas.forEach(texto => agregarNota(texto));


// ---- TASK 3: evento del boton Agregar ----

btnAgregar.onclick = () => {
  // lee el valor del input y le quita espacios al inicio y al final
  const texto = inputNota.value.trim();

  // valida que el input no este vacio
  if (texto === "") {
    console.log("el input esta vacio, no se agrego nada");
    return;
  }

  // agrega la nota al DOM
  agregarNota(texto);

  // guarda el texto en el arreglo
  notas.push(texto);

  // actualiza el localStorage
  guardarEnStorage();

  // limpia el input
  inputNota.value = "";

  // vuelve a enfocar el input para escribir otra nota rapido
  inputNota.focus();
};


// ---- NOTAS ----
// que es document.getElementById(): busca y devuelve un elemento del HTML usando su atributo id. devuelve null si no lo encuentra

// que es document.querySelector(): busca y devuelve el PRIMER elemento que coincida con un selector CSS. puede recibir '#id', '.clase' o la etiqueta directa

// que es document.createElement(): crea un nuevo elemento HTML en memoria, pero aun no lo pone en la pagina. hay que insertarlo con appendChild u otro metodo

// que es appendChild(): inserta un elemento como el ultimo hijo dentro de otro elemento del DOM

// que es removeChild(): elimina un elemento hijo del DOM. hay que llamarlo desde el padre pasandole el hijo que se quiere borrar

// que es textContent: propiedad que permite leer o cambiar el texto visible de un elemento HTML

// que es localStorage.setItem(): guarda un dato en el navegador con una clave y un valor. los datos persisten aunque se recargue o cierre la pagina

// que es localStorage.getItem(): recupera un dato guardado en el navegador usando su clave. devuelve null si no existe

// que es JSON.stringify(): convierte un objeto o arreglo de JavaScript a una cadena de texto en formato JSON para poder guardarlo

// que es JSON.parse(): convierte una cadena de texto en formato JSON de vuelta a un objeto o arreglo de JavaScript

// que es trim(): metodo de string que elimina los espacios en blanco al inicio y al final del texto

// que es filter(): crea un nuevo arreglo con solo los elementos que cumplen una condicion. no modifica el arreglo original

// que es forEach(): recorre cada elemento de un arreglo y ejecuta una funcion para cada uno

// que es push(): agrega un elemento al final de un arreglo y devuelve la nueva longitud del mismo
