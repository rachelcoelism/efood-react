import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const FaixaHero = styled.section`
  background-color: ${variaveis.bananaCream};
  padding: 36px 20px;
  border-bottom: 2px solid ${variaveis.carbonBlack};
  text-align: center;
`

export const ContainerCentralizado = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  text-align: center;
`

export const BannerItensClicavel = styled.button`
  margin-top: 16px;
  background-color: ${variaveis.babyBlueIce};
  color: ${variaveis.carbonBlack};
  border: 2px solid ${variaveis.carbonBlack};
  border-radius: 12px;
  padding: 10px 20px;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: ${variaveis.springGreen};
  }
`

export const BarraCategorias = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
`

export const BotaoCategoria = styled.button<{ $ativo: boolean }>`
  padding: 8px 16px;
  border-radius: 999px;
  border: 2px solid ${variaveis.carbonBlack};
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  background-color: ${(props) =>
    props.$ativo ? variaveis.springGreen : variaveis.porcelain};
  color: ${variaveis.carbonBlack};
`

export const TagTipoVerdeChapado = styled.span`
  display: inline-block;
  background-color: ${variaveis.springGreen};
  color: ${variaveis.carbonBlack};
  font-weight: 700;
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 999px;
  border: 2px solid ${variaveis.carbonBlack};
  margin-top: 12px;
`

export const SecaoRestaurantes = styled.section`
  background-color: ${variaveis.porcelain};
  padding: 44px 20px 64px;
  text-align: center;

  h2 {
    font-size: 26px;
    font-weight: 800;
    color: ${variaveis.carbonBlack};
    margin-bottom: 28px;
    text-align: center;
  }
`

export const GridRestaurantes = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
  text-align: left;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`