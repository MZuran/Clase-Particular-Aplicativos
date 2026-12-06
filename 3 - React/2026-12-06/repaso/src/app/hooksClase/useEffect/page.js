"use client"
import React from 'react'

import { useEffect } from 'react'
import { useState } from 'react'

function Page() {

    const [contador, setContador] = useState(0)

    useEffect(
        () => {
            console.log("Me ejecuté")
        },          //  Efecto
        []          //  Las dependencias
    )

    useEffect(
        () => {
            if (contador == 5) {
                alert("El contador es 5")
            }
        },
        [contador]
    )

    return (
        <div>
            <h1>Ejemplo useEffect en clase</h1>
            <hr />
            <p>
                El valor del contador es: {contador}
            </p>
            <button onClick={() => { setContador(contador + 1) }} >+1</button>
            <button onClick={() => { setContador(contador - 1) }} >-1</button>
        </div>
    )
}

export default Page
