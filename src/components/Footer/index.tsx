import { Link } from 'react-router-dom'
import styled from 'styled-components'
import variaveis from '../../styles/variaveis'
import iconeFacebook from '../../assets/icons/facebook.svg'
import iconeInstagram from '../../assets/icons/instagram.svg'
import iconeTwitter from '../../assets/icons/twitter.svg'

const svgGarfoFacaSuave = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
    <g fill="#ffddc5" opacity="0.48">
      <path d="M9.5 6h1v6h1.2V6h1v6h1.2V6h1v6.8c0 1.4-1 2.6-2.3 2.9V30c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1V15.7c-1.3-.3-2.3-1.5-2.3-2.9V6h.8z"/>
      <path d="M23.5 6c1.6 0 2.7 1.6 2.7 4.8V18h-1.6v12c0 .6-.5 1.1-1.1 1.1s-1.1-.5-1.1-1.1V18h-1.2V6h2.3z"/>
    </g>
  </svg>
`)

const RodapeContainer = styled.footer`
  width: 100%;
  margin-top: auto;
  background-color: ${variaveis.corFundoSecundario};
  background-image: url("data:image/svg+xml,${svgGarfoFacaSuave}");
  background-repeat: repeat;
  background-size: 36px 36px;
  padding: 40px 24px;
  text-align: center;
`

const LogoRodape = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${variaveis.corPrincipal};
  background-color: ${variaveis.corBranco};
  border: 2px solid ${variaveis.corPrincipal};
  padding: 6px 14px;
  font-weight: 900;
  font-size: 20px;
  letter-spacing: -0.02em;
  margin-bottom: 28px;
`

const RedesSociais = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 32px;

  a {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: ${variaveis.corPrincipal};
    display: inline-flex;
    align-items: center;
    justify-content: center;

    img {
      width: 12px;
      height: 12px;
      object-fit: contain;
    }
  }
`

const TextoRodape = styled.p`
  color: ${variaveis.corPrincipal};
  font-size: 12px;
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.5;
`

function IconeTalheresLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 3h1.6v6.2h1.6V3h1.6v6.2h1.6V3h1.6v7.4c0 2-1.3 3.7-3.2 4.2V21h-1.6v-6.4C6.3 14.1 5 12.4 5 10.4V3zm12.5 0c2.2 0 3.5 2.1 3.5 6.4v5.6h-2.1V21h-1.6v-6h-1.8V3h2z" />
    </svg>
  )
}

function Footer() {
  return (
    <RodapeContainer>
      <div className="container">
        <LogoRodape to="/">
          <span>efood</span>
          <IconeTalheresLogo />
        </LogoRodape>

        <RedesSociais aria-label="Redes sociais">
          <a href="#instagram" aria-label="Instagram">
            <img src={iconeInstagram} alt="Instagram" />
          </a>
          <a href="#facebook" aria-label="Facebook">
            <img src={iconeFacebook} alt="Facebook" />
          </a>
          <a href="#twitter" aria-label="Twitter">
            <img src={iconeTwitter} alt="Twitter" />
          </a>
        </RedesSociais>

        <TextoRodape>
          A efood é uma plataforma para divulgação de estabelecimentos, a
          responsabilidade pela entrega, qualidade dos produtos é toda do
          estabelecimento contratado.
        </TextoRodape>
      </div>
    </RodapeContainer>
  )
}

export default Footer