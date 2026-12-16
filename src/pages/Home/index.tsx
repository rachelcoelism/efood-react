import { useEffect, useState } from 'react'
import { Restaurante } from '../../data/restaurantes'
import Banner from '../../components/Banner'
import RestauranteCard from '../../components/RestauranteCard'
import { Container } from '../../styles'
import { SecaoRestaurantes, GridRestaurantes } from './styles'

const Home = () => {
  const [restaurantes, setRestaurantes] = useState<Restaurante[]>([])
  const [estaCarregando, setEstaCarregando] = useState(true)

  useEffect(() => {
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
      .then((res) => res.json())
      .then((dados: Restaurante[]) => {
        setRestaurantes(dados)
        setEstaCarregando(false)
      })
      .catch(() => {
        setEstaCarregando(false)
      })
  }, [])

  const restauranteBanner =
    restaurantes.find((item) => item.destacado) || restaurantes[0]

  return (
    <>
      {restauranteBanner && (
        <Banner
          categoria={restauranteBanner.tipo}
          titulo={restauranteBanner.titulo}
          capa={restauranteBanner.capa}
        />
      )}
      <SecaoRestaurantes>
        <Container>
          <h2>Restaurantes em destaque</h2>
          {estaCarregando ? (
            <p>Carregando restaurantes...</p>
          ) : (
            <GridRestaurantes>
              {restaurantes.map((restaurante) => (
                <RestauranteCard
                  key={restaurante.id}
                  restaurante={restaurante}
                />
              ))}
            </GridRestaurantes>
          )}
        </Container>
      </SecaoRestaurantes>
    </>
  )
}

export default Home