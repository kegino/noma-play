import imgInstalar from "@/assets/blog/noma-play-como-instalar-e-ativar-passo-a-passo.webp";
import imgSmartTv from "@/assets/blog/noma-play-smart-tv-samsung-lg-android-tv.webp";
import imgTvBox from "@/assets/blog/noma-play-tv-box-fire-stick-guia-completo.webp";
import imgRede4k from "@/assets/blog/noma-play-4k-h265-sem-travar-dicas-rede.webp";
import imgValeAPena from "@/assets/blog/noma-play-vale-a-pena-recursos-epg-vod.webp";
import type { FaqItem } from "./faq";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  body: string[];
  faq: FaqItem[];
}

export const POSTS: BlogPost[] = [
  {
    slug: "noma-play-como-instalar-e-ativar-passo-a-passo",
    title: "Noma Play: como instalar, configurar e ativar em poucos minutos",
    description:
      "Aprenda o passo a passo completo para baixar, configurar e ativar o Noma Play com sua lista 4K na Smart TV, TV Box ou celular sem complicação.",
    image: imgInstalar,
    imageAlt: "Tutorial passo a passo para instalar e ativar o aplicativo Noma Play em 4K",
    date: "2026-12-03",
    author: "Equipe Noma Play",
    readTime: "6 min",
    category: "Tutoriais",
    body: [
      "Configurar um novo aplicativo de streaming costuma parecer técnico à primeira vista, mas no Noma Play todo o processo foi simplificado para funcionar em poucos minutos — mesmo para quem nunca configurou uma lista IPTV antes. Com o aparelho conectado à internet e o acesso de teste em mãos, você sai da tela inicial direto para mais de 35.000 canais ao vivo, filmes e séries.",
      "O primeiro passo é instalar o aplicativo compatível na loja oficial do seu dispositivo. Em sistemas Android TV, TV Box e celulares Android, o processo acontece direto pela Google Play ou via instalador oficial orientado pelo nosso suporte. Já em Smart TVs Samsung e LG, basta abrir a loja integrada da televisão, buscar o player indicado para o seu modelo e concluir o download em segundos.",
      "Com o aplicativo aberto, você verá na tela os campos de credenciais ou o código de ativação do dispositivo. Esse é o momento de chamar nossa equipe no WhatsApp e solicitar o teste grátis do Noma Play. Em poucos instantes, enviamos os dados de acesso já configurados para a melhor rota da sua região, compatíveis com M3U, Xtream Codes e HLS.",
      "Depois de inserir o usuário, senha e servidor (ou importar a URL M3U), o aplicativo sincroniza automaticamente a grade de canais, as capas de filmes e séries sob demanda e o guia de programação EPG. A primeira carga costuma levar entre dez e vinte segundos, dependendo da memória do aparelho, e organiza tudo em categorias limpas como Esportes, Cinema 4K, Infantil, Notícias e Documentários.",
      "Antes de encerrar a configuração, vale ajustar duas preferências que elevam bastante a experiência: ativar a decodificação por hardware (HW) nas configurações do player para aproveitar o codec H265 e definir uma senha de controle parental caso existam crianças em casa. Assim, a navegação fica rápida e sob medida para toda a família.",
      "Se surgir qualquer dúvida durante o processo — seja para escolher o app certo no seu modelo de TV ou para migrar sua lista de outro aparelho —, nosso suporte humano no WhatsApp acompanha você em tempo real até o primeiro canal abrir liso em 4K.",
    ],
    faq: [
      {
        q: "Quanto tempo leva para ativar o Noma Play após solicitar no WhatsApp?",
        a: "A liberação do login de teste ou da assinatura definitiva acontece em poucos minutos durante o atendimento diário no WhatsApp, sem burocracia.",
      },
      {
        q: "Preciso entender de tecnologia para configurar o aplicativo?",
        a: "Não. Nossa equipe envia o passo a passo exato para a marca do seu aparelho e ajuda a preencher os dados caso você prefira acompanhamento.",
      },
      {
        q: "Posso testar o Noma Play antes de contratar um plano?",
        a: "Sim. O teste grátis libera acesso completo ao catálogo para você verificar a estabilidade, a qualidade 4K e o layout no seu próprio dispositivo.",
      },
    ],
  },
  {
    slug: "noma-play-smart-tv-samsung-lg-android-tv",
    title: "Como usar o Noma Play na Smart TV Samsung, LG, Roku e Android TV",
    description:
      "Veja como configurar o Noma Play em Smart TVs Samsung Tizen, LG webOS, Roku e Android TV com máxima fluidez em 4K e sem cabos extras.",
    image: imgSmartTv,
    imageAlt: "Noma Play configurado em Smart TV Samsung, LG, Roku e Android TV em qualidade 4K",
    date: "2026-12-06",
    author: "Equipe Noma Play",
    readTime: "7 min",
    category: "Smart TV",
    body: [
      "Assistir diretamente na Smart TV da sala é a escolha número um de quem assina o Noma Play. Você elimina aparelhos pendurados atrás do painel, usa apenas o controle remoto original da televisão e aproveita telas grandes com suporte nativo a resolução 4K e cores vibrantes.",
      "Nas Smart TVs Samsung com sistema Tizen, o caminho mais prático é abrir o menu Apps, acessar a lupa de busca e instalar o aplicativo reprodutor compatível com a lista do Noma Play. Modelos fabricados a partir de 2018 oferecem ótimo desempenho com streams H265 e troca ágil entre canais ao vivo e catálogo VOD.",
      "Para quem possui Smart TV LG com sistema webOS, o procedimento segue a mesma lógica pela LG Content Store. Após abrir o aplicativo instalado, basta conectar os dados da sua assinatura Noma Play enviados no WhatsApp. Uma dica importante em TVs LG é manter o firmware da TV atualizado para garantir compatibilidade com áudios multicanal e legendas embutidas.",
      "Já nas televisões com Android TV ou Google TV — como modelos TCL, Sony, Philips e Philco — a vantagem é a liberdade total na Play Store. O Noma Play roda com fluidez exemplar nesse ecossistema, permitindo inclusive configurar atalhos na tela inicial e aproveitar o recurso de busca por voz do controle remoto.",
      "E quem usa Roku TV ou modelos mais antigos que não possuem certos players na loja também não fica de fora. Para Roku existem players dedicados compatíveis com nossa grade, e para TVs de gerações anteriores um Fire TV Stick ou TV Box transforma a tela em uma central 4K moderna gastando pouco.",
      "Em qualquer marca de televisão, conectar a Smart TV ao roteador via cabo de rede Ethernet ou utilizar a rede Wi-Fi 5 GHz faz diferença imediata na velocidade de abertura dos canais esportivos e filmes em Ultra HD.",
    ],
    faq: [
      {
        q: "O Noma Play funciona em Smart TV Samsung e LG sem TV Box?",
        a: "Sim. Tanto Samsung Tizen quanto LG webOS rodam a lista do Noma Play diretamente via aplicativo instalado na loja da própria TV.",
      },
      {
        q: "Minha Smart TV é antiga e não tem o app na loja. O que fazer?",
        a: "Nesse caso, conectar um Fire TV Stick, Chromecast com Google TV ou TV Box Android na entrada HDMI resolve definitivamente e ainda deixa o sistema muito mais rápido.",
      },
      {
        q: "Os canais da Smart TV abrem com guia de programação (EPG)?",
        a: "Sim. A lista configurada para o Noma Play sincroniza o EPG automaticamente para você consultar horários e sinopses direto pelo controle remoto.",
      },
    ],
  },
  {
    slug: "noma-play-tv-box-fire-stick-guia-completo",
    title: "Noma Play no TV Box e Fire TV Stick: guia de instalação rápida",
    description:
      "Descubra como instalar e otimizar o Noma Play em TV Box Android e Amazon Fire TV Stick para transformar qualquer televisão em central 4K.",
    image: imgTvBox,
    imageAlt: "Guia de instalação rápida do Noma Play em TV Box Android e Amazon Fire TV Stick",
    date: "2026-12-09",
    author: "Equipe Noma Play",
    readTime: "6 min",
    category: "Dispositivos",
    body: [
      "Aparelhos como TV Box Android e Amazon Fire TV Stick se tornaram os maiores aliados de quem busca desempenho acima da média no Noma Play. Por contarem com processadores dedicados para mídia e memória focada em aplicativos de vídeo, eles entregam menus mais ágeis e carregamento mais veloz do catálogo VOD do que muitas televisões de entrada.",
      "No TV Box Android (incluindo Mi Box, Mi TV Stick, BTV, Aquário e modelos homologados), você pode instalar o aplicativo pela Google Play Store ou utilizando o código direto fornecido pelo nosso suporte no app Downloader. Em menos de três minutos, o ícone já aparece na tela principal pronto para receber suas credenciais.",
      "No Amazon Fire TV Stick (Lite, HD ou 4K Max), o segredo está em habilitar a instalação de aplicativos nas opções de desenvolvedor do Fire OS e usar o aplicativo Downloader da própria loja da Amazon. Nosso time envia o código curto exato no WhatsApp — você digita os números no controle remoto e o instalador baixa automaticamente.",
      "Para manter a fluidez no dia a dia em dispositivos compactos, vale adotar um hábito simples: evitar acumular dezenas de apps pesados rodando em segundo plano e manter pelo menos 1 GB de armazenamento livre para o cache do guia EPG e das miniaturas de filmes e séries.",
      "Outro ponto muito elogiado por quem usa o Noma Play no Fire Stick ou TV Box é a portabilidade. Se você for viajar, visitar parentes ou passar o fim de semana na casa de praia, basta desconectar o aparelho, levar na mochila e ligar em qualquer TV com HDMI e Wi-Fi — seus favoritos e histórico vão junto com você.",
      "Caso ainda esteja em dúvida sobre qual aparelho comprar para acompanhar o Noma Play, dê preferência a modelos com suporte a Wi-Fi Dual Band (5 GHz) e decodificação nativa H265/HEVC. Essa combinação garante imagem cristalina mesmo em telas 4K de grande porte.",
    ],
    faq: [
      {
        q: "O Noma Play funciona no Fire TV Stick Lite e no Fire TV Stick 4K?",
        a: "Sim. Funciona em todas as gerações do Fire TV Stick. A versão 4K entrega ainda mais folga de processamento para canais Ultra HD e listas extensas.",
      },
      {
        q: "Qual a vantagem de usar TV Box com o Noma Play?",
        a: "Além de atualizar televisões antigas, o TV Box oferece interface mais responsiva, melhor gestão de cache e compatibilidade total com protocolos M3U, HLS e MPEGTS.",
      },
    ],
  },
  {
    slug: "noma-play-4k-h265-sem-travar-dicas-rede",
    title: "Como deixar o Noma Play rodando liso em 4K sem buffering",
    description:
      "Ajustes práticos de rede, Wi-Fi 5 GHz, DNS e codec H265 para extrair estabilidade máxima do Noma Play durante jogos ao vivo e filmes 4K.",
    image: imgRede4k,
    imageAlt: "Otimização de rede e codec H265 para rodar o Noma Play em 4K sem buffering",
    date: "2026-12-12",
    author: "Equipe Noma Play",
    readTime: "7 min",
    category: "Performance",
    body: [
      "Muita gente acredita que basta ter um plano de internet de 300 ou 500 mega para nunca enfrentar engasgos no streaming. Na prática, a estabilidade do Noma Play em 4K depende muito mais da qualidade da rota, da latência do Wi-Fi doméstico e do codec utilizado na transmissão do que apenas do número impresso na fatura da operadora.",
      "No lado da infraestrutura, o Noma Play trabalha com servidores dedicados de alta capacidade, balanceamento automático de carga e compressão avançada H265 (HEVC). Esse padrão entrega a mesma nitidez do 4K consumindo quase metade da largura de banda do antigo H264, o que evita travamentos justamente nas noites de finais de futebol e grandes estreias.",
      "Já dentro da sua casa, o ajuste mais eficiente continua sendo o cabo de rede Ethernet (Cat5e ou Cat6) ligado direto do roteador até a Smart TV ou TV Box. O cabo elimina interferências de paredes, micro-ondas e redes vizinhas, reduzindo a perda de pacotes a praticamente zero.",
      "Quando não for possível passar cabo, migre o aparelho da banda 2.4 GHz para a rede Wi-Fi 5 GHz. Embora a frequência de 2.4 GHz tenha alcance maior, ela sofre congestionamento constante em prédios e bairros densos. A banda 5 GHz oferece largura de canal limpa e resposta muito mais rápida na troca de canais.",
      "Outra medida que resolve casos pontuais de carregamento lento em horários de pico é ajustar o DNS do dispositivo ou do roteador para servidores públicos estáveis (como Cloudflare 1.1.1.1 ou Google 8.8.8.8) e reiniciar o modem uma vez por semana para renovar o cache de rotas da operadora.",
      "Por fim, aproveite as múltiplas opções de resolução disponíveis no Noma Play. Cada canal importante conta com alternativas em 4K, Full HD, HD e H265 — se em algum dia a sua operadora estiver oscilando, basta alternar a opção no menu e continuar assistindo sem perder um único lance.",
    ],
    faq: [
      {
        q: "O que é codec H265 e por que ele melhora o Noma Play?",
        a: "H265 (HEVC) é uma tecnologia moderna de compressão de vídeo que mantém alta nitidez em Full HD e 4K usando menos banda de internet, reduzindo drasticamente o buffering.",
      },
      {
        q: "15 Mbps de internet são suficientes para usar o Noma Play?",
        a: "Sim. Com 15 Mbps estáveis você assiste canais HD e Full HD com tranquilidade. Para canais em 4K nativo, recomendamos a partir de 30 Mbps.",
      },
      {
        q: "Trocar o DNS realmente ajuda na estabilidade do streaming?",
        a: "Sim. Em muitas operadoras brasileiras, o DNS padrão demora para resolver endereços em horários de pico. Usar 1.1.1.1 ou 8.8.8.8 costuma deixar a abertura dos canais mais imediata.",
      },
    ],
  },
  {
    slug: "noma-play-vale-a-pena-recursos-epg-vod",
    title: "Noma Play vale a pena? Conheça os recursos de EPG, VOD e estabilidade",
    description:
      "Análise completa do Noma Play: veja como funcionam o guia EPG, o catálogo VOD de filmes e séries, os protocolos suportados e o custo-benefício dos planos.",
    image: imgValeAPena,
    imageAlt: "Análise dos recursos de EPG, catálogo VOD e estabilidade do Noma Play",
    date: "2026-12-15",
    author: "Equipe Noma Play",
    readTime: "6 min",
    category: "Análise",
    body: [
      "Com tantas plataformas de streaming fragmentadas cobrando mensalidades separadas para filmes, séries, esportes e canais abertos, a conta do entretenimento residencial disparou nos últimos anos. É exatamente nesse cenário que milhares de usuários perguntam se o Noma Play vale a pena como central única de TV e entretenimento.",
      "O primeiro diferencial perceptível logo nos minutos iniciais de uso é a organização. Em vez de listas bagunçadas cheias de links quebrados, o Noma Play entrega mais de 35.000 canais ao vivo agrupados de forma lógica, com busca instantânea, lista de favoritos personalizada e guia de programação (EPG) que exibe o programa atual e a grade das próximas horas.",
      "Na parte sob demanda (VOD), o acervo reúne lançamentos recentes do cinema, clássicos, documentários, animes, desenhos infantis e temporadas completas de séries populares — com opções dubladas e legendadas atualizadas constantemente. Tudo isso dentro da mesma interface leve que você usa para assistir ao telejornal ou ao jogo do fim de semana.",
      "A versatilidade técnica também pesa a favor: o serviço oferece compatibilidade total com M3U, MAG, HLS, MPEGTS e RTMP, permitindo rodar em Smart TVs, TV Box, Fire TV Stick, celulares e computadores com igual eficiência. E para famílias, o bloqueio por senha PIN na categoria adulto (+18) garante tranquilidade na sala.",
      "Quando colocamos na ponta do lápis o custo-benefício, a diferença fica ainda mais clara. O plano Mensal custa R$35 sem contrato de fidelidade, enquanto o plano Anual sai por R$300 (equivalente a R$25,00 por mês) mantendo exatamente o mesmo catálogo completo e suporte humano diário no WhatsApp.",
      "Em resumo, o Noma Play vale muito a pena para quem busca praticidade, estabilidade em 4K e economia real. A melhor forma de tirar a prova é sem compromisso: solicite o teste grátis pelo WhatsApp e avalie a experiência na sua própria tela.",
    ],
    faq: [
      {
        q: "O plano Mensal e o plano Anual do Noma Play têm os mesmos canais?",
        a: "Sim. Todos os planos (Mensal, Trimestral, Semestral e Anual) liberam exatamente os mesmos 35.000+ canais, filmes, séries, esportes e suporte humano.",
      },
      {
        q: "Com que frequência o catálogo VOD de filmes e séries é atualizado?",
        a: "As atualizações acontecem continuamente todas as semanas, incluindo novos episódios de séries em exibição e estreias recentes de filmes.",
      },
      {
        q: "Existe multa de cancelamento nos planos do Noma Play?",
        a: "Nenhuma. Você utiliza pelo período contratado e decide livremente se quer renovar quando o ciclo terminar.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
