import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export type TagVariant = 'primary' | 'highlight'

type TagContainerProps = {
  $variant: TagVariant
}

export const TagContainer = styled.span<TagContainerProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  background-color: ${(props) =>
    props.$variant === 'highlight' ? variaveis.bananaCream : variaveis.blue};
  color: ${(props) =>
    props.$variant === 'highlight'
      ? variaveis.carbonBlack
      : variaveis.porcelain};
  border: 1.5px solid ${variaveis.carbonBlack};
  box-shadow: 2px 2px 0 ${variaveis.carbonBlack};
`