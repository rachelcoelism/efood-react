import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import {
  fecharCarrinho,
  removerDoCarrinho,
  limparCarrinho,
  ItemCarrinho
} from '../../store/reducers/carrinho'
import {
  Overlay,
  PainelCarrinho,
  CabecalhoCarrinho,
  BotaoFechar,
  ListaItensCarrinho,
  ItemCardCarrinho,
  BotaoRemoverItem,
  RodapeCarrinho,
  LinhaTotal,
  BotaoFinalizar,
  CarrinhoVazio
} from './styles'

export const formataPreco = (preco = 0) =>
  preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

const Carrinho = () => {
  const dispatch = useDispatch()
  const { itens, isOpen } = useSelector((state: RootReducer) => state.carrinho)
  const [pedidoConcluido, setPedidoConcluido] = useState(false)

  if (!isOpen) {
    return null
  }

  const valorTotal = itens.reduce(
    (soma: number, item: ItemCarrinho) => soma + item.preco * item.quantidade,
    0
  )

  const handleFinalizar = () => {
    dispatch(limparCarrinho())
    setPedidoConcluido(true)
  }

  const handleFechar = () => {
    setPedidoConcluido(false)
    dispatch(fecharCarrinho())
  }

  return (
    <Overlay onClick={handleFechar}>
      <PainelCarrinho
        onClick={(e: React.MouseEvent<HTMLElement>) => e.stopPropagation()}
      >
        <CabecalhoCarrinho>
          <h2>Seu Carrinho</h2>
          <BotaoFechar type="button" onClick={handleFechar}>
            Fechar
          </BotaoFechar>
        </CabecalhoCarrinho>

        {itens.length > 0 ? (
          <>
            <ListaItensCarrinho>
              {itens.map((item: ItemCarrinho) => (
                <ItemCardCarrinho key={item.id}>
                  <img src={item.foto} alt={item.nome} />
                  <div>
                    <h3>{item.nome}</h3>
                    <span>{formataPreco(item.preco * item.quantidade)}</span>
                    <small>Quantidade: {item.quantidade}</small>
                  </div>
                  <BotaoRemoverItem
                    type="button"
                    onClick={() => dispatch(removerDoCarrinho(item.id))}
                  >
                    Remover
                  </BotaoRemoverItem>
                </ItemCardCarrinho>
              ))}
            </ListaItensCarrinho>

            <RodapeCarrinho>
              <LinhaTotal>
                <span>Valor total</span>
                <strong>{formataPreco(valorTotal)}</strong>
              </LinhaTotal>
              <BotaoFinalizar type="button" onClick={handleFinalizar}>
                Finalizar pedido
              </BotaoFinalizar>
            </RodapeCarrinho>
          </>
        ) : (
          <CarrinhoVazio>
            {pedidoConcluido
              ? 'Pedido realizado com sucesso! Seu carrinho agora está vazio.'
              : 'Seu carrinho está vazio. Adicione um prato para começar.'}
          </CarrinhoVazio>
        )}
      </PainelCarrinho>
    </Overlay>
  )
}

export default Carrinho