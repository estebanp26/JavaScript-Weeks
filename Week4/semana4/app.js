// ---- TASK 1: seleccion de elementos del DOM ----

// selecciona el input del nombre
const inputNombre = document.getElementById("inputNombre");

// selecciona el input del precio
const inputPrecio = document.getElementById("inputPrecio");

// selecciona el boton de agregar
const btnAgregar = document.getElementById("btnAgregar");

// selecciona el boton de sincronizar
const btnSincronizar = document.getElementById("btnSincronizar");

// selecciona el parrafo de mensajes
const mensaje = document.querySelector("#mensaje");

// selecciona la lista de pokemons
const listaPokemon = document.querySelector("#listaPokemon");

// confirma en consola que los elementos existen
console.log("inputs y botones cargados:", inputNombre, inputPrecio, btnAgregar, btnSincronizar);


// ---- TASK 4: arreglo global para guardar los pokemons ----

// carga los pokemons guardados del localStorage, si no hay devuelve arreglo vacio
let pokemons = JSON.parse(localStorage.getItem("pokemons")) || [];

// muestra cuantos pokemons habia guardados
console.log("pokemons cargados del localStorage:", pokemons.length);


// ---- TASK 4: funcion para guardar en localStorage ----

const guardarEnStorage = () => {
  localStorage.setItem("pokemons", JSON.stringify(pokemons));
  console.log("pokemons guardados en localStorage:", pokemons);
};


// ---- TASK 2: funcion para mostrar mensaje en pantalla ----

const mostrarMensaje = (texto) => {
  mensaje.textContent = texto;
};


// ---- TASK 3: funcion para eliminar un pokemon del DOM ----

const eliminarPokemon = (li, id) => {
  // remueve el li de la lista
  listaPokemon.removeChild(li);

  // elimina el pokemon del arreglo usando su id
  pokemons = pokemons.filter(p => p.id !== id);

  // actualiza el localStorage
  guardarEnStorage();

  console.log("pokemon eliminado con id:", id);
  mostrarMensaje("Pokemon eliminado correctamente.");
};


// ---- TASK 3: funcion para crear y agregar un pokemon al DOM ----

const agregarAlDOM = (pokemon) => {
  // crea el elemento li
  const li = document.createElement("li");

  // le pone el texto con el nombre y precio
  li.textContent = `${pokemon.nombre} - $${pokemon.precio}`;

  // crea el boton eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";

  // al hacer click llama a eliminarPokemon
  btnEliminar.onclick = () => eliminarPokemon(li, pokemon.id);

  // agrega el boton dentro del li
  li.appendChild(btnEliminar);

  // agrega el li a la lista
  listaPokemon.appendChild(li);
};


// ---- TASK 4: renderizar pokemons guardados al cargar la pagina ----

pokemons.forEach(p => agregarAlDOM(p));


// ---- TASK 2 y 3: evento del boton Agregar ----

btnAgregar.onclick = () => {
  // lee los valores de los inputs
  const nombre = inputNombre.value.trim();
  const precio = Number(inputPrecio.value);

  // valida que el nombre no este vacio
  if (nombre === "") {
    mostrarMensaje("El nombre no puede estar vacio.");
    console.log("error: nombre vacio");
    return;
  }

  // valida que el precio sea un numero positivo
  if (!precio || precio <= 0) {
    mostrarMensaje("El precio debe ser un numero mayor a 0.");
    console.log("error: precio invalido");
    return;
  }

  // crea el objeto del nuevo pokemon con un id basado en la fecha actual
  const nuevoPokemon = {
    id: Date.now(),
    nombre: nombre,
    precio: precio
  };

  // agrega al DOM
  agregarAlDOM(nuevoPokemon);

  // agrega al arreglo
  pokemons.push(nuevoPokemon);

  // guarda en localStorage
  guardarEnStorage();

  // muestra mensaje de exito
  mostrarMensaje(`${nombre} agregado correctamente.`);
  console.log("pokemon agregado:", nuevoPokemon);

  // limpia los inputs
  inputNombre.value = "";
  inputPrecio.value = "";
  inputNombre.focus();
};


// ---- TASK 5: funcion para obtener pokemons de la API (GET) ----

const obtenerDeLaAPI = async () => {
  try {
    // hace la peticion GET a la pokeapi publica
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=5");

    // convierte la respuesta a formato JSON
    const datos = await respuesta.json();

    console.log("GET exitoso - pokemons de la API:", datos.results);
    mostrarMensaje("Sincronizacion exitosa. Revisa la consola.");
  } catch (error) {
    // si algo falla, muestra el error
    console.log("error en GET:", error);
    mostrarMensaje("Error al conectar con la API.");
  }
};


// ---- TASK 5: funcion para enviar un pokemon a la API (POST) ----

const enviarALaAPI = async (pokemon) => {
  try {
    // hace la peticion POST con el objeto del pokemon
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokemon)
    });

    // convierte la respuesta a JSON
    const datos = await respuesta.json();

    console.log("POST exitoso - respuesta del servidor:", datos);
  } catch (error) {
    console.log("error en POST:", error);
  }
};


// ---- TASK 5: funcion para actualizar un pokemon en la API (PUT) ----

const actualizarEnAPI = async (pokemon) => {
  try {
    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${pokemon.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokemon)
    });

    const datos = await respuesta.json();
    console.log("PUT exitoso - pokemon actualizado en API:", datos);
  } catch (error) {
    console.log("error en PUT:", error);
  }
};


// ---- TASK 5: funcion para eliminar un pokemon en la API (DELETE) ----

const eliminarEnAPI = async (id) => {
  try {
    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE"
    });

    console.log("DELETE exitoso - status:", respuesta.status);
  } catch (error) {
    console.log("error en DELETE:", error);
  }
};


// ---- TASK 5: evento del boton Sincronizar ----

btnSincronizar.onclick = () => {
  obtenerDeLaAPI();
};


// ---- NOTAS ----
// que es fetch(): funcion que hace peticiones HTTP a un servidor o API. devuelve una promesa con la respuesta del servidor

// que es async/await: forma moderna de manejar promesas. async marca la funcion como asincrona y await pausa la ejecucion hasta que la promesa se resuelva

// que es try/catch: estructura para manejar errores. el codigo dentro de try se ejecuta normalmente, y si algo falla el catch lo captura sin romper la aplicacion

// que es await respuesta.json(): convierte la respuesta HTTP (que llega como texto) a un objeto JavaScript que podemos usar

// que es method POST: tipo de peticion HTTP que envia datos al servidor para crear un nuevo recurso

// que es method PUT: tipo de peticion HTTP que envia datos al servidor para actualizar un recurso existente

// que es method DELETE: tipo de peticion HTTP que le indica al servidor que elimine un recurso

// que es headers: objeto que acompana la peticion HTTP con informacion extra, como el tipo de contenido que se esta enviando

// que es body JSON.stringify(): convierte el objeto JavaScript a texto JSON para enviarlo en el cuerpo de la peticion

// que es Date.now(): devuelve el numero de milisegundos desde el 1 de enero de 1970. se usa como id unico porque nunca se repite

// que es Number(): convierte un valor (como un string del input) a tipo numero para poder hacer operaciones matematicas con el
