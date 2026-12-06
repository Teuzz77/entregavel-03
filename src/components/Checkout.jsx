import { useState } from 'react'
import Card from './Card'
import Button from './Button'
import Input from './Input'
import Alert from './Alert'

function Checkout() {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState(false)
  const [enviado, setEnviado] = useState(false)

  function enviar(e) {
    e.preventDefault()
    if (nome.trim() === '') {
      setErro(true)
      setEnviado(false)
    } else {
      setErro(false)
      setEnviado(true)
    }
  }

  return (
    <Card titulo="Parte 3 - Checkout">
      <form onSubmit={enviar} className="space-y-2">
        <Input
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          erro={erro}
        />
        {erro && <p className="text-red-600 text-sm">O nome é obrigatório.</p>}
        <Button type="submit">Finalizar compra</Button>
      </form>
      {enviado && (
        <div className="mt-2">
          <Alert variant="success">Compra finalizada, {nome}!</Alert>
        </div>
      )}
    </Card>
  )
}

export default Checkout
