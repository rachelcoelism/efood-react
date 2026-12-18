import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import { abrirCarrinho } from '../../store/reducers/carrinho'
import {
  BarraHeader,
  ConteudoHeader,
  MarcaEfood,
  SloganUnicaLinha,
  BotaoCarrinhoDestaque
} from './styles'

const Header = () => {
  const dispatch = useDispatch()
  const itens = useSelector((state: RootReducer) => state.carrinho.itens)

  const quantidadeTotal = itens.reduce((acc, item) => acc + item.quantidade, 0)

  return (
    <BarraHeader>
      <ConteudoHeader>
        <MarcaEfood href="#/">efood</MarcaEfood>

        <SloganUnicaLinha>
          Viva experiências gastronômicas no conforto da sua casa
        </SloganUnicaLinha>

        <BotaoCarrinhoDestaque
          type="button"
          onClick={() => dispatch(abrirCarrinho())}
        >
          Itens selecionados: {quantidadeTotal} — Carrinho
        </BotaoCarrinhoDestaque>
      </ConteudoHeader>
    </BarraHeader>
  )
}

export default Header