import { useState } from 'react'
import { restaurantesData } from '../../data/restaurantes'
import RestauranteCard from '../../components/RestauranteCard'
import { Container } from '../../styles'
import {
  FaixaTopo,
  TituloUnicaLinha,
  BarraCategorias,
  BotaoCategoria,
  SecaoRestaurantes,
  GridRestaurantes,
  TagTipoVerdeChapado
} from './styles'

const Home = () => {
  const categorias = [
    'Todas',
    ...Array.from(new Set(restaurantesData.map((item) => item.tipo)))
  ]

  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string>('Todas')

  const restaurantesFiltrados =
    categoriaSelecionada === 'Todas'
      ? restaurantesData
      : restaurantesData.filter((item) => item.tipo === categoriaSelecionada)

  return (
    <>
      <FaixaTopo>
        <Container>
          <TituloUnicaLinha>
            Viva experiências gastronômicas no conforto da sua casa
          </TituloUnicaLinha>

          <BarraCategorias>
            {categorias.map((categoria) => (
              <BotaoCategoria
                key={categoria}
                type="button"
                $ativo={categoriaSelecionada === categoria}
                onClick={() => setCategoriaSelecionada(categoria)}
              >
                {categoria}
              </BotaoCategoria>
            ))}
          </BarraCategorias>

          {categoriaSelecionada !== 'Todas' && (
            <div style={{ marginTop: '14px' }}>
              <TagTipoVerdeChapado>{categoriaSelecionada}</TagTipoVerdeChapado>
            </div>
          )}
        </Container>
      </FaixaTopo>

      <SecaoRestaurantes>
        <Container>
          <h2>Restaurantes em destaque</h2>
          <GridRestaurantes>
            {restaurantesFiltrados.map((restaurante) => (
              <RestauranteCard
                key={restaurante.id}
                restaurante={restaurante}
              />
            ))}
          </GridRestaurantes>
        </Container>
      </SecaoRestaurantes>
    </>
  )
}

export default Home