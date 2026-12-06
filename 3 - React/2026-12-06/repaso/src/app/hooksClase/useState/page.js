"use client"

import React from 'react'
import { useState } from 'react'

function Page() {

  let contadorNormal = 0
  const [contador, setContador] = useState(0)

  // alert("Pago confirmado")
  // Código suelto
  // decargarCartas()

  function sumarUno() {
    contadorNormal = contadorNormal + 1
    setContador(contador + 1)
  }

  return (
    <div>
      <h1>useState hecho en clase</h1>
      <h2>Ejercicio con contadores</h2>
      <hr />
      <p>
        Valor de la variable común: {contadorNormal} <br/>
        Valor de la variable de estado: {contador}
      </p>
      <button onClick={ () => { alert("Hola") } } >Haceme click</button>
      <button onClick={ sumarUno } >+1</button>
    </div>
  )
}

export default Page