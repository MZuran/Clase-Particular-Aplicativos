/*
    Los componentes son funciones que cumplen estas 3 características
    1)  Deben seguir la convención PascalCase
    2)  Deben devolver HTML
    3)  Deben ser exportados

    Este componente debe recibir 3 props:
    a)  usuario
    b)  comentario
    c)  id
*/

export default function CajaComentario({ usuario, comentario, id }) {
    return <div>
        <p>
            <b>{id} {usuario}:</b> {comentario}
        </p>
    </div>
}