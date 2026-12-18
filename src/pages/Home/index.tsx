import { Link } from 'react-router-dom'
import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import restaurantes from '../../data/restaurantes'
import Footer from '../../components/Footer'

const svgGarfoFacaSuave = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
    <g fill="#ffddc5" opacity="0.48">
      <path d="M9.5 6h1v6h1.2V6h1v6h1.2V6h1v6.8c0 1.4-1 2.6-2.3 2.9V30c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1V15.7c-1.3-.3-2.3-1.5-2.3-2.9V6h.8z"/>
      <path d="M23.5 6c1.6 0 2.7 1.6 2.7 4.8V18h-1.6v12c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1V18h-1.2V6h2.3z"/>
    </g>
  </svg>
`)

const PaginaHome = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
`

const TopoHero = styled.header`
  width: 100%;
  background-color: ${variaveis.corFundoSecundario};
  background-image: url("data:image/svg+xml,${svgGarfoFacaSuave}");
  background-repeat: repeat;
  background-size: 36px 36px;
  padding: 40px 24px 48px;
  text-align: center;
`

const ConteudoTopo = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
`

const LogoMoldura = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${variaveis.corPrincipal};
  background-color: ${variaveis.corBranco};
  border: 2px solid ${variaveis.corPrincipal};
  padding: 6px 14px;
  font-weight: 900;
  font-size: 20px;
  letter-spacing: -0.02em;
  margin-bottom: 138px;
`

const TituloHero = styled.h1`
  color: ${variaveis.corPrincipal};
  font-size: 36px;
  font-weight: 900;
  max-width: 539px;
  margin: 0 auto;
  line-height: 1;

  @media (max-width: ${variaveis.breakpointMobile}) {
    font-size: 26px;
  }
`

const SecaoGrade = styled.section`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  padding: 80px 0 120px;

  @media (max-width: ${variaveis.breakpointTablet}) {
    max-width: 90%;
  }

  @media (max-width: ${variaveis.breakpointMobile}) {
    padding: 56px 0 80px;
  }
`

const ListaRestaurantes = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, 472px);
  justify-content: space-between;
  gap: 48px 80px;

  @media (max-width: 1080px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px 32px;
  }

  @media (max-width: ${variaveis.breakpointMobile}) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`

const CardRestaurante = styled.li`
  background-color: ${variaveis.corBranco};
  border: 1px solid ${variaveis.corPrincipal};
  max-width: 472px;
  width: 100%;
  max-height: 398px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const FotoWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 217px;
  flex-shrink: 0;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`

const TagsContainer = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`

const TagItem = styled.span`
  background-color: ${variaveis.corPrincipal};
  color: ${variaveis.corFundoSecundario};
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
`

const CorpoCard = styled.div`
  padding: 10px 14px 14px;
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
  gap: 10px;
  overflow: hidden;
`

const CabecalhoCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;

  h2 {
    color: ${variaveis.corPrincipal};
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
  }
`

const Avaliacao = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${variaveis.corPrincipal};
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
`

const EstrelaAmarela = styled.span`
  color: #ffb930;
  font-size: 20px;
  line-height: 1;
`

const DescricaoCard = styled.p`
  color: ${variaveis.corPrincipal};
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
`

const BotaoSaibaMais = styled(Link)`
  display: inline-block;
  width: fit-content;
  flex-shrink: 0;
  background-color: ${variaveis.corPrincipal};
  color: ${variaveis.corFundoSecundario};
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  padding: 6px 10px;
`

function IconeTalheresLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 3h1.6v6.2h1.6V3h1.6v6.2h1.6V3h1.6v7.4c0 2-1.3 3.7-3.2 4.2V21h-1.6v-6.4C6.3 14.1 5 12.4 5 10.4V3zm12.5 0c2.2 0 3.5 2.1 3.5 6.4v5.6h-2.1V21h-1.6v-6h-1.8V3h2z" />
    </svg>
  )
}

function Home() {
  return (
    <PaginaHome>
      <main style={{ flex: 1 }}>
        <TopoHero>
          <ConteudoTopo>
            <LogoMoldura to="/">
              <span>efood</span>
              <IconeTalheresLogo />
            </LogoMoldura>
            <TituloHero>
              Viva experiências gastronômicas no conforto da sua casa
            </TituloHero>
          </ConteudoTopo>
        </TopoHero>

        <SecaoGrade>
          <ListaRestaurantes>
            {restaurantes.map((restaurante) => (
              <CardRestaurante key={restaurante.id}>
                <FotoWrapper>
                  <img src={restaurante.imagem} alt={restaurante.titulo} />
                  <TagsContainer>
                    {restaurante.destacado && (
                      <TagItem>Destaque da semana</TagItem>
                    )}
                    <TagItem>{restaurante.tipo}</TagItem>
                  </TagsContainer>
                </FotoWrapper>

                <CorpoCard>
                  <div>
                    <CabecalhoCard>
                      <h2>{restaurante.titulo}</h2>
                      <Avaliacao>
                        <span>{restaurante.avaliacao.toFixed(1)}</span>
                        <EstrelaAmarela aria-hidden="true">★</EstrelaAmarela>
                      </Avaliacao>
                    </CabecalhoCard>
                    <DescricaoCard>{restaurante.descricao}</DescricaoCard>
                  </div>

                  <BotaoSaibaMais to={`/restaurante/${restaurante.id}`}>
                    Saiba mais
                  </BotaoSaibaMais>
                </CorpoCard>
              </CardRestaurante>
            ))}
          </ListaRestaurantes>
        </SecaoGrade>
      </main>

      <Footer />
    </PaginaHome>
  )
}

export default Home