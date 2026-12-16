import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { restaurantesData, Prato } from '../../data/restaurantes'
import Tag from '../../components/Tag'
import PratoCard from '../../components/PratoCard'
import Modal from '../../components/Modal'
import { Container } from '../../styles'

const Perfil = () => {
  const { id } = useParams<{ id: string }>()
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null)
  const [quantidadeCarrinho, setQuantidadeCarrinho] = useState(0)

  const restaurante =
    restaurantesData.find((item) => item.id === Number(id)) || null

  const confirmarCompraNoModal = () => {
    setQuantidadeCarrinho((qtd) => qtd + 1)
    setPratoSelecionado(null)
  }

  if (!restaurante) {
    return (
      <Container>
        <div style={{ padding: '48px 0' }}>
          <h2>Restaurante não encontrado</h2>
          <Link to="/">Voltar para restaurantes</Link>
        </div>
      </Container>
    )
  }

  return (
    <>
      <div
        style={{
          backgroundColor: '#d9480f',
          color: '#FFFEFA',
          padding: '44px 0',
          borderBottom: '3px solid #19181A'
        }}
      >
        <Container>
          <Tag variant="highlight">{restaurante.tipo}</Tag>
          <h1 style={{ marginTop: '14px', fontSize: '42px', fontWeight: 900 }}>
            {restaurante.titulo}
          </h1>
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