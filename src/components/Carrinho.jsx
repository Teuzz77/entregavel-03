import { useState } from 'react'
import Card from './Card'
import Button from './Button'

const produtos = [
  { id: 1, nome: 'Camiseta', preco: 50 },
  { id: 2, nome: 'Boné', preco: 30 },
  { id: 3, nome: 'Tênis', preco: 200 },
]

function Carrinho() {
  const [carrinho, setCarrinho] = useState([])
  const [adicionado, setAdicionado] = useState(null) // id do botão que foi clicado

  function adicionar(produto) {
    setCarrinho([...carrinho, produto])
    // mostra o feedback por 1 segundo
    setAdicionado(produto.id)
    setTimeout(() => setAdicionado(null), 1000)
  }

  function remover(indice) {
    setCarrinho(carrinho.filter((item, i) => i !== indice))
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0)

  return (
    <Card titulo="Parte 2 - Carrinho">
      <h3 className="font-bold">Produtos</h3>
      <ul className="mb-4">
        {produtos.map((p) => (
          <li key={p.id} className="flex justify-between items-center py-1">
            <span>{p.nome} - R$ {p.preco}</span>
            <Button
              variant={adicionado === p.id ? 'success' : 'primary'}
              onClick={() => adicionar(p)}
            >
              {adicionado === p.id ? 'Adicionado!' : 'Adicionar'}
            </Button>
          </li>
        ))}
      </ul>

      <h3 className="font-bold">Carrinho</h3>
      {carrinho.length === 0 && <p className="text-gray-500">Carrinho vazio.</p>}
      <ul>
        {carrinho.map((item, i) => (
          <li key={i} className="flex justify-between items-center py-1">
            <span>{item.nome} - R$ {item.preco}</span>
            <Button variant="danger" onClick={() => remover(i)}>Remover</Button>
          </li>
        ))}
      </ul>
      <p className="mt-2 font-bold">Total: R$ {total}</p>
    </Card>
  )
}

export default Carrinho
