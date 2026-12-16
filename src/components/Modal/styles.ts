import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999;
  background-color: rgba(25, 24, 26, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`

export const ModalContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 820px;
  background-color: ${variaveis.porcelain};
  color: ${variaveis.carbonBlack};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 18px;
  box-shadow: 8px 8px 0 ${variaveis.bananaCream};
  padding: 28px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
  align-items: stretch;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    padding: 20px;
    max-height: 90vh;
    overflow-y: auto;
  }
`

export const BotaoFechar = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid ${variaveis.carbonBlack};
  background-color: ${variaveis.hotFuchsia};
  color: ${variaveis.porcelain};
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, background-color 0.15s ease;

  &:hover {
    transform: scale(1.06);
    background-color: ${variaveis.blue};
  }
`

export const ModalImagem = styled.img`
  width: 100%;
  height: 100%;
  min-height: 240px;
  max-height: 300px;
  object-fit: cover;
  border-radius: 12px;
  border: 2px solid ${variaveis.carbonBlack};
  display: block;
`

export const ModalInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  padding-right: 24px;

  @media (max-width: 720px) {
    padding-right: 0;
  }
`

export const ModalTitulo = styled.h3`
  font-size: 22px;
  font-weight: 800;
  color: ${variaveis.carbonBlack};
`

export const ModalDescricao = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: ${variaveis.textoSecundario};
`

export const ModalPorcao = styled.span`
  display: inline-block;
  align-self: flex-start;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: ${variaveis.babyBlueIce};
  color: ${variaveis.carbonBlack};
  border: 1.5px solid ${variaveis.carbonBlack};
  font-size: 12px;
  font-weight: 700;
`