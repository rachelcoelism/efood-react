import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import { Container } from '../../styles'

export const SecaoCardapio = styled.section`
  padding-top: 56px;

  @media (max-width: 768px) {
    padding-top: 36px;
  }
`

export const TopoCardapio = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`

export const TituloCardapio = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${variaveis.carbonBlack};
`

export const AvisoAdicionado = styled.div`
  padding: 8px 14px;
  border-radius: 999px;
  background-color: ${variaveis.springGreen};
  color: ${variaveis.carbonBlack};
  border: 1.5px solid ${variaveis.carbonBlack};
  box-shadow: 2px 2px 0 ${variaveis.carbonBlack};
  font-size: 13px;
  font-weight: 700;
`

export const GridPratos = styled(Container)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`