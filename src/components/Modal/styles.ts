import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999;
  background-color: rgba(25, 24, 26, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`

export const ModalContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 860px;
  background-color: ${variaveis.porcelain};
  color: ${variaveis.carbonBlack};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 18px;
  box-shadow: 8px 8px 0 ${variaveis.bananaCream};
  padding: 28px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
  align-items: start;
  max-height: 90vh;
  overflow-y: auto;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    padding: 20px;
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
  height: 280px;
  object-fit: cover;
  border-radius: 12px;
  border: 2px solid ${variaveis.carbonBlack};
  display: block;
`

export const ModalInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 28px;

  @media (max-width: 760px) {
    padding-right: 0;
  }
`

export const ModalTitulo = styled.h3`
  font-size: 22px;
  font-weight: 800;
  color: ${variaveis.carbonBlack};
`

export const ModalContexto = styled.p`
  font-size: 13px;
  font-style: italic;
  line-height: 1.5;
  color: ${variaveis.textoSecundario};
  background-color: ${variaveis.babyBlueIce};
  border-left: 4px solid ${variaveis.blue};
  padding: 8px 12px;
  border-radius: 6px;
`

export const ModalDescricao = styled.p`
  font-size: 14px;
  line-height: 1.55;
  color: ${variaveis.carbonBlack};
`

export const BlocoDetalhes = styled.div`
  background-color: rgba(25, 24, 26, 0.04);
  border: 1.5px solid rgba(25, 24, 24, 0.16);
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 13px;
  line-height: 1.5;

  strong {
    display: block;
    margin-bottom: 4px;
    color: ${variaveis.carbonBlack};
  }
`

export const AlertaAlergicos = styled.div`
  background-color: #fff3cd;
  border: 1.5px solid ${variaveis.carbonBlack};
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 13px;
  line-height: 1.45;
  color: ${variaveis.carbonBlack};

  strong {
    color: ${variaveis.hotFuchsia};
  }
`

export const ModalPorcao = styled.span`
  display: inline-block;
  align-self: flex-start;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: ${variaveis.bananaCream};
  color: ${variaveis.carbonBlack};
  border: 1.5px solid ${variaveis.carbonBlack};
  font-size: 12px;
  font-weight: 700;
`