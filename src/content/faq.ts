export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como instalar e ativar o Noma Play na minha TV ou celular?",
    a: "A ativação leva menos de 5 minutos. Você instala o aplicativo Noma Play (ou player compatível com lista M3U/Xtream) na loja do seu aparelho, solicita seu teste grátis no WhatsApp e insere o login enviado pela nossa equipe. Se preferir, acompanhamos cada passo com prints.",
  },
  {
    q: "O Noma Play oferece teste grátis antes da assinatura?",
    a: "Sim. Liberamos um teste grátis completo pelo WhatsApp sem pedir cartão de crédito nem cadastro burocrático. Assim você avalia a qualidade 4K, a velocidade do zapping, o catálogo VOD e a estabilidade na sua própria internet antes de assinar.",
  },
  {
    q: "Em quais dispositivos o Noma Play funciona?",
    a: "Funciona em Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku TV, TV Box Android, Amazon Fire TV Stick, Chromecast com Google TV, celulares Android, iPhone, iPad, computadores e receptores MAG, com suporte a M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Qual velocidade de internet preciso para rodar canais 4K sem travar?",
    a: "Recomendamos a partir de 15 Mbps para canais em Full HD e 30 Mbps para transmissões em 4K com codec H265. Usar cabo de rede na TV ou Wi-Fi 5 GHz próximo ao roteador garante estabilidade extra nos horários de pico.",
  },
  {
    q: "Quais são os planos disponíveis no Noma Play?",
    a: "Temos quatro opções com o mesmo catálogo completo de 35.000+ canais, filmes e séries: Mensal por R$35 (1 mês), Trimestral por R$100 (3 meses), Semestral por R$170 (6 meses) e Anual por R$300 (12 meses). Nenhum plano exige fidelidade.",
  },
  {
    q: "O aplicativo tem guia de programação (EPG) e bloqueio para canais adultos?",
    a: "Sim. A lista entregue para o Noma Play traz guia EPG atualizado para você ver o que está passando e o que vem a seguir, além de controle parental com senha PIN para ocultar ou proteger a categoria adulto (+18) na sala da família.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Os filmes e séries no VOD possuem opções dubladas e legendadas?",
    a: "Sim. O acervo sob demanda do Noma Play é organizado por gêneros, anos e lançamentos, reunindo filmes e séries com áudio dublado em português e versões legendadas em alta definição.",
  },
  {
    q: "O Noma Play transmite jogos de futebol e eventos esportivos ao vivo?",
    a: "Sim. Você acompanha campeonatos nacionais e internacionais, pay-per-view, lutas, basquete, automobilismo e canais esportivos em 4K, Full HD e HD com rotas redundantes preparadas para grandes audiências.",
  },
  {
    q: "A renovação é automática ou preciso autorizar?",
    a: "A renovação nunca é cobrada automaticamente no seu cartão. Quando o ciclo contratado estiver próximo do fim, você decide se deseja renovar pelo WhatsApp ou pelo link oficial de assinatura.",
  },
  {
    q: "Posso usar a mesma assinatura em outro dispositivo quando viajar?",
    a: "Sim. Você pode instalar o Noma Play no celular, notebook ou TV secundária e usar sua conta normalmente, respeitando o limite de telas simultâneas contratado no seu plano.",
  },
  {
    q: "Como funciona o suporte técnico se eu precisar trocar de aparelho?",
    a: "Nosso atendimento humano no WhatsApp funciona todos os dias. Se você trocar de Smart TV, formatar a TV Box ou quiser otimizar o player, nossa equipe ajuda a reconfigurar o acesso rapidamente.",
  },
];
