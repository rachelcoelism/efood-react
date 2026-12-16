import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const FaixaTopo = styled.section`
  background-color: ${variaveis.bananaCream};
  padding: 40px 0;
  border-bottom: 2px solid ${variaveis.carbonBlack};
`

export const TituloUnicaLinha = styled.h1`
  font-size: clamp(18px, 2.2vw, 32px);
  font-weight: 800;
  color: ${variaveis.carbonBlack};
  white-space: nowrap;
  text-align: center;

  @media (max-width: 768px) {
    white-space: normal;
    font-size: 20px;
  }
`

export const BarraCategorias = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;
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
`

export const SecaoRestaurantes = styled.section`
  background-color: ${variaveis.porcelain};
  padding: 48px 0 64px;

  h2 {
    font-size: 24px;
    font-weight: 800;
    color: ${variaveis.carbonBlack};
    margin-bottom: 24px;
  }
`

export const GridRestaurantes = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`