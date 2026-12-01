"use client"

import React from 'react'

import { useSocket } from '@/utils/useSocket'
import { useEffect } from 'react'
import { useState } from 'react'
import Mensaje from '@/components/mensaje'

/*
    Teoría
    Los websockets son un protocolo de comunicación basado en eventos
    Los eventos de los sockets se dividen en 2 partes:
      1)  Un nombre, tipo string, que tiene que estar de forma obligatoria
      2)  Un body, tipo objeto, cuya inclusión es opcional

    El nombre del evento es su identificador (debería ser único)
    El body es la información que viaja con el evento
*/

/*
    Instrucciones para utilizar el archivo useSocket.js
    1)  Asegurarse de haber instalado el packete de sockets con
          npm i socket.io-client
    2)  Asegurarse de haber puesto el archivo useSocket.js dentro de la carpeta
        src/utils/
    3)  Asegurarse de que el socket se va a intentar conectar al url o dirección correcta
        del backend dentro de src/utils/useSocket.js
    4)  Importar el hook useSocket dentro de la página que querramos que use sockets
    5)  Crear el siguiente objeto y booleano
        const { socket, isConnected } = useSocket()
*/

/*
    Instrucciones para crear una "suscripción" a un evento
    1)  Crear el objeto socket 
    2)  Importar useEffect
    3)  Crear useEffect siguiendo estas especificaciones:
          a)  El objeto socket debe estar dentro del array de dependencias
          b)  La primera línea del callback (o del efecto) debe ser
                if (!socket) { return }
    4)  Debajo de ese if y return, podemos empezar a escribir suscripciones
          socket.on(evento, callback)
*/

/*
    El front debe recibir el evento mensajeGrupal y enviar el evento mensajeAlBack

    Cuando recibimos el historial de mensajes dentro del body del evento mensajeGrupal,
    debemos guardar ese array en una variable de estado y TRANSFORMARLO a un componente Mensaje
    para mostrarlo en pantalla

    Esto [{...},{...},{...},{...},{...},{...},{...}]
    Lo tenemos que pasar a [<Mensaje/>,<Mensaje/>,<Mensaje/>,<Mensaje/>,<Mensaje/>]

    Tenemos que hacer un mapeo

    Después, para enviar el evento mensajeAlBack, necesitamos 2 inputs y un botón
    Un input para nombre de usuario, otro para mensaje y un último para el socket.emit(mensajeAlBack)
*/

function Page() {

  const { socket, isConnected } = useSocket()
  const [historialMensajes, setHistorialMensajes] = useState([])
  const [nombreIngresado, setNombreIngresado] = useState("")
  const [mensajeIngresado, setMensajeIngresado] = useState("")

  useEffect(
    () => {
      if (!socket) { return }

      // Body esperado: { historial }
      socket.on("mensajeGrupal", (body) => {
        setHistorialMensajes(body.historial)
      })

    },
    [socket]
  )

  return (
    <div>
      <h1>Sockets</h1>
      <p>Recordar tener a mano el archivo useSocket.js para usar el hook hecho por los profes</p>
      <hr />
      {
        // Sabemos que los objetoMensaje tienen la siguiente forma
        // [{ nombreUsuario, mensaje, id },{ nombreUsuario, mensaje, id },{ nombreUsuario, mensaje, id }]
        historialMensajes.map(

          (objetoMensaje) => {
            return <Mensaje
              nombreUsuario={objetoMensaje.nombreUsuario}
              mensaje={objetoMensaje.mensaje}
              idMensaje={objetoMensaje.id}
              key={objetoMensaje.id}
            ></Mensaje>
          }

        )
      }
      <hr />

      <input
        type='text'
        placeholder='Ingrese nombre'
        onChange={(e) => { setNombreIngresado(e.target.value) }}
      ></input>

      <input
        type='text'
        placeholder='Ingrese mensaje'
        onChange={(e) => { setMensajeIngresado(e.target.value) }}
      ></input>

      <button
        onClick={() => {
          socket.emit("mensajeAlBack", { nombreUsuario: nombreIngresado, mensaje: mensajeIngresado })
        }}
      >Enviar</button>

    </div>
  )
}

export default Page
