import { TagContainer, TagVariant } from './styles'

type Props = {
  children: string
  variant?: TagVariant
}

const Tag = ({ children, variant = 'primary' }: Props) => (
  <TagContainer $variant={variant}>{children}</TagContainer>
)

export default Tag