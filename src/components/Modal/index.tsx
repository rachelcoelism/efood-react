import { MouseEvent } from 'react'
import { Prato } from '../../data/restaurantes'
import Button from '../Button'
import {
  ModalOverlay,
  ModalContainer,
  BotaoFechar,
  ModalImagem,
  ModalInfo,
  ModalTitulo,
  ModalContexto,
  ModalDescricao,
  BlocoDetalhes,
  AlertaAlergicos,
  ModalPorcao
} from './styles'

type Props = {
  prato: Prato | null
  onFechar: () => void
  onConfirmarCompra: (prato: Prato) => void
}

function obterDetalhesPrato(prato: Prato) {
  const textoBase = `${prato.nome} ${prato.descricao}`.toLowerCase()

  const ingredientes = prato.descricao
    .split(/,| e | com /i)
    .map((item) => item.replace(/\.$/, '').trim())
    .filter((item) => item.length > 2)

  const alergicos: string[] = []
  if (/massa|pizza|pão|pao|trigo|empanad|torta|bolo|lasanha|macarr|taco|tortilla/.test(textoBase)) {
    alergicos.push('Glúten')
  }
  if (/queijo|leite|mussarela|mozzarella|cremos|requeij|manteiga|nata|sorvete|chocolate/.test(textoBase)) {
    alergicos.push('Lactose')
  }
  if (/camarão|camarao|salmão|salmao|peixe|atum|sushi|frutos do mar|polvo|lula/.test(textoBase)) {
    alergicos.push('Peixes / Frutos do mar')
  }
  if (/amendoim|castanha|nozes|amêndoa|amendoa|avelã|avela/.test(textoBase)) {
    alergicos.push('Oleaginosas')
  }
  if (/ovo|maionese/.test(textoBase)) {
    alergicos.push('Ovos')
  }

  const alergicosTexto =
    alergicos.length > 0
      ? alergicos.join(', ')
      : 'Pode conter traços de glúten, lactose ou oleaginosas conforme o preparo na cozinha.'

  const contexto = `Preparado na hora para "${prato.nome}" — ideal para compartilhar ou curtir sem pressa, com porção indicada de ${prato.porcao}.`

  return {
    contexto,
    ingredientes: ingredientes.length > 0 ? ingredientes.join(' • ') : prato.descricao,
    alergicosTexto
  }
}

const Modal = ({ prato, onFechar, onConfirmarCompra }: Props) => {
  if (!prato) {
    return null
  }

  const precoFormatado = prato.preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

  const { contexto, ingredientes, alergicosTexto } = obterDetalhesPrato(prato)

  return (
    <ModalOverlay onClick={onFechar} role="dialog" aria-modal="true">
      <ModalContainer
        onClick={(evento: MouseEvent<HTMLDivElement>) => evento.stopPropagation()}
      >
        <BotaoFechar
          type="button"
          onClick={onFechar}
          aria-label="Fechar modal"
          title="Fechar"
        >
          ✕
        </BotaoFechar>

        <ModalImagem src={prato.foto} alt={prato.nome} />

        <ModalInfo>
          <ModalTitulo>{prato.nome}</ModalTitulo>

          <ModalContexto>{contexto}</ModalContexto>

          <ModalDescricao>{prato.descricao}</ModalDescricao>

          <BlocoDetalhes>
            <strong>Ingredientes principais</strong>
            <span>{ingredientes}</span>
          </BlocoDetalhes>

          <AlertaAlergicos>
            <strong>⚠️ Cuidado — Alérgicos:</strong> {alergicosTexto}
          </AlertaAlergicos>

          <ModalPorcao>Serve: {prato.porcao}</ModalPorcao>

          <div>
            <Button
              type="button"
              title={`Adicionar ${prato.nome} ao carrinho`}
              onClick={() => onConfirmarCompra(prato)}
              variant="secondary"
            >
              {`Adicionar ao carrinho - ${precoFormatado}`}
            </Button>
          </div>
        </ModalInfo>
      </ModalContainer>
    </ModalOverlay>
  )
}

export default Modal