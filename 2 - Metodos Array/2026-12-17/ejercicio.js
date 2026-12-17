const personas = [
    {
        nombre: "Juan",
        apellido: "Pérez",
        DNI: "34567890",
        edad: 13,
        genero: "M",
        notas: [7, 9, 6]
    },
    {
        nombre: "María",
        apellido: "Gómez",
        DNI: "45678901",
        edad: 19,
        genero: "F",
        notas: [10, 8, 9, 7]
    },
    {
        nombre: "Lucas",
        apellido: "Rodríguez",
        DNI: "56789012",
        edad: 30,
        genero: "M",
        notas: [6]
    },
    {
        nombre: "Sofía",
        apellido: "Fernández",
        DNI: "67890123",
        edad: 30,
        genero: "F",
        notas: [8, 7, 9, 10, 6]
    },
    {
        nombre: "Ana",
        apellido: "Martínez",
        DNI: "78901234",
        edad: 13,
        genero: "F",
        notas: [9, 8]
    },
    {
        nombre: "Ana",
        apellido: "Perez",
        DNI: "78401234",
        edad: 12,
        genero: "F",
        notas: [7, 6, 8, 9]
    }
];

/*
    &&      AND
    ||      OR

    Operan dos booleanos y devuelven true o false
    true && true && true == true
    true && true && false == false

    true || true || true == true
    true || true || false == true
*/

/*
    Consigna:

    1)  Usando array.forEach(), crear una función llamada calcularPromedio( arrayNotas )
        La función recibe un array numérico de notas y devuelve por return el promedio

    2)  Usando array.map(), transformar el array de personas para pasar de:

        { nombre, apellido, DNI, edad, genero, notas }
        a
        { nombreCompleto, edad, genero, promedioNotas }

        Guardar el nuevo array transformado en una variable llamada "personasTransformadas"

    3)  Usando array.filter() (ya sea un filtro o muchos), filtrar a las personas para dejar sólamente
        a las mujeres mayores de edad que hayan promocionado.

        Mayor de edad quiere decir que edad >= 18
        Mujer quiere decir que genero == "F"
        Promocion quiere decir que promedioNotas >= 8

        Filtrar el array personasTransformadas y guardar el resultado en una variable llamada personasFiltradas
*/

// 1)
/*
    ¿Cómo calculamos un promedio de números?
    Se suman todos los números y se dividen por la CANTIDAD DE NÚMEROS
*/

function calcularPromedio( arrayNumerico ) {

    let sumatoria = 0
    let cantidadNumeros = arrayNumerico.length

    arrayNumerico.forEach(
        (numero) => { sumatoria = sumatoria + numero }
    )

    const promedio = sumatoria / cantidadNumeros

    return promedio
}

// 2) 
/* 
        Transformar los elementos de lo de arriba a lo de abajo

        { nombre, apellido, DNI, edad, genero, notas }
        a
        { nombreCompleto, edad, genero, promedioNotas }
*/

const personasTransformadas = personas.map(
    personaActual => {

        const nombreCompleto = personaActual.nombre + " " + personaActual.apellido
        const edad = personaActual.edad
        const genero = personaActual.genero
        const promedioNotas = calcularPromedio(personaActual.notas)

        return { nombreCompleto: nombreCompleto, edad: edad, genero: genero, promedioNotas: promedioNotas}
    }
)

// 3)
// { nombreCompleto, edad, genero, promedioNotas }

personasFiltradas = personasTransformadas.filter(

    (personaActual) => {

        const mayor = personaActual.edad >= 18
        const mujer = personaActual.genero == "F"
        const promociona = personaActual.promedioNotas >= 8

        return mayor && mujer && promociona
    }
)