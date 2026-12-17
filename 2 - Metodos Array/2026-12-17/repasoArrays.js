
const persona = {
    nombre: "Matias",
    edad: 23,
    casado: false
}

const comidas = [ "arroz", "milanesas", "pollo", "banana" ]

function anunciar(comida) {
    console.log("Mi comida favorita es " + comida)
}

comidas.forEach(anunciar)   // Callback por referencia

comidas.forEach(            // Callback por función flecha
    (x) => { console.log("No me gusta el " + x) }
)

/*
    El forEach tiene 2 cosas:
    a)  Tiene el array [ "arroz", "milanesas", "pollo", "banana" ]
    b)  Tiene la función callback anunciar

    Lo que hizo el forEach, fué "meterle" la función anunciar a cada uno de los elementos
    Se puede imaginar el proceso como la siguiente secuencia:

    1) [ "arroz", "milanesas", "pollo", "banana" ]
    2) [ anunciar("arroz"), anunciar("milanesas"), anunciar("pollo"), anunciar("banana") ]
    3) Ejecutó todos los elementos
*/

//  método:     Es una función almacenada dentro de una variable
//  callback:   Es una función que se envía como parámetro de otra función (ya sea por referencia o flecha)

/*
    Internamente, cuando definimos un array con cualquier cantidad de datos,
    javascript crea una estructura similar a la de un objeto que contiene 
    muchísimas claves que el programador no definió manualmente.

    Js hace esto para que los arrays sean más sencillos de manipular por el programador.
    Cada clave adicional es una "herramienta" que nos permite hacer cosas nuevas.

    Muchas de estas claves, son funciones.
    Como los arrays INTERNAMENTE son muy similares a los objetos, decimos que
    el array (que es un objeto) guarda funciones. Estas funciónes son métodos por definición de método.
*/

//  ******************************** array.length ********************************
/*
    Es la única clave que se hereda del prototipo que NO ES UNA FUNCIÓN.
    Es un número que nos indica la cantidad de elementos del array.
*/

//  ******************************** array.pop() ********************************
/*
    Qué hace el método:
        array.pop es un método que RETIRA el último elemento del array (el elemento con el índice más alto).
        Este elemento desaparece del array y se devuelve en la ejecución.

    Qué datos recibe:
        Nada

    Qué datos devuelve:
        Devuelve el dato extripado
*/

//  ******************************** array.push() ********************************
/*
    Qué hace el método:
        array.push agrega un nuevo elmento al final de una lista.

    Qué datos recibe:
        Recibe el dato que querramos agregar.

    Qué datos devuelve:
        array.push devuelve el nuevo largo del array.
*/

//  ******************************** array.forEach() ********************************
/*
    Qué hace el método:
        Repite UNA FUNCIÓN (callback) un determinado número de veces para todo elemento del array.

    Qué recibe el método:
        Un callback. (una función) 

    Qué devuelve el método:
        Nada

    (Callback) Qué recibe:
        El callback va a intentar recibir en su primer parámetro el "elemento actual" de un array

    (Callback) Qué devuelve:
        Nada
*/

//  ******************************** array.filter() ********************************
/*
    Qué hace el método:
        Repite UNA FUNCIÓN (callback) un determinado número de veces para todo elemento del array
        y además devuelve un nuevo array filtrado.

        array.filter NO MODIFICA EL ARRAY ORIGINAL SINÓ QUE CREA UN NUEVO ARRAY FILTRADO

    Qué recibe el método:
        Un callback. (una función) 

    Qué devuelve el método:
        Devuelve un array "copia" que fué filtrado.

    (Callback) Qué recibe:
        El callback va a intentar recibir en su primer parámetro el "elemento actual" de un array

    (Callback) Qué devuelve:
        Un booleano.
        Si devuelve true, entonces el elemento actual aparece en el nuevo array filtrado.
        Si devuelve false, entonces el elemento actual NO aparece en el nuevo array filtrado.
*/

const notas = [3,4,5,6,7,8]

function aprobado(nota) {
    return nota >= 6
}

const notasAprobadas = notas.filter(aprobado)

const notasDesaprobadas = notas.filter( (nota) => { return nota < 6 } )
// const notasDesaprobadas = notas.filter( nota => return nota < 6 )

/*
    1) [3,4,5,6,7,8]
    2) [aprobado(3),aprobado(4),aprobado(5),aprobado(6),aprobado(7),aprobado(8)]
    3) [false, false, false, true, true, true]

    Aquí el array.filter se fija cuáles elementos devolvieron true y cuáles elementos devolvieron false
    Los que devuelven true aparecen en el nuevo array y los que devuelven false no

    array.filter(aprobado) nos va a devolver el array copia [6, 7, 8]
*/

//  ******************************** array.map() ********************************
/*
    Qué hace el método:
        Repite UNA FUNCIÓN (callback) un determinado número de veces para todo elemento del array
        y además devuelve un nuevo array TRANSFORMADO.

        array.map NO MODIFICA EL ARRAY ORIGINAL SINÓ QUE CREA UN NUEVO ARRAY TRANSFORMADO

    Qué recibe el método:
        Un callback. (una función) 

    Qué devuelve el método:
        Devuelve un array "copia" que fué transformado.

    (Callback) Qué recibe:
        El callback va a intentar recibir en su primer parámetro el "elemento actual" de un array

    (Callback) Qué devuelve:
        Cualquier cosa.
        Lo que sea que devuelva el callback, va a aparecer en el lugar del elemento original
*/

const numeros = [1,2,3,4]

function duplicar(x) {
    return 2*x
}

numeros.map(duplicar)

/*
    1)  [1,2,3,4]
    2)  [duplicar(1),duplicar(2),duplicar(3),duplicar(4)]
    3)  [2,4,6,8]

    numeros.map(duplicar) devuelve el array formado en el paso 3
*/

const arrayTransformado = numeros.map( (x) => { return 3*x } )

/*
    El uso más común del mapeo (especialmente en react) es transformar un tipo de dato a otro
    Por ejemplo transformar una lista de objetos a strings
*/