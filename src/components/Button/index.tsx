import { ButtonContainer, ButtonLink, ButtonVariant } from './styles'

type Props = {
  type: 'button' | 'link'
  title: string
  to?: string
  onClick?: () => void
  children: string
  variant?: ButtonVariant
  fullWidth?: boolean
}

const Button = ({
  type,
  title,
  to,
  onClick,
  children,
  variant = 'primary',
  fullWidth = false
}: Props) => {
  if (type === 'button') {
    return (
      <ButtonContainer
        type="button"
        title={title}
        onClick={onClick}
        $variant={variant}
        $fullWidth={fullWidth}
      >
        {children}
      </ButtonContainer>
    )
  }

  return (
    <ButtonLink
      to={to as string}
      title={title}
      $variant={variant}
      $fullWidth={fullWidth}
    >
      {children}
    </ButtonLink>
  )
}

export default Button