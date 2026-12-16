import {
  HeroHeader,
  HeroConteudo,
  LogoBadge,
  HeroTitulo,
  PerfilHeader,
  PerfilConteudo,
  LinkVoltar,
  CarrinhoTexto
} from './styles'

type Props = {
  variant?: 'home' | 'perfil'
  itensNoCarrinho?: number
}

const Header = ({ variant = 'home', itensNoCarrinho = 0 }: Props) => {
  if (variant === 'perfil') {
    return (
      <PerfilHeader>
        <PerfilConteudo>
          <LinkVoltar to="/">Restaurantes</LinkVoltar>
          <LogoBadge to="/" aria-label="efood - Página inicial">
            efood
            <span />
          </LogoBadge>
          <CarrinhoTexto>
            {itensNoCarrinho} produto(s) no carrinho
          </CarrinhoTexto>
        </PerfilConteudo>
      </PerfilHeader>
    )
  }

  return (
    <HeroHeader>
      <HeroConteudo>
        <LogoBadge to="/" aria-label="efood - Página inicial">
          efood
          <span />
        </LogoBadge>
        <HeroTitulo>
          Viva experiências gastronômicas no conforto da sua casa
        </HeroTitulo>
      </HeroConteudo>
    </HeroHeader>
  )
}

export default Header