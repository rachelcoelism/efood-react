import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`

export const ModalContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 1024px;
  background-color: ${variaveis.corPrincipal};
  color: ${variaveis.corBranco};
  padding: 32px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
  align-items: start;

  @media (max-width: ${variaveis.breakpointTablet}) {
    grid-template-columns: 240px 1fr;
    padding: 24px;
  }

  @media (max-width: ${variaveis.breakpointMobile}) {
    grid-template-columns: 1fr;
    padding: 24px 16px;
    max-height: 90vh;
    overflow-y: auto;
  }
`

export const BotaoFechar = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: ${variaveis.corBranco};
  font-size: 22px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`

export const ImagemModal = styled.img`
  width: 280px;
  max-width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;

  @media (max-width: ${variaveis.breakpointMobile}) {
    width: 100%;
    height: 220px;
  }
`

export const ConteudoModal = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 280px;
  gap: 16px;
  padding-right: 16px;

  @media (max-width: ${variaveis.breakpointMobile}) {
    min-height: auto;
    padding-right: 0;
  }
`

export const TituloModal = styled.h2`
  font-size: 18px;
  font-weight: 900;
  line-height: 1.2;
  color: ${variaveis.corBranco};
  margin-bottom: 12px;
`

export const DescricaoModal = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: ${variaveis.corFundoSecundario};
`

export const PorcaoModal = styled.span`
  display: block;
  margin-top: 16px;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: ${variaveis.corFundoSecundario};
`

export const BotaoAdicionarModal = styled.button`
  width: fit-content;
  border: none;
  background-color: ${variaveis.corFundoSecundario};
  color: ${variaveis.corPrincipal};
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  padding: 8px 14px;
  cursor: pointer;

  @media (max-width: ${variaveis.breakpointMobile}) {
    width: 100%;
  }
`