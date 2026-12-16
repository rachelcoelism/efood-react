import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Card = styled.article`
  background-color: ${variaveis.fundoSuperficie};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 5px 5px 0 ${variaveis.carbonBlack};
  display: flex;
  flex-direction: column;
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: 7px 7px 0 ${variaveis.carbonBlack};
  }
`

export const ImagemWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 217px;
  border-bottom: 2px solid ${variaveis.carbonBlack};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`

export const TagsContainer = styled.div`
  position: absolute;
  top: 14px;
  right: 14px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
`

export const ConteudoCard = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
  gap: 16px;
`

export const CabecalhoCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`

export const TituloRestaurante = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${variaveis.carbonBlack};
`

export const AvaliacaoBox = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: ${variaveis.bananaCream};
  border: 1.5px solid ${variaveis.carbonBlack};
  font-size: 15px;
  font-weight: 700;
  color: ${variaveis.carbonBlack};
  flex-shrink: 0;
`

export const DescricaoRestaurante = styled.p`
  font-size: 14px;
  line-height: 1.55;
  color: ${variaveis.textoSecundario};
`