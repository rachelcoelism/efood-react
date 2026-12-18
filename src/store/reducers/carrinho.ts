import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ItemCarrinho {
  id: number
  nome: string
  preco: number
  foto: string
  descricao?: string
  porcao?: string
  quantidade: number
}

interface CarrinhoState {
  itens: ItemCarrinho[]
  isOpen: boolean
}

const initialState: CarrinhoState = {
  itens: [],
  isOpen: false
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    abrirCarrinho: (state) => {
      state.isOpen = true
    },
    fecharCarrinho: (state) => {
      state.isOpen = false
    },
    adicionarAoCarrinho: (
      state,
      action: PayloadAction<Omit<ItemCarrinho, 'quantidade'>>
    ) => {
      const existente = state.itens.find((item) => item.id === action.payload.id)
      if (existente) {
        existente.quantidade += 1
      } else {
        state.itens.push({ ...action.payload, quantidade: 1 })
      }
      state.isOpen = true
    },
    removerDoCarrinho: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((item) => item.id !== action.payload)
    },
    limparCarrinho: (state) => {
      state.itens = []
    }
  }
})

export const {
  abrirCarrinho,
  fecharCarrinho,
  adicionarAoCarrinho,
  removerDoCarrinho,
  limparCarrinho
} = carrinhoSlice.actions

export default carrinhoSlice.reducer