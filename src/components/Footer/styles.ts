import styled from 'styled-components'
import { Link } from 'react-router-dom'
import variaveis from '../../styles/variaveis'
import { Container } from '../../styles'

export const FooterContainer = styled.footer`
  width: 100%;
  background-color: ${variaveis.carbonBlack};
  color: ${variaveis.porcelain};
  border-top: 2px solid ${variaveis.carbonBlack};
  padding: 44px 0;
  margin-top: 80px;
`

export const FooterConteudo = styled(Container)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`

export const FooterLogo = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 20px;
  border-radius: 14px;
  background-color: ${variaveis.hotFuchsia};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.porcelain};
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.03em;

  span {
    display: inline-block;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: ${variaveis.springGreen};
  }
`

export const RedesLista = styled.ul`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 28px 0 40px;
`

export const RedeLink = styled.a`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${variaveis.babyBlueIce};
  color: ${variaveis.carbonBlack};
  border: 1.5px solid ${variaveis.porcelain};
  transition: transform 0.16s ease, background-color 0.16s ease;

  &:hover {
    transform: translateY(-2px);
    background-color: ${variaveis.springGreen};
  }
`

export const FooterAviso = styled.p`
  max-width: 520px;
  font-size: 11px;
  line-height: 1.5;
  color: rgba(255, 254, 250, 0.78);
`