import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import { Container } from '../../styles'

export const SecaoRestaurantes = styled.section`
  padding-top: 80px;

  @media (max-width: 768px) {
    padding-top: 48px;
  }
`

export const GridRestaurantes = styled(Container)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  column-gap: 64px;
  row-gap: 48px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`

export const TituloSecaoHome = styled.h2`
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${variaveis.blue};
  margin-bottom: 20px;
`