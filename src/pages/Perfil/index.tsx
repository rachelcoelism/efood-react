import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import restaurantes, { Prato, Restaurante } from '../../data/restaurantes'
import { buscarRestaurantes } from '../../services/api'
import Modal from '../../components/Modal'
import Footer from '../../components/Footer'

const svgGarfoFacaSuave = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
    <g fill="#ffddc5" opacity="0.48">
      <path d="M9.5 6h1v6h1.2V6h1v6h1.2V6h1v6.8c0 1.4-1 2.6-2.3 2.9V30c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1V15.7c-1.3-.3-2.3-1.5-2.3-2.9V6h.8z"/>
      <path d="M23.5 6c1.6 0 2.7 1.6 2.7 4.8V18h-1.6v12c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1V18h-1.2V6h2.3z"/>
    </g>
  </svg>
`)

const PaginaPerfil = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
`

const HeaderPerfil = styled.header`
  width: 100%;
  background-color: ${variaveis.corFundoSecundario};
  background-image: url("data:image/svg+xml,${svgGarfoFacaSuave}");
  background-repeat: repeat;
  background-size: 36px 36px;
  padding: 36px 24px;
`

const HeaderConteudo = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`

const LinkVoltar = styled(Link)`
  color: ${variaveis.corPrincipal};
  font-weight: 700;
  font-size: 16px;
`

const LogoPerfil = styled(Link)`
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
`

const InfoCarrinho = styled.span`
  color: ${variaveis.corPrincipal};
  font-weight: 700;
  font-size: 16px;
`

const BannerRestaurante = styled.section<{ $imagem: string }>`
  position: relative;
  width: 100%;
  height: 280px;
  background-image: url(${(props) => props.$imagem});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: stretch;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-color: ${variaveis.corOverlayBanner};
  }
`

const BannerConteudo = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 24px 32px;
  color: ${variaveis.corBranco};
`

const CategoriaTexto = styled.span`
  font-size: 32px;
  font-weight: 300;
`

const TituloRestaurante = styled.h1`
  font-size: 32px;
  font-weight: 900;
`

const SecaoPratos = styled.section`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  padding: 56px 0 80px;

  @media (max-width: ${variaveis.breakpointTablet}) {
    max-width: 90%;
  }
`

const GradePratos = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: ${variaveis.breakpointTablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${variaveis.breakpointMobile}) {
    grid-template-columns: 1fr;
  }
`

const CardPrato = styled.li`
  background-color: ${variaveis.corPrincipal};
  color: ${variaveis.corFundoSecundario};
  padding: 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  min-height: 338px;

  img {
    width: 304px;
    max-width: 100%;
    height: 167px;
    object-fit: cover;
    display: block;
    margin: 0 auto;
  }

  h2 {
    font-size: 16px;
    font-weight: 900;
    margin: 8px 0;
  }

  p {
    font-size: 14px;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`

const BotaoMaisDetalhes = styled.button`
  width: 100%;
  flex-shrink: 0;
  border: none;
  background-color: ${variaveis.corFundoSecundario};
  color: ${variaveis.corPrincipal};
  font-weight: 700;
  font-size: 14px;
  padding: 8px 12px;
  cursor: pointer;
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

function Perfil() {
  const { id } = useParams<{ id: string }>()
  const [listaRestaurantes, setListaRestaurantes] =
    useState<Restaurante[]>(restaurantes)
  const [quantidadeCarrinho, setQuantidadeCarrinho] = useState(0)
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null)

  useEffect(() => {
    let ativo = true

    buscarRestaurantes().then((dadosApi) => {
      if (!ativo || !Array.isArray(dadosApi) || dadosApi.length === 0) return

      // Mantém os restaurantes, fotos e cardápios locais como base;
      // só complementa preço/porção se a API retornar correspondência por id.
      const mesclados = restaurantes.map((local) => {
        const remoto = dadosApi.find((item) => String(item.id) === String(local.id))
        if (!remoto) return local

        return {
          ...local,
          avaliacao: remoto.avaliacao || local.avaliacao,
          cardapio: local.cardapio.map((pratoLocal, idx) => {
            const pratoRemoto = remoto.cardapio?.[idx]
            return {
              ...pratoLocal,
              preco: pratoRemoto?.preco || pratoLocal.preco,
              porcao: pratoRemoto?.porcao || pratoLocal.porcao
            }
          })
        }
      })

      setListaRestaurantes(mesclados)
    })

    return () => {
      ativo = false
    }
  }, [])

  const restaurante =
    listaRestaurantes.find((item) => String(item.id) === String(id)) ??
    listaRestaurantes[0]

  const adicionarPrato = (_prato: Prato) => {
    setQuantidadeCarrinho((prev) => prev + 1)
  }

  return (
    <PaginaPerfil>
      <main style={{ flex: 1 }}>
        <HeaderPerfil>
          <HeaderConteudo>
            <LinkVoltar to="/">Restaurantes</LinkVoltar>
            <LogoPerfil to="/">
              <span>efood</span>
              <IconeTalheresLogo />
            </LogoPerfil>
            <InfoCarrinho>
              {quantidadeCarrinho} produto(s) no carrinho
            </InfoCarrinho>
          </HeaderConteudo>
        </HeaderPerfil>

        <BannerRestaurante $imagem={restaurante.imagem}>
          <BannerConteudo>
            <CategoriaTexto>{restaurante.tipo}</CategoriaTexto>
            <TituloRestaurante>{restaurante.titulo}</TituloRestaurante>
          </BannerConteudo>
        </BannerRestaurante>

        <SecaoPratos>
          <GradePratos>
            {restaurante.cardapio.map((prato) => (
              <CardPrato key={prato.id}>
                <div>
                  <img src={prato.imagem} alt={prato.nome} />
                  <h2>{prato.nome}</h2>
                  <p>{prato.descricao}</p>
                </div>
                <BotaoMaisDetalhes
                  type="button"
                  onClick={() => setPratoSelecionado(prato)}
                >
                  Mais detalhes
                </BotaoMaisDetalhes>
              </CardPrato>
            ))}
          </GradePratos>
        </SecaoPratos>
      </main>

      <Modal
        prato={pratoSelecionado}
        onClose={() => setPratoSelecionado(null)}
        onAdicionar={adicionarPrato}
      />

      <Footer />
    </PaginaPerfil>
  )
}

export default Perfil