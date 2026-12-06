import React from 'react'

import personas from '@/utils/listaPersonas'
import Dni from '@/components/dni'

/*
    Lista de pasos para mapear una lista de objetos a una lista de componentes
    1)  Importar el componente que querramos usar (Dni)
    2)  Dentro del html del return en algún lado, tomar la lista y hacer un .map
    3)  Le pasamos un callback por parámetro al mapeo
            Generalmente es una función flecha
    4)  La función flecha siempre recibe los elementos de la lista (bajo cualquier nombre)
    5)  La función flecha siempre devuelve el componente deseado (en este caso DNI)
    6)  [<Dni/>,<Dni/>,<Dni/>,<Dni/>,<Dni/>,<Dni/>]
*/

function Page() {
    return (
        <div>
            <h1>Ejemplo de mapeo</h1>
            {personas.map(
                (e) => { return <Dni 
                    nombre={ e.nombre } 
                    apellido={ e.apellido }
                    dni={ e.dni }
                    key={ e.dni }
                /> }
            )}
        </div>
    )
}

export default Page
