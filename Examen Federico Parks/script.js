
// 1. DICCIONARIO

let diccionario = [
    {
        palabra: "peregrino",
        definicion: "Persona que anda o viaja por tierras extrañas que presentan dificultades."
    },
    {
        palabra: "berenjena",
        definicion: "Planta de fruto comestible, generalmente anual, del género Solanum dentro de la familia de las solanáceas."
    },
    {
        palabra: "bucle",
        definicion: "Secuencia de instrucciones de código que se ejecuta repetidas veces. Curva en forma de rizo que se forma en determinadas cosas."
    },
    {
        palabra: "estetoscopio",
        definicion: "Instrumento médico que sirve para explorar los sonidos producidos por los órganos de las cavidades del pecho y del abdomen."
    },
    {
        palabra: "recoleccion",
        definicion: "Acción o actividad de recolectar los frutos de la tierra. Conjunto de frutos recolectados."
    }
];

let boton = document.querySelector("button");

boton.addEventListener("click", buscarDefinicion);

function buscarDefinicion() {

    let palabraIngresada = document.getElementById("palabra").value.toLowerCase().trim();

    let resultado = diccionario.find(function(elemento) {
        return elemento.palabra === palabraIngresada;
    });

    if (resultado) {
        document.getElementById("recuadroCeleste").textContent = resultado.definicion;
    } else {
        document.getElementById("recuadroCeleste").textContent = "Lo sentimos, nuestro diccionario no dispone de esta definición por el momento.";
    }
}


// 2. COMPRANDO MUEBLES

let cantidad = 0;
let total = 0;

let botonComprar = document.querySelector(".card button");
let botonSacar = document.getElementById("sacarItem");
let contador = document.querySelector(".circulo");
let recuadroTotal = document.querySelector(".total p");

let precioProducto = Number(document.querySelector(".card p span").textContent);

function comprarProducto() {

    cantidad++;

    total = total + precioProducto;

    contador.textContent = cantidad;

    recuadroTotal.textContent = "TOTAL: $" + total;
}

function sacarProducto() {

    if (cantidad > 0) {

        cantidad--;

        total = total - precioProducto;

        contador.textContent = cantidad;

        recuadroTotal.textContent = "TOTAL: $" + total;

    } else {

        alert("No hay productos en el carrito");
    }
}

botonComprar.addEventListener("click", comprarProducto);

botonSacar.addEventListener("click", sacarProducto);


// 3. SUMANDO PRODUCTOS AL STOCK

let usuarioAdministrador = "Cosme Fulanito";
let passwordAdministrador = "Admin123";

let productos = [
    {
        nombre: "remera",
        precio: 2500,
        stock: 40
    },
    {
        nombre: "buzo",
        precio: 5750,
        stock: 32
    }
];

function agregarProducto() {

    let usuario = prompt("Ingrese el nombre de usuario:");

    let password = prompt("Ingrese la contraseña:");

    if (usuario === usuarioAdministrador && password === passwordAdministrador) {

        alert("Bienvenido administrador");

        let nombreProducto = prompt("Ingrese el nombre del producto:");

        if (nombreProducto === null || nombreProducto.trim() === "") {
            alert("Nombre de producto inválido");
            return;
        }

        let precio = Number(prompt("Ingrese el precio del producto:"));

        if (!Number.isFinite(precio) || precio <= 0) {
            alert("El precio ingresado no es válido");
            return;
        }

        let stock = Number(prompt("Ingrese la cantidad de stock:"));

        if (!Number.isInteger(stock) || stock < 0) {
            alert("El stock ingresado no es válido");
            return;
        }

        let nuevoProducto = {
            nombre: nombreProducto,
            precio: precio,
            stock: stock
        };

        productos.push(nuevoProducto);

        alert("Producto agregado correctamente");

        console.log(productos);

    } else {

        alert("Usuario o contraseña incorrectos");
    }
}

window.agregarProducto = agregarProducto;


// 4. JUGANDO CON LA CANCIÓN

let cancion = ["mi", "barba", "tiene", "tres", "pelos"];

let inputCancion = document.getElementById("inputCancion");

let seccion = inputCancion.closest("section");

let botonsacar = seccion.querySelector("button");

let formulario = inputCancion.closest("form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
});

let frase = document.createElement("p");

seccion.appendChild(frase);

function mostrarCancion() {
    frase.textContent = cancion.join(" ");
}

mostrarCancion();

botonsacar.addEventListener("click", function() {

    let palabra = inputCancion.value.trim();

    if (palabra === "") {
        alert("Ingrese una palabra");
        return;
    }

    let posicion = cancion.indexOf(palabra);

    if (posicion !== -1) {

        cancion.splice(posicion, 1);

        mostrarCancion();

        inputCancion.value = "";

    } else {
        alert("La palabra no se encuentra en la canción");
    }

});

// 5 - DIA Y NOCHE

let noche = document.querySelector(".noche");
let tema = document.querySelector(".tema");

// Configuración del área
tema.style.width = "80%";
tema.style.minHeight = "250px";
tema.style.position = "relative";

// Creación de la imagen
let murcielago = document.createElement("img");

murcielago.src = "./imagenes/murcielago.png";
murcielago.alt = "Murciélago";

// Estilos de la imagen
murcielago.style.width = "150px";
murcielago.style.position = "absolute";
murcielago.style.top = "50px";
murcielago.style.left = "50%";
murcielago.style.transform = "translateX(-50%)";
murcielago.style.display = "none";

// Agregar imagen al contenedor
tema.appendChild(murcielago);

// Evento mouseenter
noche.addEventListener("mouseenter", function() {
    tema.style.backgroundColor = "darkblue";
    murcielago.style.display = "block";
});

// Evento mouseleave
noche.addEventListener("mouseleave", function() {
    tema.style.backgroundColor = "";
    murcielago.style.display = "none";
});

// 6 - GESTION DE TURNOS PARA CONSULTORIO MEDICO

const turnos = [
  { paciente: "Ana", especialidad: "Cardiologia", dia: "Lunes", hora: "10:00" },
  { paciente: "Luis", especialidad: "Pediatria", dia: "Martes", hora: "09:30" },
  { paciente: "Marta", especialidad: "Cardiologia", dia: "Viernes", hora: "15:00" },
  { paciente: "Pedro", especialidad: "Dermatologia", dia: "Jueves", hora: "11:00" },
];

const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

// 1) Filtrar turnos por especialidad
function filtrarporespecialidad(especialidad) {
  const resultado = turnos.filter((turno) => turno.especialidad === especialidad);

  if (resultado.length === 0) {
    return "No se poseen turnos agendados para la especialidad solicitada";
  }
  return resultado;
}

// 2) Obtener el turno más próximo según el día actual
function obtenerproximoturno(diaActual) {
  const indiceHoy = dias.indexOf(diaActual);

  let proximo = null;
  let menorDistancia = 8;

  for (const turno of turnos) {
    // Cantidad de días que faltan (si es hoy mismo, cuenta como 0)
    const distancia = (dias.indexOf(turno.dia) - indiceHoy + 7) % 7;

    if (distancia < menorDistancia) {
      menorDistancia = distancia;
      proximo = turno;
    }
  }
  return proximo;
}

// Pruebas
console.log(filtrarporespecialidad("Cardiologia"));
console.log(filtrarporespecialidad("Neurologia")); // mensaje de "no hay turnos"
console.log(obtenerproximoturno("Viernes"));

// 7 - CONFIRMAR CONTRASEÑA 

const inputPass1 = document.getElementById("pass1");
const inputPass2 = document.getElementById("pass2");
const formularioPass = inputPass1.closest("form");

const simbolosPermitidos = ["!", "$", "*"];

formularioPass.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const contrasena = inputPass1.value;
  const confirmacion = inputPass2.value;

  // 1) Mínimo 9 caracteres
  if (contrasena.length < 9) {
    alert("La contraseña debe tener 9 caracteres o más");
    return;
  }

  // 2) símbolos: ! $ *
  const tieneSimbolo = simbolosPermitidos.some((simbolo) =>
    contrasena.includes(simbolo)
  );

  if (!tieneSimbolo) {
    alert('La contraseña debe contener al menos uno de estos símbolos: "!", "$", "*"');
    return;
  }

  // 3) Las dos contraseñas deben coincidir
  if (contrasena !== confirmacion) {
    alert("Las contraseñas no coinciden");
    return;
  }

  alert("¡Contraseña confirmada correctamente!");
});


// 8 - TALLER MECANICO

// Lista de vehículos
const vehiculos = [];

// Agregar vehículo
function agregarVehiculo(marca, año, titular) {

    if (marca === undefined || año === undefined || titular === undefined) {
        return "No podemos agregar el vehículo ya que falta completar un dato";
    }

    const vehiculo = {
        marca: marca,
        año: año,
        titular: titular,
        reparado: false
    };

    vehiculos.push(vehiculo);

    return "Vehículo agregado correctamente";
}

// Pruebas
console.log(agregarVehiculo("Toyota", 2018, "Juan"));
console.log(agregarVehiculo("Ford", 2020, "Maria"));
console.log(agregarVehiculo("Fiat", 2015, undefined));

// Mostrar lista de vehículos
console.log(vehiculos);

// 9 - MODIFICANDO PRODUCTOS

const productostienda = [
  { nombre: "agenda 2026", precio: 35000, stock: 100 },
  { nombre: "cartuchera", precio: 11400, stock: 22 },
  { nombre: "pluma", precio: 30000, stock: 3 },
  { nombre: "crayones jumbo", precio: 4600, stock: 47 },
  { nombre: "cuaderno a4", precio: 8100, stock: 111 },
];

function sacarstock(nombreProducto, cantidad) {

  const producto = productostienda.find(
    (item) => item.nombre === nombreProducto
  );

  
  if (producto === undefined) {
    return "El producto " + nombreProducto + " no existe";
  }


  if (cantidad > producto.stock) {
    return "No hay stock suficiente de " + nombreProducto;
  }

  // Modificar el stock
  producto.stock = producto.stock - cantidad;


  if (producto.stock === 0) {
    return "Nos quedamos sin el producto " + producto.nombre + ", reponer!";
  }
  return "Cantidad restante del producto " + producto.nombre + ": " + producto.stock;
}

// Pruebas
console.log(sacarstock("pluma", 1)); // Cantidad restante del producto pluma: 2
console.log(sacarstock("cartuchera", 22)); // Nos quedamos sin el producto cartuchera, reponer!
console.log(sacarstock("lapiz", 5)); // El producto lapiz no existe


// 10 - VETERINARIA

const pacientes = [
    {
        nombre: "Pepito",
        edad: 2,
        tipo: "perro",
        veterinario: "Julia"
    },
    {
        nombre: "Merlin",
        edad: 10,
        tipo: "gato",
        veterinario: "Marcos"
    },
    {
        nombre: "Pipo",
        edad: 12,
        tipo: "hamster",
        veterinario: "Julia"
    },
    {
        nombre: "Ara",
        edad: 4,
        tipo: "perro",
        veterinario: "Luciano"
    },
    {
        nombre: "Berlin",
        edad: 8,
        tipo: "gato",
        veterinario: "Nora"
    },
    {
        nombre: "Nino",
        edad: 3,
        tipo: "perro",
        veterinario: "Marcos"
    }
];

// Buscar paciente
function buscarPaciente(paciente, veterinario) {

    const resultado = pacientes.find(function(item) {
        return item.nombre === paciente;
    });

    if (!resultado) {
        return "No se encuentra el paciente " + paciente + " entre los pacientes de la veterinaria";
    }

    if (resultado.veterinario !== veterinario) {
        return "El paciente " + paciente + " no esta asignado entre los pacientes de " + veterinario;
    }

    return resultado;
}

// Pruebas en consola
console.log(buscarPaciente("Nino", "Julia"));

console.log(buscarPaciente("Bilbo", "Julia"));

console.log(buscarPaciente("Merlin", "Marcos"));
