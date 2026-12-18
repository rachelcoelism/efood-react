import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'
import robotoRegular from '../assets/fonts/Roboto-Regular.ttf'
import robotoBold from '../assets/fonts/Roboto-Bold.ttf'
import robotoBlack from '../assets/fonts/Roboto-Black.ttf'

export const Container = styled.div`
  width: calc(100% - 48px);
  max-width: 1440px;
  margin: 0 auto;

  @media (max-width: ${variaveis.breakpointMobile}) {
    width: calc(100% - 32px);
  }
`

export const EstiloGlobal = createGlobalStyle`
  @font-face {
    font-family: 'Roboto';
    src: url(${robotoRegular}) format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Roboto';
    src: url(${robotoBold}) format('truetype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Roboto';
    src: url(${robotoBlack}) format('truetype');
    font-weight: 900;
    font-style: normal;
    font-display: swap;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: ${variaveis.fontePrincipal};
    list-style: none;
    text-decoration: none;
  }

  html,
  body,
  #root {
    width: 100%;
    min-height: 100%;
  }

  body {
    background-color: ${variaveis.corFundo};
    color: ${variaveis.corTextoPrincipal};
    font-family: ${variaveis.fontePrincipal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    min-height: 100vh;
  }

  .container {
    width: calc(100% - 48px);
    max-width: 1440px;
    margin: 0 auto;

    @media (max-width: ${variaveis.breakpointMobile}) {
      width: calc(100% - 32px);
    }
  }
`

export default Container