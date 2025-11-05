import { zodiacSigns } from './data';

function getZodiacSign(date: Date): string {
  const day = date.getDate();
  const month = date.getMonth() + 1;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Áries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Touro';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gêmeos';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Câncer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leão';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgem';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Escorpião';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagitário';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricórnio';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquário';
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Peixes';
  return 'Signo Desconhecido';
}

export function getStaticInterpretation(name: string, birthDate: Date): string {
  const sunSign = getZodiacSign(birthDate);
  const signInfo = zodiacSigns.find(sign => sign.name === sunSign);
  const signDescription = signInfo ? signInfo.description : 'Cada pessoa possui um mapa astral único, uma fotografia do céu no momento do seu nascimento.';

  const interpretation = `Olá, ${name}! Com o Sol em ${sunSign}, a essência da sua personalidade brilha com as características deste signo fascinante.

**Seu Signo Solar: ${sunSign}**
${signDescription}

**O Caminho à Frente:**
Lembre-se que o signo solar é apenas o começo da sua jornada astrológica. Outros posicionamentos, como o seu ascendente e a sua lua, pintam um retrato muito mais detalhado de quem você é. Use a energia do seu Sol como sua força principal, mas esteja aberto a explorar as outras nuances do seu ser.

Esta é uma interpretação básica para que você possa começar a se conectar com a linguagem dos astros. A astrologia é uma ferramenta poderosa para o autoconhecimento, e esperamos que esta pequena semente de sabedoria inspire você a mergulhar mais fundo no seu próprio universo.`;

  return interpretation;
}


export const tarotInterpretations = {
  "O Louco": "O Louco representa novos começos, fé no futuro e o potencial ilimitado. Ele o convida a dar um salto de fé, abraçar o desconhecido e confiar na jornada, mesmo que o caminho não esteja claro. Hoje, permita-se ser espontâneo e aberto a novas experiências. Sua aventura está apenas começando.",
  "O Mago": "O Mago é o mestre da manifestação, possuindo todas as ferramentas para transformar ideias em realidade. Ele simboliza poder, habilidade e concentração. Hoje, você tem o poder de criar a realidade que deseja. Foque sua intenção, use seus talentos e aja com confiança. O universo está pronto para cocriar com você.",
  "A Sacerdotisa": "A Sacerdotisa guarda os reinos do mistério, da intuição e do subconsciente. Ela o convida a olhar para dentro, ouvir sua voz interior e confiar nos seus instintos. Hoje, busque o silêncio e a quietude. As respostas que você procura não estão no mundo exterior, mas na sabedoria da sua alma.",
  "A Imperatriz": "A Imperatriz é a personificação da feminilidade, da criação, da abundância e da nutrição. Ela representa a fertilidade em todas as áreas da vida. Hoje, conecte-se com a natureza, cuide de si mesmo e dos outros, e permita que a beleza e a criatividade floresçam ao seu redor. É um dia para nutrir seus projetos e relacionamentos.",
  "O Imperador": "O Imperador simboliza autoridade, estrutura, estabilidade e liderança. Ele representa a ordem e o controle sobre o mundo material. Hoje, é um dia para ser disciplinado, organizado e assumir a responsabilidade. Estabeleça limites saudáveis e construa bases sólidas para seus objetivos.",
  "O Papa": "O Papa, ou Hierofante, representa tradição, conhecimento, instituições e a busca por um significado maior. Ele é um guia espiritual e um professor. Hoje, busque conselhos de pessoas mais experientes ou conecte-se com sistemas de crenças que lhe tragam conforto e orientação. É um dia para aprender e ensinar.",
  "Os Amantes": "Os Amantes simbolizam união, escolhas, relacionamentos e harmonia. Esta carta fala sobre a importância de alinhar suas ações com seus valores mais profundos. Hoje, você pode se deparar com uma escolha significativa, especialmente no amor ou em parcerias. Siga seu coração, mas não ignore sua razão.",
  "O Carro": "O Carro representa vitória, determinação, autocontrole e o avanço em direção a um objetivo. Ele mostra que, com foco e força de vontade, você pode superar obstáculos. Hoje, assuma as rédeas da sua vida. Defina uma direção clara e avance com confiança. O sucesso está ao seu alcance.",
  "A Justiça": "A Justiça simboliza equilíbrio, verdade, imparcialidade e a lei de causa e efeito. Ela nos lembra que nossas ações têm consequências e que a honestidade é fundamental. Hoje, busque a verdade e a clareza. Tome decisões justas e equilibradas, e assuma a responsabilidade pelos seus atos.",
  "O Eremita": "O Eremita representa a introspecção, a busca por sabedoria interior e o afastamento do mundo exterior. Ele é um farol de luz na escuridão da ignorância. Hoje, reserve um tempo para ficar sozinho, meditar e refletir. A orientação que você precisa virá de dentro.",
  "A Roda da Fortuna": "A Roda da Fortuna simboliza os ciclos da vida, o destino, as mudanças e os pontos de virada. Ela nos lembra que a vida está em constante movimento. Hoje, esteja preparado para mudanças inesperadas. A sorte pode virar a seu favor. Adapte-se ao fluxo e confie que tudo faz parte de um plano maior.",
  "A Força": "A Força não fala de poder bruto, mas de coragem interior, paciência, compaixão e domínio sobre os instintos. Ela mostra a capacidade de domar o 'animal' interior com gentileza. Hoje, enfrente seus medos com coragem e compaixão. Sua verdadeira força reside na sua gentileza e perseverança.",
  "O Enforcado": "O Enforcado representa sacrifício, novas perspectivas e a necessidade de deixar ir. Ele nos convida a ver as coisas de um ângulo diferente, mesmo que isso exija uma pausa ou uma rendição. Hoje, se sentir que está parado, tente mudar sua perspectiva. Solte o controle e veja o que acontece.",
  "A Morte": "A carta da Morte raramente significa uma morte literal. Ela simboliza o fim de um ciclo, transformação, mudança e renovação. É sobre deixar o velho ir para dar espaço ao novo. Hoje, abrace o fim de uma situação. A transformação é necessária para o seu crescimento.",
  "A Temperança": "A Temperança simboliza equilíbrio, moderação, paciência e a mistura de opostos para criar algo novo e harmonioso. Ela é a alquimia da alma. Hoje, busque o caminho do meio. Evite os extremos e encontre o equilíbrio em todas as áreas da sua vida. A paciência trará os melhores resultados.",
  "O Diabo": "O Diabo representa o apego, os vícios, os padrões negativos e a ilusão de estar preso. Ele aponta para as correntes que nós mesmos criamos. Hoje, examine o que está mantendo você acorrentado. Conscientize-se dos seus padrões limitantes para poder se libertar deles.",
  "A Torre": "A Torre simboliza uma mudança súbita, uma revelação chocante e a destruição de estruturas falsas. Embora possa ser assustadora, a Torre liberta você de ilusões. Hoje, esteja preparado para abalos. O que for destruído estava em uma base fraca e abrirá espaço para algo mais verdadeiro.",
  "A Estrela": "A Estrela é um símbolo de esperança, fé, inspiração e renovação espiritual. Ela aparece após a tempestade da Torre, trazendo calma e otimismo. Hoje, mantenha a esperança viva. Confie no futuro e no seu lugar no universo. Você está sendo guiado e protegido.",
  "A Lua": "A Lua representa a intuição, os sonhos, as ilusões e os medos ocultos. Ela ilumina o caminho do subconsciente. Hoje, preste atenção aos seus sonhos e à sua intuição. Nem tudo é o que parece. Navegue com cuidado pelas suas emoções e não deixe que o medo o domine.",
  "O Sol": "O Sol é a carta da alegria, do sucesso, da vitalidade e da clareza. Ele representa a realização e o brilho da consciência. Hoje, celebre suas conquistas e compartilhe sua luz com o mundo. Abrace a vida com otimismo e entusiasmo. É um dia de pura felicidade.",
  "O Julgamento": "O Julgamento simboliza o despertar, a ressurreição e a avaliação do passado. É um chamado para se libertar de velhas culpas e renascer para um novo nível de consciência. Hoje, você tem a chance de se perdoar e recomeçar. Atenda ao chamado da sua alma para uma vida mais autêntica.",
  "O Mundo": "O Mundo representa a conclusão bem-sucedida de um ciclo, a realização, a integração e a celebração. Você completou uma jornada importante e agora colhe os frutos. Hoje, celebre suas conquaras. Sinta a alegria da realização e prepare-se para o próximo grande ciclo da sua vida."
};
