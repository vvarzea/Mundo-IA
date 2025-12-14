// missions.js
// Todas as missões do jogo. Podes acrescentar mais seguindo o mesmo formato.

(function(){
  const M = {};

  M.missions = {
    detector: {
      key: "detector",
      title: "Detector de IA",
      subtitle: "IA vs Software vs Mito. Medalha depende de acertos à primeira.",
      buildRun: (shuffle) => shuffle([
        {
          q: "O teclado do telemóvel sugere a próxima palavra quando escreves.",
          choices: ["🤖 IA", "🧩 Software", "🧯 Mito"],
          correct: 0,
          why: "Muitos teclados usam modelos que aprendem padrões para prever palavras.",
          pista: "Se aprende com exemplos e melhora, tende a ser IA."
        },
        {
          q: "Uma calculadora faz contas muito depressa.",
          choices: ["🤖 IA", "🧩 Software", "🧯 Mito"],
          correct: 1,
          why: "Segue regras fixas. É software clássico, não está a aprender.",
          pista: "Regras fixas + sempre igual = software."
        },
        {
          q: "Recomendação de vídeos (‘para ti’) numa plataforma.",
          choices: ["🤖 IA", "🧩 Software", "🧯 Mito"],
          correct: 0,
          why: "Sistemas de recomendação aprendem com cliques e padrões de utilização.",
          pista: "Se usa o teu histórico para prever o que vais ver, é IA."
        },
        {
          q: "‘Este app lê a tua mente quando pensas numa cor.’",
          choices: ["🤖 IA", "🧩 Software", "🧯 Mito"],
          correct: 2,
          why: "Sem sensores e explicação, é marketing ou mito.",
          pista: "Afirmações impossíveis sem evidência = mito."
        },
        {
          q: "Um filtro que melhora fotos e remove ruído automaticamente.",
          choices: ["🤖 IA", "🧩 Software", "🧯 Mito"],
          correct: 0,
          why: "Muitos filtros modernos são baseados em modelos treinados com muitas imagens.",
          pista: "Melhorias ‘inteligentes’ por exemplos = frequentemente IA."
        },
        {
          q: "Um jogo com regras e níveis, mas que não muda com base no jogador.",
          choices: ["🤖 IA", "🧩 Software", "🧯 Mito"],
          correct: 1,
          why: "Pode ser complexo e divertido sem IA: é software com regras.",
          pista: "Não precisa de IA para ser bom jogo."
        }
      ]).slice(0,6)
    },

    trainer: {
      key: "trainer",
      title: "Treina o Modelo",
      subtitle: "Classifica exemplos e aprende a pensar em dados.",
      buildRun: (shuffle) => shuffle([
        {
          q: "Uma app de lanterna pede acesso aos teus contactos. Isto é…",
          choices: ["✅ Normal", "⚠️ Suspeito"],
          correct: 1,
          why: "Uma lanterna não precisa de contactos. É excesso de permissões.",
          pista: "Permissão sem relação com a função = alerta."
        },
        {
          q: "Um site pede localização para mostrar o tempo na tua zona. Isto é…",
          choices: ["✅ Faz sentido", "⚠️ Suspeito"],
          correct: 0,
          why: "Se a função depende da localização, pode fazer sentido, mas podes negar se não precisa.",
          pista: "Pergunta: precisa mesmo disso para funcionar?"
        },
        {
          q: "Mensagem: ‘Ganhaste um prémio! Clica JÁ!’ Isto é…",
          choices: ["✅ Seguro", "⚠️ Arriscado"],
          correct: 1,
          why: "Urgência e prémio é padrão de isco.",
          pista: "“Já já já” é quase sempre golpe."
        },
        {
          q: "Um colega manda um link encurtado sem contexto. Isto é…",
          choices: ["✅ Seguro", "⚠️ Arriscado"],
          correct: 1,
          why: "Links encurtados escondem o destino. Confirma antes.",
          pista: "Confirma com a pessoa antes de abrir."
        },
        {
          q: "Um site da escola com domínio correto e https. Isto é…",
          choices: ["✅ Mais seguro", "⚠️ Suspeito"],
          correct: 0,
          why: "Domínio correto + https é bom sinal, mas contexto também conta.",
          pista: "Sinais ajudam, mas contexto manda."
        }
      ]).slice(0,5)
    },

    phishing: {
      key: "phishing",
      title: "Phishing Lab",
      subtitle: "Decisões com consequência. Bónus se acertas à primeira.",
      buildRun: (shuffle) => shuffle([
        {
          q: "E-mail: ‘Conta bloqueada HOJE. Confirma os teus dados.’ O que fazes?",
          choices: [
            "Clico no link para resolver já",
            "Confirmo remetente e passo o rato no link",
            "Respondo com os meus dados"
          ],
          correct: 1,
          why: "Urgência é técnica clássica. Ver domínio/link é a decisão certa.",
          pista: "Pressa + pedido de dados = alerta vermelho."
        },
        {
          q: "Pop-up: ‘Parabéns! Ganhou um smartphone. Instale esta app.’ O que fazes?",
          choices: [
            "Fecho a janela e não instalo nada",
            "Instalo porque é um prémio",
            "Partilho com amigos"
          ],
          correct: 0,
          why: "Fechar é o melhor. ‘Prémios’ assim são isco.",
          pista: "Se é bom demais para ser verdade, desconfia."
        },
        {
          q: "Mensagem de amigo: ‘vê isto 😂’ com link encurtado. O que fazes?",
          choices: [
            "Abro logo",
            "Pergunto se foi mesmo ele que enviou",
            "Reencaminho"
          ],
          correct: 1,
          why: "Confirmar antes evita cair em conta comprometida.",
          pista: "Contas podem ser hackeadas."
        }
      ]).slice(0,3)
    },

    deepfakes: {
      key: "deepfakes",
      title: "Deepfakes e Desinformação",
      subtitle: "Nem tudo o que vês ou ouves é real.",
      buildRun: (shuffle) => shuffle([
        {
          q: "Um vídeo mostra uma pessoa famosa a dizer algo chocante, mas vem de uma conta desconhecida.",
          choices: [
            "Acredito porque parece real",
            "Procuro a mesma notícia noutras fontes",
            "Partilho rapidamente"
          ],
          correct: 1,
          why: "Deepfakes podem parecer reais. Confirmar em várias fontes é essencial.",
          pista: "Se só aparece num sítio, desconfia."
        },
        {
          q: "Uma imagem viral tem erros estranhos nas mãos e nos olhos.",
          choices: [
            "Ignoro esses detalhes",
            "Pode ser um deepfake",
            "Significa que é verdadeira"
          ],
          correct: 1,
          why: "Erros em detalhes do corpo são comuns em imagens geradas por IA.",
          pista: "Olha para mãos, olhos, sombras e dentes."
        },
        {
          q: "Um áudio parece da voz de um professor a pedir dados pessoais.",
          choices: [
            "Envio os dados",
            "Confirmo por outro meio",
            "Partilho com colegas"
          ],
          correct: 1,
          why: "Vozes podem ser imitadas por IA. Confirma sempre antes de agir.",
          pista: "Voz não é prova."
        },
        {
          q: "Uma notícia tem um título muito emocional e pede para partilhar ‘antes que apaguem’.",
          choices: [
            "Partilho porque pode ser importante",
            "Leio a notícia toda e verifico a fonte",
            "Comento sem verificar"
          ],
          correct: 1,
          why: "Apelos emocionais são usados para manipular. Verifica fonte e contexto.",
          pista: "Emoção alta é sinal de possível manipulação."
        }
      ]).slice(0,4)
    },

    bias: {
      key: "bias",
      title: "Viés nos Dados",
      subtitle: "Se os dados são injustos, a IA também será.",
      buildRun: (shuffle) => shuffle([
        {
          q: "Uma IA foi treinada só com fotos de adultos. Vai reconhecer bem crianças?",
          choices: [
            "Sim, IA é neutra",
            "Não, faltam dados",
            "Só se for rápida"
          ],
          correct: 1,
          why: "A IA aprende com exemplos. Se não tem exemplos de crianças, vai falhar mais.",
          pista: "Sem exemplos, não há aprendizagem."
        },
        {
          q: "Um sistema recomenda sempre o mesmo tipo de pessoas para um trabalho.",
          choices: [
            "É coincidência",
            "Pode haver viés nos dados",
            "É mais eficiente"
          ],
          correct: 1,
          why: "Se os dados históricos são enviesados, a IA repete o problema.",
          pista: "IA copia padrões do passado."
        },
        {
          q: "Treinar uma IA só com dados de um país pode causar:",
          choices: [
            "Resultados justos em todo o lado",
            "Erros noutros contextos",
            "Melhor desempenho global"
          ],
          correct: 1,
          why: "Contextos diferentes exigem dados variados.",
          pista: "Diversidade importa."
        },
        {
          q: "Se uma base de dados tem mais exemplos de um grupo do que de outro, a IA pode:",
          choices: [
            "Ser igualmente boa para todos",
            "Ter mais erros para o grupo com menos dados",
            "Ficar mais rápida"
          ],
          correct: 1,
          why: "Menos dados de um grupo costuma dar mais erros nesse grupo.",
          pista: "Quantidade e qualidade de dados mudam o resultado."
        }
      ]).slice(0,4)
    },

    prompts: {
      key: "prompts",
      title: "IA Generativa e Prompts",
      subtitle: "Perguntas melhores, respostas melhores.",
      buildRun: (shuffle) => shuffle([
        {
          q: "Qual prompt é melhor para obter uma resposta clara?",
          choices: [
            "Fala sobre IA",
            "Explica o que é IA para um aluno de 10 anos com exemplos",
            "IA é boa?"
          ],
          correct: 1,
          why: "Prompts claros, com público e objetivo, dão respostas melhores.",
          pista: "Especifica público, objetivo e formato."
        },
        {
          q: "Se a IA responde algo errado, o que deves fazer?",
          choices: [
            "Aceitar sempre",
            "Reformular o prompt e pedir fontes ou exemplos",
            "Desligar a IA"
          ],
          correct: 1,
          why: "Melhorar o pedido e pedir verificação aumenta a qualidade.",
          pista: "A IA não adivinha intenções."
        },
        {
          q: "A IA generativa cria conteúdo com base em:",
          choices: [
            "Opiniões próprias",
            "Padrões aprendidos",
            "Pensamento humano"
          ],
          correct: 1,
          why: "A IA aprende padrões, não tem consciência nem opiniões.",
          pista: "Padrões não são verdade."
        },
        {
          q: "Qual pedido reduz mais a probabilidade de uma resposta vaga?",
          choices: [
            "Diz-me tudo sobre tecnologia",
            "Dá 3 exemplos e 1 contraexemplo com linguagem simples",
            "Tecnologia?"
          ],
          correct: 1,
          why: "Pedir estrutura e exemplos torna a resposta concreta.",
          pista: "Define quantidade e formato."
        }
      ]).slice(0,4)
    },

    privacy: {
      key: "privacy",
      title: "Privacidade Avançada",
      subtitle: "Os teus dados têm valor.",
      buildRun: (shuffle) => shuffle([
        {
          q: "Uma app gratuita pede acesso a microfone e contactos sem explicar porquê. O que fazes?",
          choices: [
            "Aceito tudo",
            "Verifico se é necessário e nego se não for",
            "Instalo sem pensar"
          ],
          correct: 1,
          why: "Deves dar apenas permissões necessárias.",
          pista: "Menos permissões, menos risco."
        },
        {
          q: "Guardar passwords num ficheiro aberto é:",
          choices: [
            "Seguro",
            "Arriscado",
            "Recomendado"
          ],
          correct: 1,
          why: "Passwords devem estar protegidas. Usa um gestor de passwords ou métodos seguros.",
          pista: "Se alguém acede ao ficheiro, perde-se tudo."
        },
        {
          q: "Partilhar dados pessoais online pode levar a:",
          choices: [
            "Nada",
            "Riscos de segurança",
            "Mais seguidores"
          ],
          correct: 1,
          why: "Dados podem ser usados para fraude, assédio ou roubo de identidade.",
          pista: "Pensa sempre no ‘e depois?’"
        },
        {
          q: "Se uma app pede acesso à câmara e não precisa disso, o melhor é:",
          choices: [
            "Dar acesso porque é mais fácil",
            "Negar a permissão",
            "Dar acesso e esquecer"
          ],
          correct: 1,
          why: "Permissões devem ser mínimas.",
          pista: "Se não precisa, não dês."
        }
      ]).slice(0,4)
    },

    boss: {
      key: "boss",
      title: "Boss Final: Mestre da IA",
      subtitle: "Mistura de tudo. Aqui conta mesmo.",
      buildRun: (shuffle) => shuffle([
        {
          q: "Um vídeo realista pede dados pessoais com urgência. O que pensas?",
          choices: [
            "É verdadeiro",
            "Pode ser deepfake e phishing",
            "É seguro"
          ],
          correct: 1,
          why: "Deepfake pode criar confiança falsa e phishing explora urgência.",
          pista: "Boss mistura sinais: urgência, dados e ‘parece real’."
        },
        {
          q: "Uma IA recomenda sempre o mesmo tipo de conteúdo. Porquê?",
          choices: [
            "Viés nos dados",
            "Erro aleatório",
            "Magia"
          ],
          correct: 0,
          why: "Dados enviesados criam recomendações enviesadas.",
          pista: "IA repete padrões do treino."
        },
        {
          q: "A IA responde mal a uma pergunta confusa. O erro mais provável é:",
          choices: [
            "Do computador",
            "Do prompt",
            "Da internet"
          ],
          correct: 1,
          why: "Prompts fracos geram respostas fracas. Melhora o pedido.",
          pista: "Clareza manda."
        },
        {
          q: "Uma app pede contactos para ‘melhor experiência’, mas a função não precisa disso. O melhor é:",
          choices: [
            "Negar a permissão",
            "Aceitar",
            "Partilhar mais dados"
          ],
          correct: 0,
          why: "Permissões mínimas protegem-te.",
          pista: "Privacidade é escolha."
        },
        {
          q: "Vês uma notícia emocional a pedir para partilhar ‘antes que apaguem’. O melhor é:",
          choices: [
            "Partilhar já",
            "Verificar fonte e confirmar noutras fontes",
            "Comentar sem ler"
          ],
          correct: 1,
          why: "Desinformação usa emoção e urgência. Verifica antes.",
          pista: "Verifica sempre."
        }
      ]).slice(0,5)
    }
  };

  window.MISSIONS = M;
})();
