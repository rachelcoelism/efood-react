import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Prato, restaurantes } from '../../data/restaurantes'
import Header from '../../components/Header'
import Banner from '../../components/Banner'
import PratoCard from '../../components/PratoCard'
import Footer from '../../components/Footer'
import {
  SecaoCardapio,
  TopoCardapio,
  TituloCardapio,
  AvisoAdicionado,
  GridPratos
} from './styles'

const Perfil = () => {
  const { id } = useParams<{ id: string }>()
  const restaurante =
    restaurantes.find((item) => item.id === Number(id)) || restaurantes[0]

  const [carrinho, setCarrinho] = useState<Prato[]>([])
  const [ultimoPrato, setUltimoPrato] = useState<string | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const handleAdicionarPrato = (prato: Prato) => {
    setCarrinho((prev) => [...prev, prato])
    setUltimoPrato(prato.nome)
  }

  return (
    <>
      <Header variant="perfil" itensNoCarrinho={carrinho.length} />

      <Banner
        categoria={restaurante.categoria}
        titulo={restaurante.titulo}
        capa={restaurante.capa}
      />

      <SecaoCardapio>
        <TopoCardapio>
          <TituloCardapio>Cardápio ({restaurante.cardapio.length} pratos)</TituloCardapio>
          {ultimoPrato && (
            <AvisoAdicionado>
              Adicionado: {ultimoPrato}
            </AvisoAdicionado>
          )}
        </TopoCardapio>

        <GridPratos>
          {restaurante.cardapio.map((prato) => (
            <PratoCard
              key={prato.id}
              prato={prato}
              onAdicionar={handleAdicionarPrato}
            />
          ))}
        </GridPratos>
      </SecaoCardapio>

      <Footer />
    </>
  )
}

export default Perfil