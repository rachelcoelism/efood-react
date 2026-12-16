import { restaurantes } from '../../data/restaurantes'
import { Container } from '../../styles'
import Header from '../../components/Header'
import RestauranteCard from '../../components/RestauranteCard'
import Footer from '../../components/Footer'
import { SecaoRestaurantes, GridRestaurantes, TituloSecaoHome } from './styles'

const Home = () => (
  <>
    <Header variant="home" />

    <SecaoRestaurantes>
      <Container>
        <TituloSecaoHome>Restaurantes em destaque</TituloSecaoHome>
      </Container>

      <GridRestaurantes>
        {restaurantes.map((restaurante) => (
          <RestauranteCard key={restaurante.id} restaurante={restaurante} />
        ))}
      </GridRestaurantes>
    </SecaoRestaurantes>

    <Footer />
  </>
)

export default Home