import restaurantesLocal, { Restaurante } from '../data/restaurantes'

const API_URL = 'https://api-ebac.vercel.app/api/efood/restaurantes'

export async function buscarRestaurantes(): Promise<Restaurante[]> {
  try {
    const resposta = await fetch(API_URL)
    if (!resposta.ok) {
      throw new Error('Falha ao carregar restaurantes da API')
    }

    const dados = await resposta.json()

    if (!Array.isArray(dados) || dados.length === 0) {
      return restaurantesLocal
    }

    return dados.map((item: any, index: number) => {
      const local = restaurantesLocal[index] ?? restaurantesLocal[0]
      const cardapioApi = Array.isArray(item.cardapio) ? item.cardapio : []

      return {
        id: item.id ?? local.id,
        titulo: item.titulo ?? local.titulo,
        destacado: Boolean(item.destacado),
        tipo: item.tipo ?? local.tipo,
        avaliacao: Number(item.avaliacao ?? local.avaliacao),
        descricao: item.descricao ?? local.descricao,
        imagem: item.capa ?? item.imagem ?? local.imagem,
        capa: item.capa ?? item.imagem ?? local.capa,
        cardapio:
          cardapioApi.length > 0
            ? cardapioApi.map((prato: any, pIndex: number) => {
                const pratoLocal =
                  local.cardapio[pIndex] ?? local.cardapio[0]
                return {
                  id: prato.id ?? pratoLocal.id,
                  nome: prato.nome ?? pratoLocal.nome,
                  descricao: prato.descricao ?? pratoLocal.descricao,
                  imagem: prato.foto ?? prato.imagem ?? pratoLocal.imagem,
                  foto: prato.foto ?? prato.imagem ?? pratoLocal.foto,
                  preco: Number(prato.preco ?? pratoLocal.preco),
                  porcao: prato.porcao ?? pratoLocal.porcao
                }
              })
            : local.cardapio
      }
    })
  } catch {
    return restaurantesLocal
  }
}