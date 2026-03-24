import { useEffect, useState } from 'react'
import ProdutoCard from '../components/ProdutoCard'
import ProdutoForm from '../components/ProdutoForm'

function Home() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      const lista = [
        {
          id: 1,
          nome: 'Fone Bluetooth',
          preco: 199.99,
          imagem: 'https://via.placeholder.com/300x200',
          descricao: 'Fone sem fio com ótima qualidade'
        },
        {
          id: 2,
          nome: 'Teclado Mecânico',
          preco: 249.9,
          imagem: 'https://via.placeholder.com/300x200',
          descricao: 'Teclado gamer RGB'
        }
      ]

      setProdutos(lista)
      setCarregando(false)
    }, 2000)
  }, [])

  function adicionarProduto(produto) {
    const novo = {
      ...produto,
      id: Date.now()
    }

    setProdutos((prev) => [...prev, novo])
  }

  return (
    <div className="container">
      <h1>Catálogo de Produtos</h1>

      <ProdutoForm onAdicionarProduto={adicionarProduto} />

      {carregando ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid">
          {produtos.map((p) => (
            <ProdutoCard key={p.id} {...p} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home