import {
  FooterContainer,
  FooterConteudo,
  FooterLogo,
  RedesLista,
  RedeLink,
  FooterAviso
} from './styles'

const Footer = () => (
  <FooterContainer>
    <FooterConteudo>
      <FooterLogo to="/" aria-label="efood - Página inicial">
        efood
        <span />
      </FooterLogo>

      <RedesLista aria-label="Redes sociais">
        <li>
          <RedeLink
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
            </svg>
          </RedeLink>
        </li>
        <li>
          <RedeLink
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M14 8H16.5V4.5H13.5C10.9 4.5 9.5 6.1 9.5 8.8V11H7V14.5H9.5V20H13V14.5H15.8L16.3 11H13V9C13 8.3 13.3 8 14 8Z"
                fill="currentColor"
              />
            </svg>
          </RedeLink>
        </li>
        <li>
          <RedeLink
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            title="X"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 4L10.6 12.8L4 20H6.3L11.7 14.1L16.1 20H20L13.1 10.8L19.3 4H17L12 9.4L7.9 4H4Z"
                fill="currentColor"
              />
            </svg>
          </RedeLink>
        </li>
      </RedesLista>

      <FooterAviso>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade dos produtos é toda do
        estabelecimento contratado. © {new Date().getFullYear()} efood.
      </FooterAviso>
    </FooterConteudo>
  </FooterContainer>
)

export default Footer