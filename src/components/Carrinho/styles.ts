import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(25, 24, 26, 0.72);
  z-index: 999;
  display: flex;
  justify-content: flex-end;
`

export const PainelCarrinho = styled.aside`
  background-color: ${variaveis.porcelain};
  color: ${variaveis.carbonBlack};
  width: 100%;
  max-width: 420px;
  height: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-left: 3px solid ${variaveis.carbonBlack};
  overflow-y: auto;
`

export const CabecalhoCarrinho = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 2px solid ${variaveis.carbonBlack};
  margin-bottom: 20px;

  h2 {
    font-size: 20px;
    font-weight: 800;
    color: ${variaveis.carbonBlack};
  }
`

export const BotaoFechar = styled.button`
  background-color: ${variaveis.hotFuchsia};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 999px;
  padding: 6px 14px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
`

export const ListaItensCarrinho = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
`

export const ItemCardCarrinho = styled.li`
  background-color: ${variaveis.bananaCream};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 12px;
  padding: 12px;
  display: flex;
  gap: 12px;
  align-items: center;
  position: relative;

  img {
    width: 72px;
    height: 72px;
    object-fit: cover;
    border-radius: 8px;
    border: 2px solid ${variaveis.carbonBlack};
    flex-shrink: 0;
  }

  div {
    flex: 1;

    h3 {
      font-size: 15px;
      font-weight: 800;
      color: ${variaveis.carbonBlack};
      margin-bottom: 4px;
    }

    span {
      display: block;
      font-size: 14px;
      font-weight: 700;
      color: ${variaveis.blue};
    }

    small {
      display: block;
      font-size: 12px;
      color: ${variaveis.carbonBlack};
      margin-top: 2px;
    }
  }
`

export const BotaoRemoverItem = styled.button`
  background-color: ${variaveis.porcelain};
  color: ${variaveis.hotFuchsia};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`

export const RodapeCarrinho = styled.div`
  border-top: 2px solid ${variaveis.carbonBlack};
  padding-top: 16px;
  margin-top: 20px;
`

export const LinhaTotal = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  span {
    font-size: 15px;
    font-weight: 700;
    color: ${variaveis.carbonBlack};
  }

  strong {
    font-size: 20px;
    font-weight: 800;
    color: ${variaveis.carbonBlack};
    background-color: ${variaveis.springGreen};
    padding: 4px 12px;
    border-radius: 8px;
    border: 2px solid ${variaveis.carbonBlack};
  }
`

export const BotaoFinalizar = styled.button`
  width: 100%;
  background-color: ${variaveis.blue};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
`

export const CarrinhoVazio = styled.p`
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  color: ${variaveis.carbonBlack};
  background-color: ${variaveis.babyBlueIce};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 12px;
  padding: 20px;
  margin: auto 0;
`