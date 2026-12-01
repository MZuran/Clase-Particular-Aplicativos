// Paquetes instalados: -g nodemon, express, body-parser, socket.io
// Agregado al archivo "package.json" la línea --> "start": "nodemon index"

// Proyecto "Node_base"
// Desarrollo de Aplicaciones Informáticas - Proyecto de Producción - 5to Informática

// Docentes: Nicolás Facón, Matías Marchesi, Martín Rivas

// Revisión 5 - Año 2024

// Cargo librerías instaladas y necesarias
const express = require('express');						// Para el manejo del web server
const bodyParser = require('body-parser'); 				// Para el manejo de los strings JSON
const session = require('express-session');				// Para el manejo de las variables de sesión
const cors = require('cors');


const app = express();                                  // Inicializo express para el manejo de las peticiones

app.use(cors());            							// Inicializo express para el manejo de las peticiones

app.use(bodyParser.urlencoded({ extended: false }));	// Inicializo el parser JSON
app.use(bodyParser.json());

const LISTEN_PORT = 4000;								// Puerto por el que estoy ejecutando la página Web

const server = app.listen(LISTEN_PORT, () => {
	console.log(`Servidor NodeJS corriendo en http://localhost:${LISTEN_PORT}/`);
});;

const io = require('socket.io')(server, {
	cors: {
		// IMPORTANTE: REVISAR PUERTO DEL FRONTEND
		//origin: ['http://localhost:3000',"http://localhost:3001"],            	// Permitir el origen localhost:3000
		origin: "*",
		methods: ["GET", "POST", "PUT", "DELETE"],  	// Métodos permitidos
		credentials: true                           	// Habilitar el envío de cookies
	}
});

const sessionMiddleware = session({
	//Elegir tu propia key secreta
	secret: "supersarasa",
	resave: false,
	saveUninitialized: false
});

app.use(sessionMiddleware);

io.use((socket, next) => {
	sessionMiddleware(socket.request, {}, next);
});

// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)
// A PARTIR DE ESTE PUNTO GENERAREMOS NUESTRO CÓDIGO (PARA RECIBIR PETICIONES, MANEJO DB, ETC.)

const listaComentarios = [
	{
		id: 0,
		usuario: "Pepe",
		comentario: "Hola mundo"
	}
]

app.get('/mensaje', (req, res) => {

	res.send({ mensaje: "Hola", nombre: "Matias" });

});

// Endpoint para leer comentarios
// Tipo GET

app.get('/comentarios', (req, res) => {
	res.send({ comentarios: listaComentarios, query: req.query })
})

// Endpoint para subir un comentario
// Tipo POST
// Body esperado: { usuario, comentario }

app.post('/comentarios', (req, res) => {
	// Queremos acceder al body (objeto que nos envía el cliente)
	const usuario = req.body.usuario
	const comentario = req.body.comentario
	const id = listaComentarios.length

	// AND &&
	// OR ||

	// Si el usuario es inválido o el comentario es inválido
	// error es true
	const error = !usuario || !comentario

	if (error) {
		// Si el error es true
		res.send({ error: true, mensaje: "Comentario inválido" })

	} else {
		// Si el error es false
		listaComentarios.push({ id: id, comentario: comentario, usuario: usuario })
		res.send({ error: false, mensaje: "Comentario añadido con éxito" })
	}
})

// Endpoint para editar un comentario
// Tipo PUT
// Body esperado: { idComentario, usuarioNuevo, comentarioNuevo }

app.put('/comentariosBody', (req, res) => {
	// Este endpoint debe seleccionar un comentario y editarlo
	const id = req.body.idComentario
	const usuario = req.body.usuarioNuevo
	const comentario = req.body.comentarioNuevo

	const error = !usuario || !comentario

	if (error) {
		// En caso de datos inválidos...
		res.send({ error: true, mensaje: "Datos inválidos" })
	} else {
		// En caso de no haber error

		// Simulamos cambiar el dato de la base de datos
		listaComentarios[id] = { id: id, ususario: usuario, comentario: comentario }
		res.send({ error: false, mensaje: "Comentario modificado con éxito" })
	}
})

// Endpoint para editar un comentario
// Tipo PUT
// Body esperado: { usuarioNuevo, comentarioNuevo }
// Query Params esperados: { id }	-	localhost4000/comentarios?id=algo

app.put('/comentarios', (req, res) => {
	// Este endpoint debe seleccionar un comentario y editarlo
	const id = req.query.id
	const usuario = req.body.usuarioNuevo
	const comentario = req.body.comentarioNuevo

	const error = !usuario || !comentario

	if (error) {
		// En caso de datos inválidos...
		res.send({ error: true, mensaje: "Datos inválidos" })
	} else {
		// En caso de no haber error

		// Simulamos cambiar el dato de la base de datos
		listaComentarios[id] = { id: id, ususario: usuario, comentario: comentario }
		res.send({ error: false, mensaje: "Comentario modificado con éxito" })
	}
})