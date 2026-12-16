import imgItaliano from '../assets/images/restaurante-italiano.png'
import imgBurrata from '../assets/images/Burrata-restaurante-italiano.png'
import imgGnocchi from '../assets/images/Gnocchi-al-Pesto-restaurante-italiano.png'
import imgLasagna from '../assets/images/Lasagna-alla-Bolognese-restaurante-italiano.png'
import imgRisotto from '../assets/images/Mushroom-Risotto-restaurante-italiano.png'

import imgMexicano from '../assets/images/Tacos-restaurante-mexicano.png'
import imgQuesadilla from '../assets/images/Quesadilla-restaurante-mexicano.png'
import imgEnchiladas from '../assets/images/Enchiladas-restaurante-mexicano.png'
import imgChilaquiles from '../assets/images/Chilaquiles-restaurante-mexicano.png'

import imgBrasileiro from '../assets/images/restaurante-brasileiro.png'
import imgBobo from '../assets/images/Bobo-restaurante-brasileiro.png'
import imgEscondidinho from '../assets/images/Escondidinho-restaurante-brasileiro.png'
import imgPicanha from '../assets/images/Grilled-Picanha-restaurante-brasileiro.png'
import imgPeixe from '../assets/images/Grilled-Fish-restaurante-brasileiro.png'

import imgBurger from '../assets/images/restaurante-burger.png'
import imgBaconBurger from '../assets/images/Bacon-Cheeseburger-restaurante-burger.png'
import imgClassicBurger from '../assets/images/Classic-restaurante-burger.png'
import imgCrispyBurger from '../assets/images/Crispy-restaurante-burger.png'
import imgMushroomBurger from '../assets/images/Mushroom-restaurante-burger.png'

import imgGyoza from '../assets/images/Gyoza-restaurante-japones.png'

import imgChocolate from '../assets/images/Chocolate-restaurante-padaria.png'
import imgFraisier from '../assets/images/Fraisier-restaurante-padaria.png'
import imgLemon from '../assets/images/Lemon-restaurante-padaria.png'
import imgPistachio from '../assets/images/Pistachio-restaurante-padaria.png'

export interface Prato {
  id: number
  foto: string
  preco: number
  nome: string
  descricao: string
  porcao: string
}

export interface Restaurante {
  id: number
  titulo: string
  destacado: boolean
  tipo: string
  avaliacao: number
  descricao: string
  capa: string
  cardapio: Prato[]
}

export const restaurantesData: Restaurante[] = [
  {
    id: 1,
    titulo: 'Trattoria Burrata',
    destacado: true,
    tipo: 'Italiana',
    avaliacao: 4.9,
    descricao: 'Massas frescas e clássicos italianos preparados na hora.',
    capa: imgItaliano,
    cardapio: [
      {
        id: 101,
        foto: imgBurrata,
        preco: 46.9,
        nome: 'Burrata Clássica',
        descricao: 'Burrata cremosa servida com tomate fresco e ervas.',
        porcao: '1 a 2 pessoas'
      },
      {
        id: 102,
        foto: imgGnocchi,
        preco: 44.0,
        nome: 'Gnocchi al Pesto',
        descricao: 'Nhoque macio envolvido em molho pesto fresco.',
        porcao: '1 pessoa'
      },
      {
        id: 103,
        foto: imgLasagna,
        preco: 49.9,
        nome: 'Lasagna alla Bolognese',
        descricao: 'Camadas de massa, ragu encorpado e queijo gratinado.',
        porcao: '1 a 2 pessoas'
      },
      {
        id: 104,
        foto: imgRisotto,
        preco: 52.0,
        nome: 'Risotto de Cogumelos',
        descricao: 'Arroz cremoso com cogumelos salteados e ervas.',
        porcao: '1 pessoa'
      }
    ]
  },
  {
    id: 2,
    titulo: 'Casa Frida Mexicana',
    destacado: false,
    tipo: 'Mexicana',
    avaliacao: 4.8,
    descricao: 'Tortilhas, carnes temperadas e sabores intensos do México.',
    capa: imgMexicano,
    cardapio: [
      {
        id: 201,
        foto: imgMexicano,
        preco: 42.0,
        nome: 'Tacos da Casa',
        descricao: 'Tortilhas recheadas com carne temperada e molho especial.',
        porcao: '1 a 2 pessoas'
      },
      {
        id: 202,
        foto: imgQuesadilla,
        preco: 39.9,
        nome: 'Quesadilla Dourada',
        descricao: 'Tortilha tostada na chapa com queijo derretido.',
        porcao: '1 pessoa'
      },
      {
        id: 203,
        foto: imgEnchiladas,
        preco: 47.5,
        nome: 'Enchiladas Tradicionais',
        descricao: 'Tortilhas enroladas com molho temperado e queijo.',
        porcao: '1 a 2 pessoas'
      },
      {
        id: 204,
        foto: imgChilaquiles,
        preco: 38.0,
        nome: 'Chilaquiles Crocantes',
        descricao: 'Tortilhas crocantes com molho, queijo e ervas.',
        porcao: '1 pessoa'
      }
    ]
  },
  {
    id: 3,
    titulo: 'Sabor do Brasil',
    destacado: true,
    tipo: 'Brasileira',
    avaliacao: 4.9,
    descricao: 'Pratos da cozinha brasileira com cortes grelhados e clássicos.',
    capa: imgBrasileiro,
    cardapio: [
      {
        id: 301,
        foto: imgBobo,
        preco: 54.0,
        nome: 'Bobó Especial',
        descricao: 'Creme aveludado com camarão temperado e ervas.',
        porcao: '1 a 2 pessoas'
      },
      {
        id: 302,
        foto: imgEscondidinho,
        preco: 45.9,
        nome: 'Escondidinho Cremoso',
        descricao: 'Carne desfiada coberta por purê cremoso gratinado.',
        porcao: '1 a 2 pessoas'
      },
      {
        id: 303,
        foto: imgPicanha,
        preco: 68.0,
        nome: 'Picanha Grelhada',
        descricao: 'Corte grelhado no ponto com acompanhamentos da casa.',
        porcao: '2 pessoas'
      },
      {
        id: 304,
        foto: imgPeixe,
        preco: 56.0,
        nome: 'Peixe Grelhado',
        descricao: 'Filé grelhado com creme suave e legumes.',
        porcao: '1 a 2 pessoas'
      }
    ]
  },
  {
    id: 4,
    titulo: 'Craft Burger House',
    destacado: false,
    tipo: 'Hambúrguer',
    avaliacao: 4.7,
    descricao: 'Hambúrgueres artesanais suculentos com blends grelhados.',
    capa: imgBurger,
    cardapio: [
      {
        id: 401,
        foto: imgBaconBurger,
        preco: 38.9,
        nome: 'Bacon Cheeseburger',
        descricao: 'Blend suculento, bacon crocante, queijo e molho da casa.',
        porcao: '1 pessoa'
      },
      {
        id: 402,
        foto: imgClassicBurger,
        preco: 36.5,
        nome: 'Classic Duplo',
        descricao: 'Dois discos grelhados no ponto, queijo e pão macio.',
        porcao: '1 pessoa'
      },
      {
        id: 403,
        foto: imgCrispyBurger,
        preco: 37.9,
        nome: 'Crispy Especial',
        descricao: 'Empanado crocante, salada fresca e molho especial.',
        porcao: '1 pessoa'
      },
      {
        id: 404,
        foto: imgMushroomBurger,
        preco: 41.0,
        nome: 'Burger Cogumelos',
        descricao: 'Hambúrguer artesanal com cogumelos salteados e queijo.',
        porcao: '1 pessoa'
      }
    ]
  },
  {
    id: 5,
    titulo: 'Kuro Izakaya',
    destacado: false,
    tipo: 'Japonesa',
    avaliacao: 4.8,
    descricao: 'Preparos orientais com gyozas dourados e sabores marcantes.',
    capa: imgGyoza,
    cardapio: [
      {
        id: 501,
        foto: imgGyoza,
        preco: 34.9,
        nome: 'Gyoza Dourado',
        descricao: 'Pastéis orientais selados na chapa com molho especial.',
        porcao: '1 a 2 pessoas'
      }
    ]
  },
  {
    id: 6,
    titulo: 'Atelier Pâtisserie',
    destacado: true,
    tipo: 'Padaria & Doces',
    avaliacao: 4.9,
    descricao: 'Confeitaria artesanal com chocolate, frutas e pistache.',
    capa: imgChocolate,
    cardapio: [
      {
        id: 601,
        foto: imgChocolate,
        preco: 26.9,
        nome: 'Vulcão de Chocolate',
        descricao: 'Bolo de chocolate intenso com centro cremoso.',
        porcao: '1 pessoa'
      },
      {
        id: 602,
        foto: imgFraisier,
        preco: 29.9,
        nome: 'Fraisier de Morango',
        descricao: 'Camadas delicadas com creme suave e morangos.',
        porcao: '1 pessoa'
      },
      {
        id: 603,
        foto: imgLemon,
        preco: 24.9,
        nome: 'Torta de Limão',
        descricao: 'Base crocante com creme cítrico equilibrado.',
        porcao: '1 pessoa'
      },
      {
        id: 604,
        foto: imgPistachio,
        preco: 31.0,
        nome: 'Entremet de Pistache',
        descricao: 'Sobremesa refinada com sabor marcante de pistache.',
        porcao: '1 pessoa'
      }
    ]
  }
]