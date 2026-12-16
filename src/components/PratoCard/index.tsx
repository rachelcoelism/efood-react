import { Prato } from '../../data/restaurantes'
import Button from '../Button'
import {
  PratoBox,
  PratoImagem,
  PratoCabecalho,
  PratoTitulo,
  PratoPreco,
  PratoDescricao
} from './styles'

type Props = {
  prato: Prato
  onComprar: (prato: Prato) => void
}

const PratoCard = ({ prato, onComprar }: Props) => {
  const precoFormatado = prato.preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

  return (
    <PratoBox
      onClick={() => onComprar(prato)}
      style={{ cursor: 'pointer' }}
      title={`Ver detalhes e ingredientes de ${prato.nome}`}
    >
      <div>
        <PratoImagem src={prato.foto} alt={prato.nome} />
      </div>

      <PratoCabecalho>
        <PratoTitulo>{prato.nome}</PratoTitulo>
        <PratoPreco>{precoFormatado}</PratoPreco>
      </PratoCabecalho>

      <PratoDescricao>{prato.descricao}</PratoDescricao>

      <Button
        type="button"
        title={`+ Ver ingredientes e comprar ${prato.nome}`}
        onClick={() => onComprar(prato)}
        variant="secondary"
        fullWidth
      >
        + Comprar o produto
      </Button>
    </PratoBox>
  )
}

export default PratoCard