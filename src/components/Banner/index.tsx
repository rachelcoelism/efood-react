import {
  BannerContainer,
  BannerConteudo,
  BannerCategoria,
  BannerTitulo
} from './styles'

type Props = {
  categoria: string
  titulo: string
  capa: string
}

const Banner = ({ categoria, titulo, capa }: Props) => (
  <BannerContainer $imagem={capa}>
    <BannerConteudo>
      <BannerCategoria>{categoria}</BannerCategoria>
      <BannerTitulo>{titulo}</BannerTitulo>
    </BannerConteudo>
  </BannerContainer>
)

export default Banner