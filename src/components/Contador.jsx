import { useState } from 'react'
import Card from './Card'
import Button from './Button'

function Contador() {
  const [n, setN] = useState(0)

  return (
    <Card titulo="Parte 1 - Contador">
      <p className="text-3xl font-bold mb-2">{n}</p>
      <div className="space-x-2">
        <Button onClick={() => setN(n + 1)}>+</Button>
        <Button variant="danger" onClick={() => setN(n - 1)}>-</Button>
      </div>
    </Card>
  )
}

export default Contador
