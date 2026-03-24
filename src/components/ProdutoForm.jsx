import { useState } from 'react'

function ProdutoForm({ onAdicionarProduto }) {
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagem, setImagem] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!nome || !preco || !descricao) {
      alert('Preencha nome, preço e descrição')
      return
    }

    onAdicionarProduto({
      nome,
      preco,
      descricao,
      imagem:
        imagem ||
        'https://via.placeholder.com/300x200'
    })

    setNome('')
    setPreco('')
    setDescricao('')
    setImagem('')
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />

      <input
        placeholder="Imagem (URL opcional)"
        value={imagem}
        onChange={(e) => setImagem(e.target.value)}
      />

      <textarea
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  )
}

export default ProdutoForm