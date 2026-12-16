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
  onAdicionar: (prato: Prato) => void
}

const PratoCard = ({ prato, onAdicionar }: Props) => {
  const precoFormatado = prato.preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

  return (
    <PratoBox>
      <div>
        <PratoImagem src={prato.imagem} alt={prato.nome} />
      </div>

      <PratoCabecalho>
        <PratoTitulo>{prato.nome}</PratoTitulo>
        <PratoPreco>{precoFormatado}</PratoPreco>
      </PratoCabecalho>

      <PratoDescricao>{prato.descricao}</PratoDescricao>

      <Button
        type="button"
        title={`Adicionar ${prato.nome} ao carrinho`}
        onClick={() => onAdicionar(prato)}
        variant="secondary"
        fullWidth
      >
        Adicionar ao carrinho
      </Button>
    </PratoBox>
  )
}

export default PratoCard