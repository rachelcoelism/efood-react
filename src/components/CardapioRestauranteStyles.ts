import styled from 'styled-components'
import variaveis from '../styles/variaveis'

export const SecaoCardapio = styled.section`
  background-color: ${variaveis.porcelain};
  color: ${variaveis.carbonBlack};
  padding: 40px 20px 64px;
  min-height: 70vh;
`

export const ContainerCardapio = styled.div`
  max-width: 1120px;
  margin: 0 auto;
`

export const BannerRestaurante = styled.div`
  background-color: ${variaveis.carbonBlack};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 16px;
  padding: 28px;
  margin-bottom: 36px;
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 24px;
  align-items: center;

  img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 12px;
    border: 2px solid ${variaveis.bananaCream};
    display: block;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;

    img {
      max-width: 320px;
      margin: 0 auto;
    }
  }
`

export const InfoRestaurante = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  h2 {
    font-size: 28px;
    font-weight: 800;
    color: ${variaveis.porcelain};
    margin: 0;
  }

  p {
    font-size: 15px;
    line-height: 1.5;
    color: ${variaveis.bananaCream};
    margin: 0;
  }

  @media (max-width: 768px) {
    align-items: center;
  }
`

export const LinkVoltar = styled.div`
  margin-bottom: 6px;

  a {
    display: inline-block;
    text-decoration: none;
    background-color: ${variaveis.babyBlueIce};
    color: ${variaveis.carbonBlack};
    border: 2px solid ${variaveis.carbonBlack};
    border-radius: 999px;
    padding: 6px 14px;
    font-size: 13px;
    font-weight: 700;
  }
`

export const TagCategoria = styled.span`
  display: inline-block;
  background-color: ${variaveis.springGreen};
  color: ${variaveis.carbonBlack};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 800;
`

export const TituloSessaoPratos = styled.h3`
  font-size: 22px;
  font-weight: 800;
  color: ${variaveis.carbonBlack};
  margin-bottom: 24px;
  text-align: center;
`

export const GradePratos = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const CardPrato = styled.article`
  background-color: ${variaveis.carbonBlack};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;

  img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    border-radius: 10px;
    display: block;
  }

  h4 {
    font-size: 17px;
    font-weight: 800;
    color: ${variaveis.porcelain};
    margin: 0;
  }

  p {
    font-size: 13px;
    line-height: 1.5;
    color: ${variaveis.bananaCream};
    margin: 0;
    flex: 1;
  }
`

export const LinhaPrecoPrato = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  strong {
    font-size: 15px;
    font-weight: 800;
    color: ${variaveis.springGreen};
  }

  span {
    font-size: 12px;
    color: ${variaveis.babyBlueIce};
    font-weight: 600;
  }
`

export const AcoesPrato = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
`

export const BotaoDetalhes = styled.button`
  width: 100%;
  background-color: ${variaveis.bananaCream};
  color: ${variaveis.carbonBlack};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
`

export const BotaoAdicionar = styled.button`
  width: 100%;
  background-color: ${variaveis.blue};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
`

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(25, 24, 26, 0.78);
  z-index: 950;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`

export const ModalBox = styled.div`
  background-color: ${variaveis.porcelain};
  color: ${variaveis.carbonBlack};
  border: 3px solid ${variaveis.carbonBlack};
  border-radius: 16px;
  max-width: 680px;
  width: 100%;
  padding: 24px;
  position: relative;
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 20px;
  align-items: center;

  img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    border-radius: 10px;
    border: 2px solid ${variaveis.carbonBlack};
  }

  h3 {
    font-size: 20px;
    font-weight: 800;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    line-height: 1.5;
    margin-bottom: 10px;
  }

  span {
    display: block;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 14px;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const BotaoFecharModal = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: ${variaveis.hotFuchsia};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 999px;
  width: 32px;
  height: 32px;
  font-weight: 800;
  cursor: pointer;
`