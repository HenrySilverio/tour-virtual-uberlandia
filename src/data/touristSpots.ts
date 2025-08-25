import { TouristSpot } from '@/types';

export const touristSpots: TouristSpot[] = [
  {
    id: 'museu-municipal',
    name: 'Museu Municipal',
    description: 'O Museu Municipal de Uberlândia está localizado no histórico Palácio dos Leões, um marco arquitetônico da cidade.',
    historicalInfo: 'O Palácio dos Leões foi projetado e construído no biênio 1916-1917, por Cypriano D\'el Fávero para abrigar o Paço Municipal. Foi inaugurado em 11 de novembro de 1917. Abrigou a Prefeitura até 1966 e a Câmara até 1993. Em 1994 a Secretaria de Cultura deu início às ações para a nova destinação do prédio como museu. O acervo é originário da coleção de Argemiro Costa, funcionário do Funrural, que guardou objetos antigos durante certo período de sua vida. O museu apresenta a exposição de longa duração "Nossas Raízes", que lança um olhar sobre o processo de formação do município de Uberlândia.',
    image: '/images/museu-municipal.jpg',
    location: 'Praça Clarimundo Carneiro, região central',
    yearBuilt: 1917
  },
  {
    id: 'teatro-municipal',
    name: 'Teatro Municipal',
    description: 'Uma obra arquitetônica de Oscar Niemeyer que se tornou ícone cultural da cidade.',
    historicalInfo: 'O Teatro Municipal de Uberlândia foi projetado pelo renomado arquiteto Oscar Niemeyer em 1989 e inaugurado em 20 de dezembro de 2012. Trata-se de um marco artístico, histórico e arquitetônico para a cidade. A construção teve início há mais de 20 anos, mas sua história remonta ao ano de 1989. O teatro é um elemento fundamental na formação da identidade cultural da cidade de Uberlândia, manifestando expressivo valor arquitetônico e urbanístico. Desde sua inauguração, o Teatro Municipal recebeu mais de 1.000 espetáculos inesquecíveis, contribuindo significativamente para a disseminação da cultura na região.',
    image: '/images/teatro-municipal.jpg',
    location: 'Av. Rondon Pacheco, 7070',
    yearBuilt: 2012
  },
  {
    id: 'mercado-municipal',
    name: 'Mercado Municipal',
    description: 'Patrimônio histórico e cultural que preserva as tradições e sabores de Uberlândia.',
    historicalInfo: 'O Mercado Municipal de Uberlândia foi construído em 1944 durante o mandato do prefeito Vasconcelos Costa. Inicialmente, o mercado servia como centro atacadista até 1977, quando o comércio foi transferido para a Ceasa. O Mercado foi construído para abrigar o comércio local de hortifrutigranjeiro e funcionou por mais de seis décadas nesta função. Situado à Rua Olegário Maciel, nº 255, esquina com Avenida Getúlio Vargas, o prédio é tombado como Patrimônio Cultural do município. Após revitalização em 2009, ganhou o Espaço Cultural, tornando-se um local que preserva a cultura do povo mineiro nos detalhes, oferecendo produtos típicos da região e apresentações culturais.',
    image: '/images/mercado-municipal.jpg',
    location: 'Rua Olegário Maciel, 255',
    yearBuilt: 1944
  }
];

