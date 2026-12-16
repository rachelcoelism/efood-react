import { Prato } from '../../data/restaurantes'
import Button from '../Button'
import {
  ModalOverlay,
  ModalContainer,
  BotaoFechar,
  ModalImagem,
  ModalInfo,
  ModalTitulo,
  ModalDescricao,
  ModalPorcao
} from './styles'

type Props = {
  prato: Prato | null
  onFechar: () => void
  onConfirmarCompra: (prato: Prato) => void
}

const Modal = ({ prato, onFechar, onConfirmarCompra }: Props) => {
  if (!prato) {
    return null
  }

  const precoFormatado = prato.preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

  return (
    <ModalOverlay onClick={onFechar} role="dialog" aria-modal="true">
      <ModalContainer onClick={(evento) => evento.stopPropagation()}>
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
          <div>
            <ModalTitulo>{prato.nome}</ModalTitulo>
          </div>

          <ModalDescricao>{prato.descricao}</ModalDescricao>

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