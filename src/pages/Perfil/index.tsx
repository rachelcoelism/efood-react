import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Prato, Restaurante } from '../../data/restaurantes'
import Tag from '../../components/Tag'
import PratoCard from '../../components/PratoCard'
import Modal from '../../components/Modal'
import { Container } from '../../styles'

const Perfil = () => {
  const { id } = useParams<{ id: string }>()
  const [restaurante, setRestaurante] = useState<Restaurante | null>(null)
  const [estaCarregando, setEstaCarregando] = useState(true)
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null)
  const [quantidadeCarrinho, setQuantidadeCarrinho] = useState(0)

  useEffect(() => {
    setEstaCarregando(true)
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
      .then((res) => res.json())
      .then((dados: Restaurante[]) => {
        const encontrado = dados.find((item) => item.id === Number(id)) || null
        setRestaurante(encontrado)
        setEstaCarregando(false)
      })
      .catch(() => {
        setEstaCarregando(false)
      })
  }, [id])

  const confirmarCompraNoModal = () => {
    setQuantidadeCarrinho((qtd) => qtd + 1)
    setPratoSelecionado(null)
  }

  if (estaCarregando) {
    return (
      <Container>
        <p>Carregando cardápio...</p>
      </Container>
    )
  }

  if (!restaurante) {
    return (
      <Container>
        <h2>Restaurante não encontrado</h2>
        <Link to="/">Voltar para restaurantes</Link>
      </Container>
    )
  }

  return (
    <>
      <div
        style={{
          backgroundImage: `url(${restaurante.capa})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '48px 0',
          position: 'relative'
        }}
      >
        <Container>
          <Tag variant="highlight">{restaurante.tipo}</Tag>
          <h1 style={{ marginTop: '12px' }}>{restaurante.titulo}</h1>
          <p style={{ marginTop: '8px' }}>
            Itens adicionados nesta página: {quantidadeCarrinho}
          </p>
        </Container>
      </div>

      <section style={{ padding: '40px 0' }}>
        <Container>
          <h2>
            Cardápio ({restaurante.cardapio.length}{' '}
            {restaurante.cardapio.length === 1 ? 'prato' : 'pratos'})
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px',
              marginTop: '24px'
            }}
          >
            {restaurante.cardapio.map((prato) => (
              <PratoCard
                key={prato.id}
                prato={prato}
                onComprar={(item) => setPratoSelecionado(item)}
              />
            ))}
          </div>
        </Container>
      </section>

      <Modal
        prato={pratoSelecionado}
        onFechar={() => setPratoSelecionado(null)}
        onConfirmarCompra={confirmarCompraNoModal}
      />
    </>
  )
}

export default Perfil