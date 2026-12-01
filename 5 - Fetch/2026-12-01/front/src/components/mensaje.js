import React from 'react'

function Mensaje({ nombreUsuario, mensaje, idMensaje }) {
  return (
    <p>
      <b>({idMensaje}){nombreUsuario}:</b> {mensaje}
    </p>
  )
}

export default Mensaje
