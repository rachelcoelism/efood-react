import styled from 'styled-components'
import { Link } from 'react-router-dom'
import variaveis from '../../styles/variaveis'
import heroBg from '../../assets/images/hero-bg.jpg'
import { Container } from '../../styles'

export const HeroHeader = styled.header`
  width: 100%;
  background-image: linear-gradient(
      180deg,
      rgba(255, 254, 250, 0.86) 0%,
      rgba(255, 254, 250, 0.94) 100%
    ),
    url(${heroBg});
  background-size: cover;
  background-position: center;
  border-bottom: 2px solid ${variaveis.carbonBlack};
  padding: 40px 0 56px;
  text-align: center;
`

export const HeroConteudo = styled(Container)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 56px;

  @media (max-width: 768px) {
    gap: 36px;
  }
`

export const LogoBadge = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 14px;
  background-color: ${variaveis.blue};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  box-shadow: 4px 4px 0 ${variaveis.carbonBlack};
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.03em;
  transition: transform 0.16s ease, box-shadow 0.16s ease;

  span {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: ${variaveis.bananaCream};
    border: 1.5px solid ${variaveis.carbonBlack};
  }

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 5px 5px 0 ${variaveis.carbonBlack};
  }
`

export const HeroTitulo = styled.h1`
  max-width: 560px;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.25;
  color: ${variaveis.carbonBlack};

  @media (max-width: 768px) {
    font-size: 24px;
  }
`

export const PerfilHeader = styled.header`
  width: 100%;
  background-color: ${variaveis.babyBlueIce};
  border-bottom: 2px solid ${variaveis.carbonBlack};
  padding: 28px 0;
`

export const PerfilConteudo = styled(Container)`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }
`

export const LinkVoltar = styled(Link)`
  justify-self: start;
  font-size: 16px;
  font-weight: 700;
  color: ${variaveis.carbonBlack};
  transition: color 0.16s ease;

  &:hover {
    color: ${variaveis.blue};
  }

  @media (max-width: 768px) {
    justify-self: center;
  }
`

export const CarrinhoTexto = styled.span`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  background-color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  box-shadow: 2px 2px 0 ${variaveis.carbonBlack};
  font-size: 14px;
  font-weight: 700;
  color: ${variaveis.carbonBlack};

  @media (max-width: 768px) {
    justify-self: center;
  }
`
