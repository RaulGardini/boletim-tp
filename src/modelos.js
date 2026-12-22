// Cada modelo de boletim: título, tema de cores, notas e critérios.
// O id e as chaves dos critérios são usados para salvar os dados: não mude depois de publicado.

// [valor, legenda, símbolo]
const NOTAS_EMOJI = [
  ['S', 'Sempre', '⭐'],
  ['Q', 'Quase sempre', '😊'],
  ['A', 'Às vezes', '🔁'],
  ['D', 'Em desen\u00ADvolvimento', '🌿'],
]
const NOTAS_ESTRELAS = [
  ['3', '★★★'],
  ['2', '★★'],
  ['1', '★'],
]
const NOTAS_TEXTO = [
  ['E', 'Excelente'],
  ['B', 'Bom'],
  ['D', 'Em desen\u00ADvolvimento'],
]

export const MODELOS = [
  {
    id: 'baby1',
    nome: 'Babyzinho e Baby 1',
    tema: 'azul',
    notas: NOTAS_EMOJI,
    secoes: [
      {
        titulo: '1. Coordenação e Movimento',
        criterios: [
          ['caminha', 'Caminha e corre com controle do corpo'],
          ['salta', 'Salta com os dois pés juntos'],
          ['coordena', 'Coordena braços e pernas no exercício'],
          ['equilibrio', 'Mantém equilíbrio em um pé'],
        ],
      },
      {
        titulo: '2. Musicalidade e Expressão',
        criterios: [
          ['ritmo', 'Reconhece e segue o ritmo da música'],
          ['suavidade', 'Faz movimentos com suavidade e fluidez'],
          ['alegria', 'Demonstra alegria ao dançar'],
        ],
      },
      {
        titulo: '3. Participação e Comportamento',
        criterios: [
          ['instrucoes', 'Segue as instruções da professora'],
          ['interesse', 'Demonstra interesse e atenção'],
          ['colegas', 'Interage bem com os colegas'],
          ['autonomia', 'Demonstra autonomia nas pequenas tarefas'],
        ],
      },
    ],
  },
  {
    id: 'baby2',
    nome: 'Baby 2 e Preliminar 2',
    tema: 'ouro',
    notas: NOTAS_ESTRELAS,
    secoes: [
      {
        titulo: '1. Postura e Posições Básicas',
        criterios: [
          ['postura', 'Mantém a postura alinhada (costas retas e ombros baixos)'],
          ['pes', 'Reconhece e faz as posições dos pés (1ª e 2ª posição)'],
          ['bracos', 'Faz as posições de braços (preparatória, 1ª e 2ª posição)'],
          ['pontaflex', 'Estica e flexiona os pés corretamente (ponta e flex)'],
        ],
      },
      {
        titulo: '2. Coordenação e Movimento',
        criterios: [
          ['demiplie', 'Faz o demi-plié com os joelhos abertos sobre os pés'],
          ['meiaponta', 'Equilibra-se na meia-ponta e em um pé só (passé)'],
          ['saute', 'Salta com os pés juntos e esticados no ar (sauté)'],
          ['deslocamentos', 'Faz os deslocamentos: marcha na meia-ponta, galope e chassé'],
        ],
      },
      {
        titulo: '3. Musicalidade e Expressão',
        criterios: [
          ['contagem', 'Acompanha a contagem da professora (de 1 a 8)'],
          ['sequencias', 'Memoriza pequenas sequências e o nome de alguns passos'],
          ['expressao', 'Dança com expressão, leveza e alegria'],
        ],
      },
      {
        titulo: '4. Participação e Comportamento',
        criterios: [
          ['frequencia', 'Frequência e pontualidade nas aulas'],
          ['atencao', 'Presta atenção, segue as instruções e espera a sua vez'],
          ['respeito', 'Respeita a professora e os colegas'],
          ['autonomia', 'Autonomia: uniforme completo, coque e cuidado com as sapatilhas'],
        ],
      },
    ],
  },
  {
    id: 'preliminares',
    nome: 'Preliminares',
    tema: 'ouro',
    notas: NOTAS_TEXTO,
    secoes: [
      {
        titulo: '1. Disciplina e Participação',
        criterios: [
          ['assiduidade', 'Assiduidade e pontualidade'],
          ['disciplina', 'Disciplina (uniforme completo, coque, postura em sala)'],
          ['concentracao', 'Concentração e atenção às correções da professora'],
          ['dedicacao', 'Dedicação e esforço (faz a aula com vontade)'],
        ],
      },
      {
        titulo: '2. Técnica e Postura',
        criterios: [
          ['alinhamento', 'Alinhamento postural e en dehors (rotação das pernas)'],
          ['posicoes', 'Posições de pés (1ª a 5ª) e port de bras'],
          ['flexibilidade', 'Flexibilidade e alongamento'],
          ['equilibrio', 'Equilíbrio e coordenação de braços e pernas'],
        ],
      },
      {
        titulo: '3. Exercícios de Barra e Centro',
        criterios: [
          ['plies', 'Pliés e relevés'],
          ['tendus', 'Battements tendus e jetés'],
          ['rond', 'Rond de jambe à terre'],
          ['adagio', 'Adágio e pequenos saltos (sautés e changements)'],
        ],
      },
      {
        titulo: '4. Musicalidade e Expressão',
        criterios: [
          ['musicalidade', 'Musicalidade (ritmo, contagem e frases musicais)'],
          ['sequencias', 'Memoriza sequências e o nome dos passos em francês'],
          ['deslocamentos', 'Deslocamentos e diagonais (chassé, pas de bourrée, piqué)'],
          ['expressao', 'Expressão artística e presença ao dançar'],
        ],
      },
    ],
  },
  {
    // Primeiro boletim publicado. Só aparece em aparelhos que já têm alunas salvas nele.
    id: 'antigo',
    nome: 'Boletim anterior',
    tema: 'ouro',
    antigo: true,
    notas: NOTAS_TEXTO,
    secoes: [
      {
        titulo: '1. Coordenação e Movimento',
        criterios: [
          ['assiduidade', 'Assiduidade (frequência)'],
          ['disciplina', 'Disciplina (uniforme completo, postura em sala, respeito com a professora e os bailarinos)'],
          ['participacao', 'Participação/Concentração (estar em sala atenta, saber e decorar os nomes dos passos)'],
          ['dedicacao', 'Dedicação e esforço (fazer a aula com vontade)'],
          ['musicalidade', 'Musicalidade (ritmo e contagem)'],
          ['equilibrio', 'Equilíbrio/coordenação braços e pernas'],
          ['flexibilidade', 'Flexibilidade'],
        ],
      },
      {
        titulo: '2. Exercícios de Barra e Centro',
        criterios: [
          ['plies', 'Exercícios de Pliés'],
          ['tendus', 'Exercícios de Tendus/Jeté'],
          ['rond', 'Exercícios Rond de jambe'],
          ['adagio', 'Exercícios de Adágio'],
        ],
      },
    ],
  },
]
