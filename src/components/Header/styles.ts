import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const BarraHeader = styled.header`
  background-color: ${variaveis.porcelain};
  border-bottom: 2px solid ${variaveis.carbonBlack};
  padding: 16px 24px;
  position: sticky;
  top: 0;
  z-index: 50;
`

export const ConteudoHeader = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 900px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`

export const MarcaEfood = styled.a`
  text-decoration: none;
  background-color: ${variaveis.blue};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 12px;
  padding: 8px 16px;
  font-weight: 800;
  font-size: 20px;
  letter-spacing: -0.02em;
  flex-shrink: 0;
`

export const SloganUnicaLinha = styled.p`
  font-size: clamp(13px, 1.35vw, 17px);
  font-weight: 700;
  color: ${variaveis.carbonBlack};
  white-space: nowrap;
  text-align: center;
  margin: 0;

  @media (max-width: 900px) {
    order: 3;
    width: 100%;
    white-space: normal;
    font-size: 14px;
  }
`

export const BotaoCarrinhoDestaque = styled.button`
  background-color: ${variaveis.springGreen};
  color: ${variaveis.carbonBlack};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 999px;
  padding: 9px 18px;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s ease, background-color 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    background-color: ${variaveis.bananaCream};
  }
`