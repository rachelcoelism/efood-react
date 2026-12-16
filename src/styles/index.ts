import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'

export const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: ${variaveis.fontePrincipal};
  }

  body {
    background-color: ${variaveis.fundoPagina};
    color: ${variaveis.textoPrincipal};
    min-height: 100vh;
  }

  ul,
  ol {
    list-style: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`

export const Container = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: 1064px) {
    max-width: 92%;
  }
`