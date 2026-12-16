import restauranteJaponesImg from '../assets/images/restaurante-japones.png'
import sushiOmakaseImg from '../assets/images/Sushi-Omakase-restaurante-japones.png'
import salmonPokeImg from '../assets/images/Salmon-Poke-restaurante-japones.png'
import teriyakiSalmonImg from '../assets/images/Teriyaki-Salmon-restaurante-japones.png'
import gyozaImg from '../assets/images/Gyoza-restaurante-japones.png'
import shrimpTempuraImg from '../assets/images/Shrimp-Tempura-restaurante-japones.png'
import tunaTartareImg from '../assets/images/Tuna-Tartare-restaurante-japones.png'

import restauranteItalianoImg from '../assets/images/restaurante-italiano.png'
import lasagnaImg from '../assets/images/Lasagna-alla-Bolognese-restaurante-italiano.png'
import spaghettiCarbonaraImg from '../assets/images/Spaghetti-Carbonara-restaurante-italiano.png'
import gnocchiPestoImg from '../assets/images/Gnocchi-al-Pesto-restaurante-italiano.png'
import burrataImg from '../assets/images/Burrata-restaurante-italiano.png'
import ricottaRavioliImg from '../assets/images/Ricotta-Ravioli-restaurante-italiano.png'
import mushroomRisottoImg from '../assets/images/Mushroom-Risotto-restaurante-italiano.png'

import restauranteBurgerImg from '../assets/images/restaurante-burger.png'
import baconCheeseburgerImg from '../assets/images/Bacon-Cheeseburger-restaurante-burger.png'
import classicBurgerImg from '../assets/images/Classic-restaurante-burger.png'
import crispyBurgerImg from '../assets/images/Crispy-restaurante-burger.png'
import mushroomBurgerImg from '../assets/images/Mushroom-restaurante-burger.png'
import porkBurgerImg from '../assets/images/Pork-restaurante-burger.png'
import veggieBurgerImg from '../assets/images/Veggie-restaurante-burger.png'

import restauranteMexicanoImg from '../assets/images/restaurante-mexicano.png'
import tacosImg from '../assets/images/Tacos-restaurante-mexicano.png'
import quesadillaImg from '../assets/images/Quesadilla-restaurante-mexicano.png'
import enchiladasImg from '../assets/images/Enchiladas-restaurante-mexicano.png'
import chilaquilesImg from '../assets/images/Chilaquiles-restaurante-mexicano.png'
import mexicanBirriaImg from '../assets/images/Mexican-Birria-restaurante-mexicano.png'
import shrimpMexicanoImg from '../assets/images/Shrimp-restaurante-mexicano.png'

import restauranteBrasileiroImg from '../assets/images/restaurante-brasileiro.png'
import grilledPicanhaImg from '../assets/images/Grilled-Picanha-restaurante-brasileiro.png'
import moquecaImg from '../assets/images/Moqueca-restaurante-brasileiro.png'
import boboImg from '../assets/images/Bobo-restaurante-brasileiro.png'
import escondidinhoImg from '../assets/images/Escondidinho-restaurante-brasileiro.png'
import grilledFishImg from '../assets/images/Grilled-Fish-restaurante-brasileiro.png'
import porkBrasileiroImg from '../assets/images/Pork-restaurante-brasileiro.png'

import restaurantePadariaImg from '../assets/images/restaurante-padaria.png'
import fraisierImg from '../assets/images/Fraisier-restaurante-padaria.png'
import milleFeuilleImg from '../assets/images/Mille-feuille-restaurante-padaria.png'
import pistachioImg from '../assets/images/Pistachio-restaurante-padaria.png'
import chocolatePadariaImg from '../assets/images/Chocolate-restaurante-padaria.png'
import lemonPadariaImg from '../assets/images/Lemon-restaurante-padaria.png'

export interface Prato {
  id: number
  nome: string
  descricao: string
  porcao: string
  preco: number
  imagem: string
}

export interface Restaurante {
  id: number
  titulo: string
  categoria: string
  destaque?: boolean
  avaliacao: number
  descricao: string
  capa: string
  cardapio: Prato[]
}

export const restaurantes: Restaurante[] = [
  {
    id: 1,
    titulo: 'Hioki Sushi & Co.',
    categoria: 'Japonesa',
    destaque: true,
    avaliacao: 4.9,
    descricao:
      'Cortes frescos, molhos autorais e combinações vibrantes que unem tradição japonesa e frescor diário.',
    capa: restauranteJaponesImg,
    cardapio: [
      {
        id: 101,
        nome: 'Sushi Omakase Selection',
        descricao:
          'Seleção especial de sushis frescos preparados na hora com peixes selecionados e toque cítrico.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 74.9,
        imagem: sushiOmakaseImg
      },
      {
        id: 102,
        nome: 'Salmon Poke Bowl',
        descricao:
          'Salmão em cubos marinado, arroz temperado, vegetais crocantes e molho especial da casa.',
        porcao: 'Serve 1 pessoa',
        preco: 48.0,
        imagem: salmonPokeImg
      },
      {
        id: 103,
        nome: 'Teriyaki Salmon',
        descricao:
          'Filé de salmão grelhado glaceado ao molho teriyaki artesanal com acompanhamentos quentes.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 62.5,
        imagem: teriyakiSalmonImg
      },
      {
        id: 104,
        nome: 'Gyoza Crocante',
        descricao:
          'Pastéis orientais selados na chapa com recheio suculento e molho levemente picante.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 34.0,
        imagem: gyozaImg
      },
      {
        id: 105,
        nome: 'Shrimp Tempura',
        descricao:
          'Camarões empanados em massa leve e crocante com acompanhamento de legumes.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 56.0,
        imagem: shrimpTempuraImg
      },
      {
        id: 106,
        nome: 'Tuna Tartare',
        descricao:
          'Atum fresco picado na ponta da faca com temperos equilibrados e finalização aromática.',
        porcao: 'Serve 1 pessoa',
        preco: 52.0,
        imagem: tunaTartareImg
      }
    ]
  },
  {
    id: 2,
    titulo: 'La Dolce Trattoria',
    categoria: 'Italiana',
    destaque: false,
    avaliacao: 4.8,
    descricao:
      'Massas frescas, molhos encorpados e clássicos italianos feitos com ingredientes selecionados.',
    capa: restauranteItalianoImg,
    cardapio: [
      {
        id: 201,
        nome: 'Lasagna alla Bolognese',
        descricao:
          'Camadas de massa fresca intercaladas com ragu ao estilo bolonhesa, bechamel e queijo gratinado.',
        porcao: 'Serve 2 pessoas',
        preco: 68.0,
        imagem: lasagnaImg
      },
      {
        id: 202,
        nome: 'Spaghetti Carbonara',
        descricao:
          'Espaguete al dente envolvido em creme sedoso de gemas, queijo curado e pimenta-do-reino.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 54.0,
        imagem: spaghettiCarbonaraImg
      },
      {
        id: 203,
        nome: 'Gnocchi al Pesto',
        descricao:
          'Nhoques macios ao molho pesto fresco de manjericão, ervas aromáticas e toque de parmesão.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 51.0,
        imagem: gnocchiPestoImg
      },
      {
        id: 204,
        nome: 'Burrata Fresca',
        descricao:
          'Burrata cremosa acompanhada de tomates selecionados, azeite extravirgem e ervas.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 46.0,
        imagem: burrataImg
      },
      {
        id: 205,
        nome: 'Ricotta Ravioli',
        descricao:
          'Raviólis recheados com ricota cremosa e ervas servidos com molho leve e aromático.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 57.0,
        imagem: ricottaRavioliImg
      },
      {
        id: 206,
        nome: 'Mushroom Risotto',
        descricao:
          'Arroz arbóreo cozido lentamente com cogumelos selecionados e textura cremosa.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 59.0,
        imagem: mushroomRisottoImg
      }
    ]
  },
  {
    id: 3,
    titulo: 'Smash & Co.',
    categoria: 'Hambúrguer',
    destaque: true,
    avaliacao: 4.8,
    descricao:
      'Blends suculentos na chapa, pão macio e combinações cheias de personalidade para matar a fome.',
    capa: restauranteBurgerImg,
    cardapio: [
      {
        id: 301,
        nome: 'Bacon Cheeseburger',
        descricao:
          'Blend suculento, queijo derretido, fatias de bacon crocante e molho especial no pão brioche.',
        porcao: 'Serve 1 pessoa',
        preco: 42.0,
        imagem: baconCheeseburgerImg
      },
      {
        id: 302,
        nome: 'Classic Smash',
        descricao:
          'Clássico da casa com carne selada na chapa, queijo suculento e picles no ponto certo.',
        porcao: 'Serve 1 pessoa',
        preco: 36.0,
        imagem: classicBurgerImg
      },
      {
        id: 303,
        nome: 'Crispy Crunch Burger',
        descricao:
          'Textura crocante marcante, queijo fundido e molho cremoso em combinação equilibrada.',
        porcao: 'Serve 1 pessoa',
        preco: 44.0,
        imagem: crispyBurgerImg
      },
      {
        id: 304,
        nome: 'Mushroom Melt',
        descricao:
          'Cogumelos salteados, queijo cremoso e burger suculento em pão tostado na manteiga.',
        porcao: 'Serve 1 pessoa',
        preco: 43.0,
        imagem: mushroomBurgerImg
      },
      {
        id: 305,
        nome: 'Pork Especial',
        descricao:
          'Preparo especial com carne suína suculenta, toque defumado e molho exclusivo.',
        porcao: 'Serve 1 pessoa',
        preco: 41.0,
        imagem: porkBurgerImg
      },
      {
        id: 306,
        nome: 'Veggie House',
        descricao:
          'Opção vegetariana saborosa com burger artesanal, vegetais frescos e molho especial.',
        porcao: 'Serve 1 pessoa',
        preco: 38.0,
        imagem: veggieBurgerImg
      }
    ]
  },
  {
    id: 4,
    titulo: 'Casa Frida',
    categoria: 'Mexicana',
    destaque: false,
    avaliacao: 4.7,
    descricao:
      'Sabores intensos, tortillas frescas, especiarias marcantes e receitas clássicas da culinária mexicana.',
    capa: restauranteMexicanoImg,
    cardapio: [
      {
        id: 401,
        nome: 'Tacos Variados',
        descricao:
          'Tortillas recheadas com carnes temperadas, ervas frescas e molhos típicos da casa.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 45.0,
        imagem: tacosImg
      },
      {
        id: 402,
        nome: 'Quesadilla Dourada',
        descricao:
          'Tortilla tostada com recheio cremoso e queijo derretido, servida bem quente.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 39.0,
        imagem: quesadillaImg
      },
      {
        id: 403,
        nome: 'Enchiladas da Casa',
        descricao:
          'Tortillas enroladas cobertas com molho especial, gratinadas e cheias de sabor.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 49.0,
        imagem: enchiladasImg
      },
      {
        id: 404,
        nome: 'Chilaquiles Tradicionais',
        descricao:
          'Tortillas crocantes envoltas em molho saboroso com finalização cremosa e ervas.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 43.0,
        imagem: chilaquilesImg
      },
      {
        id: 405,
        nome: 'Mexican Birria',
        descricao:
          'Carne cozida lentamente com especiarias aromáticas e caldo intenso para acompanhar.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 58.0,
        imagem: mexicanBirriaImg
      },
      {
        id: 406,
        nome: 'Shrimp Mexican Bowl',
        descricao:
          'Camarões temperados ao estilo mexicano com acompanhamentos frescos e vibrantes.',
        porcao: 'Serve 1 pessoa',
        preco: 55.0,
        imagem: shrimpMexicanoImg
      }
    ]
  },
  {
    id: 5,
    titulo: 'Brasa & Raiz',
    categoria: 'Brasileira',
    destaque: false,
    avaliacao: 4.9,
    descricao:
      'Receitas brasileiras cheias de afeto, cortes na brasa e pratos tradicionais com toque contemporâneo.',
    capa: restauranteBrasileiroImg,
    cardapio: [
      {
        id: 501,
        nome: 'Grilled Picanha',
        descricao:
          'Corte suculento grelhado no ponto escolhido com acompanhamentos clássicos da casa.',
        porcao: 'Serve 2 pessoas',
        preco: 89.0,
        imagem: grilledPicanhaImg
      },
      {
        id: 502,
        nome: 'Moqueca Especial',
        descricao:
          'Moqueca aromática preparada com ingredientes frescos, leite de coco e temperos da região.',
        porcao: 'Serve 2 pessoas',
        preco: 78.0,
        imagem: moquecaImg
      },
      {
        id: 503,
        nome: 'Bobó Cremoso',
        descricao:
          'Creme aveludado e saboroso servido bem quente com acompanhamentos tradicionais.',
        porcao: 'Serve 2 pessoas',
        preco: 72.0,
        imagem: boboImg
      },
      {
        id: 504,
        nome: 'Escondidinho da Casa',
        descricao:
          'Purê cremoso gratinado cobrindo recheio bem temperado e suculento.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 47.0,
        imagem: escondidinhoImg
      },
      {
        id: 505,
        nome: 'Grilled Fish',
        descricao:
          'Peixe grelhado leve e saboroso acompanhado de guarnições frescas.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 64.0,
        imagem: grilledFishImg
      },
      {
        id: 506,
        nome: 'Pork na Brasa',
        descricao:
          'Corte suíno assado lentamente com temperos marcantes e guarnições da casa.',
        porcao: 'Serve 2 pessoas',
        preco: 66.0,
        imagem: porkBrasileiroImg
      }
    ]
  },
  {
    id: 6,
    titulo: 'Pâtisserie Lumière',
    categoria: 'Confeitaria',
    destaque: false,
    avaliacao: 4.8,
    descricao:
      'Sobremesas autorais, massas delicadas e doces irresistíveis para adoçar o seu dia.',
    capa: restaurantePadariaImg,
    cardapio: [
      {
        id: 601,
        nome: 'Fraisier de Morango',
        descricao:
          'Camadas delicadas de creme leve, morangos frescos e massa macia com acabamento elegante.',
        porcao: 'Serve 1 a 2 pessoas',
        preco: 29.0,
        imagem: fraisierImg
      },
      {
        id: 602,
        nome: 'Mille-Feuille Clássico',
        descricao:
          'Folhado crocante em camadas com creme suave e finalização delicada.',
        porcao: 'Serve 1 pessoa',
        preco: 26.0,
        imagem: milleFeuilleImg
      },
      {
        id: 603,
        nome: 'Torta de Pistache',
        descricao:
          'Creme intenso de pistache com base delicada e textura equilibrada.',
        porcao: 'Serve 1 pessoa',
        preco: 31.0,
        imagem: pistachioImg
      },
      {
        id: 604,
        nome: 'Chocolate Intenso',
        descricao:
          'Sobremesa rica em chocolate com textura cremosa para os apaixonados por cacau.',
        porcao: 'Serve 1 pessoa',
        preco: 25.0,
        imagem: chocolatePadariaImg
      },
      {
        id: 605,
        nome: 'Torta de Limão',
        descricao:
          'Equilíbrio refrescante entre base crocante e creme cítrico suave.',
        porcao: 'Serve 1 pessoa',
        preco: 24.0,
        imagem: lemonPadariaImg
      },
      {
        id: 606,
        nome: 'Degustação Doce',
        descricao:
          'Seleção especial da confeitaria para acompanhar café ou compartilhar.',
        porcao: 'Serve 2 pessoas',
        preco: 46.0,
        imagem: fraisierImg
      }
    ]
  }
]