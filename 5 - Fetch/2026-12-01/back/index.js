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

// ******************************************** TEMA FETCH ********************************************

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
// Tipo POST a la ruta /comentarios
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

// ******************************************** TEMA SOCKETS ********************************************
/*
	De la misma forma que los profes crearon el useSocket.js para el front con el objetivo de simplificar
	la creación de sockets, también crearn un "Evento maestro" de sockets dentro del cual podemos suscribir
	al backend a eventos menores.

	También crearon 2 suscripciones a eventos para manejar desconecciones y rooms

	socket				-	Simboliza UNA conexión cliente-servidor en particular
	io					-	Simboliza TODAS las conexiones clientes-servidor en algún momento
	io.to(roomId)		-	Simboliza TODAS las conexiones clientes-servidor dentro de una room
							en particular en algún momento

	Siempre los eventos recibidos por el servidor son activados por un socket en particular
	Sin embargo, el servidor puede manejar las emisiones de eventos según socket, io o rooms

	Para usar las rooms, utilizamos el evento definido por los profes llamado join_room
	El socket que activa este evento con un roomId, es transportado a esa room

	Para hablarle a una room en particular, usamos io.to(roomId)
*/

const historialMensajes = []

// Evento maestro
io.on("connection", (socket) => {

	console.log("Cliente conectado:", socket.id);

	socket.on("mensajeTeoría", () => {

		socket.emit("eventoHola")				//	Emite el eventoHola SÓLAMENTE al socket que emitió mensaje
		io.emit("eventoHola")					//	Emite el eventoHola a TODOS los sockets
		io.to("cajaVerde").emit("eventoHola")	//	Emite el eventoHola a TODOS los sockets en la caja verde

	})

	// Body esperado: { nombreUsuario, mensaje }
	socket.on("mensajeAlBack", (body) => {
		const nombreUsuario = body.nombreUsuario
		const mensaje = body.mensaje

		console.log("Mensaje recibido", {nombreUsuario, mensaje})

		historialMensajes.push({ nombreUsuario: nombreUsuario, mensaje: mensaje, id: historialMensajes.length })

		io.emit("mensajeGrupal", { historial: historialMensajes })
	})

	// Evento creado por profesores
	// Body esperado: { roomId }
	socket.on("join_room", ({ roomId }) => {
		socket.join(roomId);
		socket.roomId = roomId;
		console.log(`Cliente ${socket.id} unido a sala ${roomId}`);

		if (!mensajes[roomId]) mensajes[roomId] = [];

		socket.emit("joined_OK_room", mensajes[roomId]);
	});

	// Evento creado por profesores
	socket.on("disconnect", () => {
		console.log("Cliente desconectado:", socket.id);
	});

});
