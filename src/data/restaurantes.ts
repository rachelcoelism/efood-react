import imgJapones from '../assets/images/restaurante-japones.png'
import imgItaliano from '../assets/images/restaurante-italiano.png'
import imgBrasileiro from '../assets/images/restaurante-brasileiro.png'
import imgPadaria from '../assets/images/restaurante-padaria.png'
import imgBurger from '../assets/images/restaurante-burger.png'
import imgMexicano from '../assets/images/restaurante-mexicano.png'

import pratoGyoza from '../assets/images/Gyoza-restaurante-japones.png'
import pratoSushiOmakase from '../assets/images/Sushi-Omakase-restaurante-japones.png'
import pratoSalmonPoke from '../assets/images/Salmon-Poke-restaurante-japones.png'
import pratoTeriyaki from '../assets/images/Teriyaki-Salmon-restaurante-japones.png'
import pratoTempura from '../assets/images/Shrimp-Tempura-restaurante-japones.png'
import pratoTunaTartare from '../assets/images/Tuna-Tartare-restaurante-japones.png'

import pratoLasagna from '../assets/images/Lasagna-alla-Bolognese-restaurante-italiano.png'
import pratoCarbonara from '../assets/images/Spaghetti-Carbonara-restaurante-italiano.png'
import pratoBurrata from '../assets/images/Burrata-restaurante-italiano.png'
import pratoGnocchi from '../assets/images/Gnocchi-al-Pesto-restaurante-italiano.png'
import pratoRisotto from '../assets/images/Mushroom-Risotto-restaurante-italiano.png'
import pratoRavioli from '../assets/images/Ricotta-Ravioli-restaurante-italiano.png'

import pratoEscondidinho from '../assets/images/Escondidinho-restaurante-brasileiro.png'
import pratoMoqueca from '../assets/images/Moqueca-restaurante-brasileiro.png'
import pratoBobo from '../assets/images/Bobo-restaurante-brasileiro.png'
import pratoGrilledFish from '../assets/images/Grilled-Fish-restaurante-brasileiro.png'
import pratoGrilledPicanha from '../assets/images/Grilled-Picanha-restaurante-brasileiro.png'
import pratoPorkBr from '../assets/images/Pork-restaurante-brasileiro.png'

import pratoMilleFeuille from '../assets/images/Mille-feuille-restaurante-padaria.png'
import pratoLemon from '../assets/images/Lemon-restaurante-padaria.png'
import pratoPistachio from '../assets/images/Pistachio-restaurante-padaria.png'
import pratoChocolate from '../assets/images/Chocolate-restaurante-padaria.png'
import pratoFraisier from '../assets/images/Fraisier-restaurante-padaria.png'

import pratoBaconBurger from '../assets/images/Bacon-Cheeseburger-restaurante-burger.png'
import pratoClassicBurger from '../assets/images/Classic-restaurante-burger.png'
import pratoCrispyBurger from '../assets/images/Crispy-restaurante-burger.png'
import pratoMushroomBurger from '../assets/images/Mushroom-restaurante-burger.png'
import pratoPorkBurger from '../assets/images/Pork-restaurante-burger.png'
import pratoVeggieBurger from '../assets/images/Veggie-restaurante-burger.png'

import pratoEnchiladas from '../assets/images/Enchiladas-restaurante-mexicano.png'
import pratoQuesadilla from '../assets/images/Quesadilla-restaurante-mexicano.png'
import pratoTacos from '../assets/images/Tacos-restaurante-mexicano.png'
import pratoBirria from '../assets/images/Mexican-Birria-restaurante-mexicano.png'
import pratoChilaquiles from '../assets/images/Chilaquiles-restaurante-mexicano.png'
import pratoShrimpMex from '../assets/images/Shrimp-restaurante-mexicano.png'

export interface Prato {
  id: number
  nome: string
  descricao: string
  contexto?: string
  ingredientes?: string
  imagem: string
  foto: string
  preco: number
  porcao: string
}

export interface Restaurante {
  id: number
  titulo: string
  destacado?: boolean
  tipo: string
  avaliacao: number
  descricao: string
  imagem: string
  capa: string
  cardapio: Prato[]
}

const pratosJaponesa: Prato[] = [
  {
    id: 101,
    nome: 'Sushi Omakase',
    descricao:
      'Seleção especial de sushis e sashimis frescos preparados na hora pelo chef com cortes precisos, arroz temperado e acompanhamentos tradicionais.',
    imagem: pratoSushiOmakase,
    foto: pratoSushiOmakase,
    preco: 68.9,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 102,
    nome: 'Gyoza Oriental',
    descricao:
      'Pastéis japoneses dourados na chapa com recheio suculento, massa fina e molho especial da casa para abrir o apetite.',
    imagem: pratoGyoza,
    foto: pratoGyoza,
    preco: 32.0,
    porcao: '1 pessoa'
  },
  {
    id: 103,
    nome: 'Salmon Poke',
    descricao:
      'Bowl refrescante com salmão em cubos selecionados, arroz temperado, vegetais frescos e molho cítrico equilibrado.',
    imagem: pratoSalmonPoke,
    foto: pratoSalmonPoke,
    preco: 46.0,
    porcao: '1 pessoa'
  },
  {
    id: 104,
    nome: 'Teriyaki Salmon',
    descricao:
      'Salmão grelhado no ponto certo, glaceado com molho teriyaki artesanal e acompanhado de guarnições saborosas da casa.',
    imagem: pratoTeriyaki,
    foto: pratoTeriyaki,
    preco: 58.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 105,
    nome: 'Shrimp Tempura',
    descricao:
      'Camarões inteiros empanados em massa leve e super crocante, servidos quentinhos com molho tentsuyu tradicional.',
    imagem: pratoTempura,
    foto: pratoTempura,
    preco: 54.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 106,
    nome: 'Tuna Tartare',
    descricao:
      'Atum fresco picado na ponta da faca com temperos delicados, toque cítrico e textura leve para uma experiência sofisticada.',
    imagem: pratoTunaTartare,
    foto: pratoTunaTartare,
    preco: 49.9,
    porcao: '1 a 2 pessoas'
  }
]

const pratosItaliana: Prato[] = [
  {
    id: 201,
    nome: 'Lasagna alla Bolognese',
    descricao:
      'Massa fresca artesanal em camadas generosas com ragu encorpado cozido lentamente, molho branco e queijo gratinado.',
    imagem: pratoLasagna,
    foto: pratoLasagna,
    preco: 61.0,
    porcao: '2 pessoas'
  },
  {
    id: 202,
    nome: 'Spaghetti Carbonara',
    descricao:
      'Massa al dente envolvida em creme aveludado de gemas, queijo curado e pimenta-do-reino moída na hora.',
    imagem: pratoCarbonara,
    foto: pratoCarbonara,
    preco: 55.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 203,
    nome: 'Burrata Fresca',
    descricao:
      'Burrata cremosa e delicada servida com tomates selecionados, manjericão fresco e fio de azeite extravirgem.',
    imagem: pratoBurrata,
    foto: pratoBurrata,
    preco: 44.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 204,
    nome: 'Gnocchi al Pesto',
    descricao:
      'Nhoques macios que derretem na boca ao molho pesto de manjericão fresco, nozes e parmesão ralado.',
    imagem: pratoGnocchi,
    foto: pratoGnocchi,
    preco: 52.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 205,
    nome: 'Mushroom Risotto',
    descricao:
      'Risoto cremoso preparado lentamente com cogumelos selecionados, caldo aromático e finalização caprichada com queijo.',
    imagem: pratoRisotto,
    foto: pratoRisotto,
    preco: 59.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 206,
    nome: 'Ricotta Ravioli',
    descricao:
      'Raviólis recheados com ricota temperada e ervas, servidos com molho suave e aromático da trattoria.',
    imagem: pratoRavioli,
    foto: pratoRavioli,
    preco: 56.0,
    porcao: '1 a 2 pessoas'
  }
]

const pratosBrasileira: Prato[] = [
  {
    id: 301,
    nome: 'Escondidinho da Casa',
    descricao:
      'Purê cremoso e bem temperado gratinado com carne suculenta desfiada e camada dourada por cima.',
    imagem: pratoEscondidinho,
    foto: pratoEscondidinho,
    preco: 44.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 302,
    nome: 'Moqueca Tradicional',
    descricao:
      'Prato aromático e marcante preparado com peixe fresco, leite de coco, dendê e temperos clássicos brasileiros.',
    imagem: pratoMoqueca,
    foto: pratoMoqueca,
    preco: 72.0,
    porcao: '2 pessoas'
  },
  {
    id: 303,
    nome: 'Bobó Especial',
    descricao:
      'Creme saboroso e aveludado de mandioca com temperos da casa e acompanhamentos perfeitos para compartilhar.',
    imagem: pratoBobo,
    foto: pratoBobo,
    preco: 66.0,
    porcao: '2 pessoas'
  },
  {
    id: 304,
    nome: 'Grilled Fish',
    descricao:
      'Peixe grelhado no ponto certo com crosta leve e acompanhamentos frescos e coloridos para uma refeição equilibrada.',
    imagem: pratoGrilledFish,
    foto: pratoGrilledFish,
    preco: 54.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 305,
    nome: 'Grilled Picanha',
    descricao:
      'Corte grelhado suculento e macio, servido no ponto escolhido com guarnições clássicas da casa.',
    imagem: pratoGrilledPicanha,
    foto: pratoGrilledPicanha,
    preco: 79.9,
    porcao: '2 pessoas'
  },
  {
    id: 306,
    nome: 'Pork Brasileiro',
    descricao:
      'Corte suíno assado lentamente com temperos caseiros marcantes e acompanhamentos que completam o prato.',
    imagem: pratoPorkBr,
    foto: pratoPorkBr,
    preco: 49.0,
    porcao: '1 a 2 pessoas'
  }
]

const pratosPadaria: Prato[] = [
  {
    id: 401,
    nome: 'Mille-feuille',
    descricao:
      'Camadas crocantes de massa folhada intercaladas com creme delicado de confeitaria feito na casa.',
    imagem: pratoMilleFeuille,
    foto: pratoMilleFeuille,
    preco: 22.0,
    porcao: '1 pessoa'
  },
  {
    id: 402,
    nome: 'Torta de Limão',
    descricao:
      'Base amanteigada e crocante com creme cítrico equilibrado e acabamento delicado para acompanhar seu café.',
    imagem: pratoLemon,
    foto: pratoLemon,
    preco: 19.5,
    porcao: '1 pessoa'
  },
  {
    id: 403,
    nome: 'Doce de Pistache',
    descricao:
      'Sobremesa artesanal com sabor marcante de pistache, textura suave e apresentação caprichada da padaria.',
    imagem: pratoPistachio,
    foto: pratoPistachio,
    preco: 23.0,
    porcao: '1 pessoa'
  },
  {
    id: 404,
    nome: 'Especial de Chocolate',
    descricao:
      'Chocolate intenso e cremoso preparado diariamente na padaria para deixar qualquer pausa mais gostosa.',
    imagem: pratoChocolate,
    foto: pratoChocolate,
    preco: 20.0,
    porcao: '1 pessoa'
  },
  {
    id: 405,
    nome: 'Fraisier Artesanal',
    descricao:
      'Bolo delicado e fofinho com creme leve e frutas frescas selecionadas para uma sobremesa especial.',
    imagem: pratoFraisier,
    foto: pratoFraisier,
    preco: 24.0,
    porcao: '1 pessoa'
  },
  {
    id: 406,
    nome: 'Clássico da Boulangerie',
    descricao:
      'Seleção assada no dia com textura leve, miolo macio e aroma irresistível de manteiga fresca.',
    imagem: imgPadaria,
    foto: imgPadaria,
    preco: 18.0,
    porcao: '1 pessoa'
  }
]

const pratosBurger: Prato[] = [
  {
    id: 501,
    nome: 'Bacon Cheeseburger',
    descricao:
      'Blend suculento selado na chapa, queijo derretido, fatias de bacon crocante e pão macio levemente tostado.',
    imagem: pratoBaconBurger,
    foto: pratoBaconBurger,
    preco: 38.0,
    porcao: '1 pessoa'
  },
  {
    id: 502,
    nome: 'Classic Burger',
    descricao:
      'Hambúrguer clássico da casa com carne suculenta, queijo, salada fresca e molho especial que combina com tudo.',
    imagem: pratoClassicBurger,
    foto: pratoClassicBurger,
    preco: 34.0,
    porcao: '1 pessoa'
  },
  {
    id: 503,
    nome: 'Crispy Burger',
    descricao:
      'Textura crocante por fora e suculenta por dentro com finalização especial da casa e pão fresquinho.',
    imagem: pratoCrispyBurger,
    foto: pratoCrispyBurger,
    preco: 36.0,
    porcao: '1 pessoa'
  },
  {
    id: 504,
    nome: 'Mushroom Burger',
    descricao:
      'Hambúrguer artesanal com cogumelos refogados no ponto, queijo cremoso e temperos equilibrados.',
    imagem: pratoMushroomBurger,
    foto: pratoMushroomBurger,
    preco: 37.5,
    porcao: '1 pessoa'
  },
  {
    id: 505,
    nome: 'Pork Burger',
    descricao:
      'Burger com corte suíno bem temperado, suculento e finalizado com molho saboroso da casa.',
    imagem: pratoPorkBurger,
    foto: pratoPorkBurger,
    preco: 35.0,
    porcao: '1 pessoa'
  },
  {
    id: 506,
    nome: 'Veggie Burger',
    descricao:
      'Opção vegetariana saborosa e bem temperada com vegetais selecionados e pão macio da casa.',
    imagem: pratoVeggieBurger,
    foto: pratoVeggieBurger,
    preco: 33.0,
    porcao: '1 pessoa'
  }
]

const pratosMexicana: Prato[] = [
  {
    id: 601,
    nome: 'Tacos Mexicanos',
    descricao:
      'Tortilhas recheadas na hora com carnes temperadas, ervas frescas e molhos cheios de personalidade.',
    imagem: pratoTacos,
    foto: pratoTacos,
    preco: 36.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 602,
    nome: 'Enchiladas',
    descricao:
      'Tortilhas enroladas com recheio saboroso, cobertas com molho mexicano encorpado e queijo gratinado.',
    imagem: pratoEnchiladas,
    foto: pratoEnchiladas,
    preco: 42.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 603,
    nome: 'Quesadilla Especial',
    descricao:
      'Tortilha tostada na chapa com queijo bem derretido e recheio temperado na medida certa.',
    imagem: pratoQuesadilla,
    foto: pratoQuesadilla,
    preco: 34.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 604,
    nome: 'Mexican Birria',
    descricao:
      'Carne cozida lentamente com especiarias mexicanas, extremamente macia, suculenta e aromática.',
    imagem: pratoBirria,
    foto: pratoBirria,
    preco: 48.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 605,
    nome: 'Chilaquiles',
    descricao:
      'Tortilhas crocantes envolvidas em molho tradicional mexicano com finalização fresca e sabor marcante.',
    imagem: pratoChilaquiles,
    foto: pratoChilaquiles,
    preco: 39.0,
    porcao: '1 a 2 pessoas'
  },
  {
    id: 606,
    nome: 'Shrimp Mexicano',
    descricao:
      'Camarões temperados ao estilo mexicano com toque cítrico, ervas frescas e muito sabor.',
    imagem: pratoShrimpMex,
    foto: pratoShrimpMex,
    preco: 52.0,
    porcao: '1 a 2 pessoas'
  }
]

const restaurantes: Restaurante[] = [
  {
    id: 1,
    titulo: 'Hioki Sushi',
    destacado: true,
    tipo: 'Japonesa',
    avaliacao: 4.9,
    descricao:
      'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes preparados na hora.',
    imagem: imgJapones,
    capa: imgJapones,
    cardapio: pratosJaponesa
  },
  {
    id: 2,
    titulo: 'La Dolce Vita Trattoria',
    tipo: 'Italiana',
    avaliacao: 4.6,
    descricao:
      'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pratos gratinados e receitas cheias de tradição.',
    imagem: imgItaliano,
    capa: imgItaliano,
    cardapio: pratosItaliana
  },
  {
    id: 3,
    titulo: 'Sabor do Brasil',
    tipo: 'Brasileira',
    avaliacao: 4.8,
    descricao:
      'Clássicos da culinária brasileira preparados com ingredientes selecionados, temperos da casa e o aconchego que combina com qualquer dia da semana.',
    imagem: imgBrasileiro,
    capa: imgBrasileiro,
    cardapio: pratosBrasileira
  },
  {
    id: 4,
    titulo: 'Doce Encanto Boulangerie',
    tipo: 'Padaria',
    avaliacao: 4.7,
    descricao:
      'Pães de fermentação natural, massas folhadas, tortas artesanais e doces especiais para deixar seu café da manhã ou lanche ainda mais gostoso.',
    imagem: imgPadaria,
    capa: imgPadaria,
    cardapio: pratosPadaria
  },
  {
    id: 5,
    titulo: 'Casa do Burger',
    tipo: 'Burger',
    avaliacao: 4.8,
    descricao:
      'Hambúrgueres artesanais suculentos, pão macio e combinações caprichadas feitas na chapa para matar a fome no conforto de casa.',
    imagem: imgBurger,
    capa: imgBurger,
    cardapio: pratosBurger
  },
  {
    id: 6,
    titulo: 'Cantina Mexicana',
    tipo: 'Mexicana',
    avaliacao: 4.9,
    descricao:
      'Sabores intensos e coloridos da culinária mexicana com tacos, quesadillas e receitas especiais pensadas para compartilhar.',
    imagem: imgMexicano,
    capa: imgMexicano,
    cardapio: pratosMexicana
  }
]

export const restaurantesData = restaurantes

export default restaurantes