import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { restaurantesData, Prato } from '../data/restaurantes'
import { adicionarAoCarrinho } from '../store/reducers/carrinho'
import {
  SecaoCardapio,
  ContainerCardapio,
  BannerRestaurante,
  InfoRestaurante,
  LinkVoltar,
  TagCategoria,
  TituloSessaoPratos,
  GradePratos,
  CardPrato,
  LinhaPrecoPrato,
  AcoesPrato,
  BotaoDetalhes,
  BotaoAdicionar,
  ModalOverlay,
  ModalBox,
  BotaoFecharModal
} from './CardapioRestauranteStyles'

const CardapioRestaurante = () => {
  const { id } = useParams<{ id: string }>()
  const dispatch = useDispatch()
  const [pratoAberto, setPratoAberto] = useState<Prato | null>(null)

  const restaurante =
    restaurantesData.find((item) => String(item.id) === String(id)) ??
    restaurantesData[0]

  const formataPreco = (preco: number) =>
    preco.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })

  const handleAdicionarPrato = (prato: Prato) => {
    dispatch(
      adicionarAoCarrinho({
        id: prato.id,
        nome: prato.nome,
        preco: prato.preco,
        foto: prato.foto,
        descricao: prato.descricao,
        porcao: prato.porcao
      })
    )
    setPratoAberto(null)
  }

  return (
    <SecaoCardapio aria-label={`Cardápio de ${restaurante.titulo}`}>
      <ContainerCardapio>
        <BannerRestaurante>
          <img src={restaurante.capa} alt={restaurante.titulo} />
          <InfoRestaurante>
            <LinkVoltar>
              <Link to="/">← Voltar para restaurantes</Link>
            </LinkVoltar>
            <TagCategoria>{restaurante.tipo}</TagCategoria>
            <h2>{restaurante.titulo}</h2>
            <p>{restaurante.descricao}</p>
          </InfoRestaurante>
        </BannerRestaurante>

        <TituloSessaoPratos>Cardápio</TituloSessaoPratos>

        <GradePratos>
          {restaurante.cardapio.map((prato) => (
            <CardPrato key={prato.id}>
              <img src={prato.foto} alt={prato.nome} />
              <h4>{prato.nome}</h4>
              <p>{prato.descricao}</p>
              <LinhaPrecoPrato>
                <strong>{formataPreco(prato.preco)}</strong>
                <span>Porção: {prato.porcao}</span>
              </LinhaPrecoPrato>
              <AcoesPrato>
                <BotaoDetalhes
                  type="button"
                  onClick={() => setPratoAberto(prato)}
                >
                  Mais detalhes
                </BotaoDetalhes>
                <BotaoAdicionar
                  type="button"
                  onClick={() => handleAdicionarPrato(prato)}
                >
                  Adicionar ao carrinho
                </BotaoAdicionar>
              </AcoesPrato>
            </CardPrato>
          ))}
        </GradePratos>
      </ContainerCardapio>

      {pratoAberto && (
        <ModalOverlay onClick={() => setPratoAberto(null)}>
          <ModalBox
            role="dialog"
            aria-modal="true"
            onClick={(e: React.MouseEvent<HTMLDivElement>) =>
              e.stopPropagation()
            }
          >
            <BotaoFecharModal
              type="button"
              aria-label="Fechar detalhes do prato"
              onClick={() => setPratoAberto(null)}
            >
              ×
            </BotaoFecharModal>
            <img src={pratoAberto.foto} alt={pratoAberto.nome} />
            <div>
              <h3>{pratoAberto.nome}</h3>
              <p>{pratoAberto.descricao}</p>
              <span>Serve: {pratoAberto.porcao}</span>
              <BotaoAdicionar
                type="button"
                onClick={() => handleAdicionarPrato(pratoAberto)}
              >
                Adicionar ao carrinho - {formataPreco(pratoAberto.preco)}
              </BotaoAdicionar>
            </div>
          </ModalBox>
        </ModalOverlay>
      )}
    </SecaoCardapio>
  )
}

export default CardapioRestaurante