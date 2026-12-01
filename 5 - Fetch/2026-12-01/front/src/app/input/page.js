"use client"

import { useState } from "react"

/*
    ¿Qué es un input?
    Un input es un espacio en donde el usuario puede escribir información para que la use el programa

    La etiqueta input utiliza un gran número de props que modifican el comportamiento de la etiqueta
        1)  type
            El prop type modifica el comportamiento básico del input.
            Modifica la forma que tiene el usuario de interactuar:
                a)  "text"
                b)  "number"
                c)  "checkbox"

        2)  onChange
            onChange es uno de los eventos detectables por react.
            Vamos a usar el onChange para guardar los contenidos del input dentro de una
            variable de estado.

            El evento onChange, como todos los eventos, recibe un callback.
            Este callback va a intentar recibir en su primer parámetro un objeto de evento 
            (le decimos e por brevedad)

            e                   -   Es un objeto que contiene TODA la información del evento
            e.target            -   Es un objeto que contiene TODA la información de la etiqueta en la 
                                    cual sucedió el evento. Es una etiqueta en particular.
            e.target.value      -   Es el valor del input (Lo que escribe el usuario)
            e.target.checked    -   Es el estado del booleano

            La idea es almacenar e.target.value en una variable de estado cada vez que el valor
            del input cambie

            onChange={ (e) => {...} }


    El select es una etiqueta que funciona de manera similar al input
    (se maneja con un onChange y con e.target.value) pero que tiene unas particularidades

    1)  Dentro de los hijos de la etiqueta <select>, debe haber etiquetas <option>
        Por ejemplo
        <select>
            <option>algo</option>
            <option>algo</option>
            <option>algo</option>
            <option>algo</option>
        </select> 

    2)  Las etiquetas option reciben un prop llamado "value"
        Este prop value va a ser el valor de cada opción

*/

export default function Pagina() {

    const [textoIngresado, setTextoIngresado] = useState("")
    const [numeroIngresado, setNumeroIngresado] = useState(0)
    const [booleanoIngresado, setBooleanoIngresado] = useState(false)
    const [opcionSeleccionada, setOpcionSeleccionada] = useState(1)

    return <div>
        <h1>Ejemplos de input</h1>
        <hr />

        <h4>Input de texto</h4>
        <p>El valor de la variable textoIngresado es {textoIngresado}</p>
        <input
            type="text"
            placeholder="Ingrese su nombre"
            onChange={ (e) => { setTextoIngresado( e.target.value ) } }
        ></input>
        <hr />

        <h4>Input de números</h4>
        <p>El valor de la variable numeroIngresado es {numeroIngresado}</p>
        <input
            type="number"
            onChange={ (e) => { setNumeroIngresado( e.target.value ) } }
            defaultValue={0}
            max={10}
            min={-5}
        ></input>
        <hr />

        <h4>Input de booleano</h4>
        { booleanoIngresado ? <p>El booleano es true</p> : <p>El booleano es false</p> }
        <input
            type="checkbox"
            onChange={ (e) => { setBooleanoIngresado( e.target.checked ) } }
        ></input>
        <hr />

        <h4>Input de selección</h4>
        <p>La opción seleccionada es la opción {opcionSeleccionada}</p>
        <select
            onChange={ (e) => { setOpcionSeleccionada(e.target.value) } }
        >
            <option value={1} >Primera Opcion</option>
            <option value={2} >Segunda Opcion</option>
            <option value={3} >Tercera Opcion</option>
            <option value={4} >Cuarta Opcion</option>
        </select>

        <br/>
        <br/>
        <br/>
        <br/>
    </div>
}