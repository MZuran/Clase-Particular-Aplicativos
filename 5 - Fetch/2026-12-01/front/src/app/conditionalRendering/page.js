"use client"

import React from 'react'

import { useState } from 'react'

/*
    ¿Qué es el conditional rendering?
    Es una técnica de react la cual muestra o esconde componentes según una condición
    (Las condiciones son algo que es verdadero o falso)

    Sintaxis del conditional rendering:
    { condicion && HTML }                   (Es parecido a un IF)
    { condicion ? HTMLtrue : HTMLfalse }    (Es parecido a un IF ELSE)
*/

function ConditionalRendering() {

    const [edad, setEdad] = useState(5)

    return (
        <div>
            <h1>Conditional Rendering</h1>
            <hr />
            <input
                type='number'
                defaultValue={5}
                onChange={ (e) => { setEdad(e.target.value) } }
            ></input>
            { edad > 12 && <p>La variable edad es mayor a 12</p> }
            { edad >= 0 ? <p>Edad válida</p> : <p>Edad inválida</p> }
        </div>
    )
}

export default ConditionalRendering
