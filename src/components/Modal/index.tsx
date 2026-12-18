import { useEffect, type MouseEvent } from 'react'
import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import { Prato } from '../../data/restaurantes'

interface ModalPratoProps {
  prato: Prato | null
  onClose: () => void
  onAdicionar: (prato: Prato) => void
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background-color: rgba(0, 0, 0, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`

const CaixaModal = styled.div`
  position: relative;
  width: 100%;
  max-width: 1024px;
  background-color: ${variaveis.corPrincipal};
  color: ${variaveis.corBranco};
  padding: 32px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;

  @media (max-width: ${variaveis.breakpointMobile}) {
    grid-template-columns: 1fr;
    padding: 24px 16px;
    max-height: 90vh;
    overflow-y: auto;
  }
`

const BotaoFechar = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: transparent;
  border: none;
  color: ${variaveis.corBranco};
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
`

const FotoPrato = styled.img`
  width: 280px;
  max-width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;

  @media (max-width: ${variaveis.breakpointMobile}) {
    width: 100%;
    height: 220px;
  }
`

const ConteudoModal = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding-right: 16px;

  h2 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 12px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    color: ${variaveis.corFundoSecundario};
  }

  @media (max-width: ${variaveis.breakpointMobile}) {
    padding-right: 0;
  }
`

const BlocoInfo = styled.div`
  margin-top: 12px;
  font-size: 14px;
  line-height: 22px;
  color: ${variaveis.corFundoSecundario};

  strong {
    color: ${variaveis.corBranco};
    font-weight: 700;
  }
`

const PorcaoTexto = styled.span`
  display: block;
  margin-top: 16px;
  font-size: 14px;
  color: ${variaveis.corFundoSecundario};
`

const BotaoConfirmar = styled.button`
  width: fit-content;
  border: none;
  background-color: ${variaveis.corFundoSecundario};
  color: ${variaveis.corPrincipal};
  font-size: 14px;
  font-weight: 700;
  padding: 8px 14px;
  cursor: pointer;
`

function formatarMoeda(valor: number) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}

function obterIngredientesPadrao(nome: string) {
  const chave = nome.toLowerCase()
  if (chave.includes('sushi') || chave.includes('omakase')) {
    return 'Arroz temperado no vinagre, peixes frescos selecionados, alga nori, wasabi e shoyu.'
  }
  if (chave.includes('gyoza')) {
    return 'Massa fina de trigo, recheio temperado, cebolinha, gengibre e molho da casa.'
  }
  if (chave.includes('poke')) {
    return 'Salmão em cubos, arroz japonês, pepino, abacate, gergelim e molho cítrico.'
  }
  if (chave.includes('teriyaki')) {
    return 'Filé de salmão, redução de shoyu adocicado, gergelim e legumes salteados.'
  }
  if (chave.includes('tempura')) {
    return 'Camarões limpos, farinha leve para empanar, óleo vegetal e molho tentsuyu.'
  }
  if (chave.includes('tartare')) {
    return 'Atum fresco, azeite, limão, cebolinha, toque picante suave e crocância.'
  }
  if (chave.includes('lasagna')) {
    return 'Massa fresca, ragu de carne cozido lentamente, molho bechamel, muçarela e parmesão.'
  }
  if (chave.includes('carbonara')) {
    return 'Espaguete al dente, gemas, queijo pecorino/parmesão, pimenta-do-reino e guanciale.'
  }
  if (chave.includes('burrata')) {
    return 'Queijo burrata cremoso, tomates cereja, manjericão fresco, sal e azeite extravirgem.'
  }
  if (chave.includes('gnocchi')) {
    return 'Batata, farinha, manjericão fresco, azeite, nozes e parmesão ralado.'
  }
  if (chave.includes('risotto')) {
    return 'Arroz arbóreo, cogumelos frescos, caldo aromático, manteiga e queijo curado.'
  }
  if (chave.includes('ravioli')) {
    return 'Massa recheada com ricota e ervas, molho suave da casa e finalização com queijo.'
  }
  if (chave.includes('escondidinho')) {
    return 'Purê cremoso, carne desfiada temperada, requeijão e queijo gratinado.'
  }
  if (chave.includes('moqueca')) {
    return 'Peixe fresco, leite de coco, azeite de dendê, pimentões, tomate, coentro e alho.'
  }
  if (chave.includes('bobó')) {
    return 'Mandioca cozida e batida, leite de coco, azeite de dendê, ervas e temperos da casa.'
  }
  if (chave.includes('fish')) {
    return 'Filé de peixe grelhado, ervas finas, limão, azeite e acompanhamentos frescos.'
  }
  if (chave.includes('picanha')) {
    return 'Corte de picanha grelhado, sal grosso, ervas e guarnições tradicionais.'
  }
  if (chave.includes('pork') && !chave.includes('burger')) {
    return 'Lombo/pernil suíno assado lentamente, alho, ervas da casa e molho natural.'
  }
  if (chave.includes('burger')) {
    return 'Pão brioche, blend da casa, queijo derretido, molho especial e acompanhamentos.'
  }
  if (chave.includes('tacos') || chave.includes('enchiladas') || chave.includes('quesadilla') || chave.includes('birria') || chave.includes('chilaquiles') || chave.includes('mexicano')) {
    return 'Tortilhas de milho/trigo, temperos mexicanos, ervas frescas, queijo e molhos da casa.'
  }
  return 'Ingredientes frescos selecionados, preparo artesanal da casa e temperos equilibrados.'
}

function Modal({ prato, onClose, onAdicionar }: ModalPratoProps) {
  useEffect(() => {
    if (!prato) return

    const aoPressionarTecla = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', aoPressionarTecla)
    return () => window.removeEventListener('keydown', aoPressionarTecla)
  }, [prato, onClose])

  if (!prato) return null

  const pararPropagacao = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
  }

  const ingredientes = prato.ingredientes || obterIngredientesPadrao(prato.nome)
  const contexto =
    prato.contexto ||
    'Preparado na hora para manter textura, aroma e temperatura ideais na entrega — perfeito para refeições completas ou para compartilhar.'

  return (
    <Overlay onClick={onClose} role="dialog" aria-modal="true">
      <CaixaModal onClick={pararPropagacao}>
        <BotaoFechar type="button" onClick={onClose} aria-label="Fechar modal">
          ×
        </BotaoFechar>

        <FotoPrato src={prato.imagem} alt={prato.nome} />

        <ConteudoModal>
          <div>
            <h2>{prato.nome}</h2>
            <p>{prato.descricao}</p>

            <BlocoInfo>
              <strong>Sobre o preparo:</strong> {contexto}
            </BlocoInfo>

            <BlocoInfo>
              <strong>Ingredientes:</strong> {ingredientes}
            </BlocoInfo>

            <PorcaoTexto>Serve: {prato.porcao}</PorcaoTexto>
          </div>

          <BotaoConfirmar
            type="button"
            onClick={() => {
              onAdicionar(prato)
              onClose()
            }}
          >
            Adicionar ao carrinho - {formatarMoeda(prato.preco)}
          </BotaoConfirmar>
        </ConteudoModal>
      </CaixaModal>
    </Overlay>
  )
}

export default Modal