import { Restaurante } from '../../data/restaurantes'
import Tag from '../Tag'
import Button from '../Button'
import {
  Card,
  ImagemWrapper,
  TagsContainer,
  ConteudoCard,
  CabecalhoCard,
  TituloRestaurante,
  AvaliacaoBox,
  DescricaoRestaurante
} from './styles'

type Props = {
  restaurante: Restaurante
}

const RestauranteCard = ({ restaurante }: Props) => (
  <Card>
    <ImagemWrapper>
      <img src={restaurante.capa} alt={restaurante.titulo} />
      <TagsContainer>
        {restaurante.destaque && (
          <Tag variant="highlight">Destaque da semana</Tag>
        )}
        <Tag variant="primary">{restaurante.categoria}</Tag>
      </TagsContainer>
    </ImagemWrapper>

    <ConteudoCard>
      <CabecalhoCard>
        <TituloRestaurante>{restaurante.titulo}</TituloRestaurante>
        <AvaliacaoBox aria-label={`Avaliação ${restaurante.avaliacao}`}>
          <span>{restaurante.avaliacao.toFixed(1)}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2.5L14.9 8.6L21.5 9.5L16.7 14.1L17.9 20.7L12 17.5L6.1 20.7L7.3 14.1L2.5 9.5L9.1 8.6L12 2.5Z"
              fill="#FB2D4A"
              stroke="#19181A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </AvaliacaoBox>
      </CabecalhoCard>

      <DescricaoRestaurante>{restaurante.descricao}</DescricaoRestaurante>

      <div>
        <Button
          type="link"
          to={`/restaurante/${restaurante.id}`}
          title={`Saiba mais sobre ${restaurante.titulo}`}
          variant="primary"
        >
          Saiba mais
        </Button>
      </div>
    </ConteudoCard>
  </Card>
)

export default RestauranteCard