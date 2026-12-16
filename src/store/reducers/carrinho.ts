export interface ItemCarrinho {
  id: number
  nome: string
  preco: number
  quantidade: number
}

const carrinhoState = {
  itens: [] as ItemCarrinho[]
}

export default carrinhoState