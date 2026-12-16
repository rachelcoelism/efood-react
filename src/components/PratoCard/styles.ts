import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const PratoBox = styled.article`
  background-color: ${variaveis.carbonBlack};
  color: ${variaveis.porcelain};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 16px;
  padding: 12px;
  box-shadow: 5px 5px 0 ${variaveis.babyBlueIce};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: 7px 7px 0 ${variaveis.springGreen};
  }
`

export const PratoImagem = styled.img`
  width: 100%;
  height: 176px;
  object-fit: cover;
  border-radius: 10px;
  border: 1.5px solid rgba(255, 254, 250, 0.22);
  display: block;
`

export const PratoCabecalho = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
`

export const PratoTitulo = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: ${variaveis.porcelain};
`

export const PratoPreco = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${variaveis.bananaCream};
  white-space: nowrap;
`

export const PratoDescricao = styled.p`
  font-size: 13px;
  line-height: 1.55;
  color: rgba(255, 254, 250, 0.86);
  flex: 1;
`