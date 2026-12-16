import styled from 'styled-components'
import { Link } from 'react-router-dom'
import variaveis from '../../styles/variaveis'

export type ButtonVariant = 'primary' | 'secondary'

type StyledButtonProps = {
  $variant: ButtonVariant
  $fullWidth?: boolean
}

const estilosBase = (props: StyledButtonProps) => `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: ${props.$fullWidth ? '100%' : 'auto'};
  padding: 10px 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;
  border: 2px solid ${variaveis.carbonBlack};
  background-color: ${
    props.$variant === 'primary' ? variaveis.blue : variaveis.springGreen
  };
  color: ${
    props.$variant === 'primary' ? variaveis.porcelain : variaveis.carbonBlack
  };
  box-shadow: 3px 3px 0 ${variaveis.carbonBlack};
  transition: transform 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease, color 0.16s ease;

  &:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 ${variaveis.carbonBlack};
    background-color: ${
      props.$variant === 'primary' ? variaveis.hotFuchsia : variaveis.bananaCream
    };
    color: ${
      props.$variant === 'primary' ? variaveis.porcelain : variaveis.carbonBlack
    };
  }

  &:active {
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 ${variaveis.carbonBlack};
  }
`

export const ButtonContainer = styled.button<StyledButtonProps>`
  ${(props) => estilosBase(props)}
`

export const ButtonLink = styled(Link)<StyledButtonProps>`
  ${(props) => estilosBase(props)}
`