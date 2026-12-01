"use client"

import { useState } from "react";
import { useEffect } from "react";

import CajaComentario from "@/components/cajaComentario";

/*
    Pasos para renderizar la lista de comentarios:
    1)  Crear componente cajaComentario que muestre la información en pantalla
        Este componente necesita recibir 3 props:
        a)  Usuario
        b)  Comentario
        c)  id

    2)  Hacer un fetch al backend para poder "descargar" la lista de los comentarios
        a)  Asegurarse que la descarga ocurra UNA SÓLA VEZ    (Necesitamos useEffect)
        b)  Guardar la información en una variable de estado  (Necesitamos useState)

    3)  Transformar la lista de comentarios en componentes cajaComentario
        a)  Nos pide TRANSFORMAR una lista de objetos a una lista de cajaComentario
            Pasar de  [{...},{...},{...},{...},{...}]
            A         [<cajaComentario/>,<cajaComentario/>,<cajaComentario/>]

            Siempre que nos piden TRANSFORMAR UNA LISTA debemos usar array.map
*/

export default function Home() {

  const [listaComentarios, setListaComentarios] = useState([])

  const [nombreUsuario, setNombreUsuario] = useState("")
  const [comentario, setComentario] = useState("")

  // Este useEffect debe "descargar" la información una sóla vez
  useEffect(
    () => {
      //Acá es donde hacemos la descarga y almacenamos el resultado en variable de estado

      fetch('http://localhost:4000/comentarios')
        .then(response => response.json())
        .then((data) => {

          // Acá adentro hacemos lo que querramos con lo que nos llega del GET
          console.log(data)
          setListaComentarios(data.comentarios)

        })

    },
    [] // Dejamos las depenendencias vacías para ejecutar una sóla vez
  )

  return (
    <div>
      <h1>Home</h1>
      <hr />
      <h3>Comentarios</h3>
      {
        listaComentarios.map(
          (objetoComentario) => {
            return <CajaComentario
              usuario={objetoComentario.usuario}
              comentario={objetoComentario.comentario}
              id={objetoComentario.id}
              key={objetoComentario.id}
            ></CajaComentario>
          }
        )
      }
      <hr />
      <h3>Escribir comentarios</h3>

      <input
        type="text"
        placeholder="Ingrese su Nombre"
        onChange={(e) => { setNombreUsuario(e.target.value) }}
      ></input>
      <input
        type="text"
        placeholder="Ingrese su Comentario"
        onChange={(e) => { setComentario(e.target.value) }}
      ></input>
      <button
        onClick={() => {

          // El fetch de tipo POST
          const body = { usuario: nombreUsuario, comentario: comentario }; 
          // Este es el objeto que enviamos dentro del body.

          fetch('http://localhost:4000/comentarios', {
            method: 'POST', //  Cambiar por PUT, o DELETE si es necesario
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
          })

            .then(response => response.json())
            .then(data => {

              console.log(data)
              // Acá adentro hacemos lo que querramos con lo que nos llega del POST
              // Se puede por ejemplo usar el setter de una variable de estado

            });

        }}
      >Enviar</button>

    </div>
  );
}
