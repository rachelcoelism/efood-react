import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import { Container } from '../../styles'

type BannerContainerProps = {
  $imagem: string
}

export const BannerContainer = styled.section<BannerContainerProps>`
  width: 100%;
  height: 280px;
  background-image: linear-gradient(
      90deg,
      rgba(25, 24, 26, 0.78) 0%,
      rgba(25, 24, 26, 0.45) 55%,
      rgba(25, 24, 26, 0.65) 100%
    ),
    url(${(props) => props.$imagem});
  background-size: cover;
  background-position: center;
  border-bottom: 2px solid ${variaveis.carbonBlack};
  padding: 28px 0 32px;
`

export const BannerConteudo = styled(Container)`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
`

export const BannerCategoria = styled.span`
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: ${variaveis.bananaCream};
  color: ${variaveis.carbonBlack};
  border: 1.5px solid ${variaveis.carbonBlack};
  font-size: 14px;
  font-weight: 700;
`

export const BannerTitulo = styled.h1`
  font-size: 32px;
  font-weight: 800;
  color: ${variaveis.porcelain};
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);

  @media (max-width: 768px) {
    font-size: 24px;
  }
`