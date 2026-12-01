/* 3º ano do Ensino Médio · Atividades (16 materiais): produção textual, debates, pesquisa e roteiros de aula. */
(function () {
  "use strict";
  var H = window.BIBLIOTECA.h, Y = H.para("3EM"), ob = H.ob, dis = H.dis, pl = H.pl;

  function A(id, titulo, resumo, blocos, assunto) {
    Y.m("atividade", "a-" + id, titulo, assunto || ["Redação"], resumo, blocos, "1 aula");
  }

  A("tipos-argumento", "Tipos de argumento para a dissertação", "Exemplificação, autoridade, causa e consequência, comparação e princípio: escolha e aplicação.", [
    H.i("**Objetivo:** reconhecer e construir argumentos de diferentes tipos para sustentar uma tese."),
    H.te("Tipos de argumento", [
      "**Exemplificação**: um caso concreto ilustra a tese.",
      "**Autoridade**: uma fonte confiável (lei, pesquisa, especialista, obra) sustenta a tese.",
      "**Causa e consequência**: explica por que algo ocorre e o que dele decorre.",
      "**Comparação**: aproxima dois fatos para esclarecer um deles.",
      "**Princípio**: apoia-se em um valor ético ou legal."
    ]),
    H.qs([
      ob("“Segundo a Constituição, a educação é direito de todos.” Tipo de argumento:", "autoridade|exemplificação|comparação|causa", "A"),
      ob("“Como os algoritmos priorizam o engajamento, a desinformação se espalha.” Tipo de argumento:", "causa e consequência|autoridade|exemplificação|princípio", "A"),
      dis("Escreva um argumento de exemplificação sobre a importância da leitura.", "Resposta pessoal. Verifique se o exemplo concreto ilustra a tese.", 3)
    ]),
    H.pf("Dica", ["Um argumento bem construído une ideia, explicação e exemplo ou fonte. Evite argumentos soltos."])
  ]);

  A("carta-argumentativa", "Produção: carta argumentativa", "Estrutura da carta argumentativa a uma autoridade, com tese, argumentos e proposta.", [
    H.i("**Objetivo:** escrever uma carta argumentativa com tese, argumentos e proposta de solução."),
    H.te("Estrutura", [
      "**Vocativo** e apresentação do motivo da carta.",
      "**Tese** clara e defendida ao longo do texto.",
      "**Argumentos** com repertório ou exemplo.",
      "**Conclusão** com proposta de ação e despedida formal."
    ]),
    pl("Roteiro", [
      { min: "10", t: "Leitura de modelo", d: "Leia uma carta argumentativa e identifique tese e argumentos." },
      { min: "25", t: "Escrita", d: "Escreva a carta a uma autoridade local sobre um problema da escola ou do bairro." },
      { min: "15", t: "Revisão em duplas", d: "Confira tese, argumentos e formalidade." }
    ]),
    H.ln("Carta argumentativa", 14)
  ]);

  A("manifesto-modernista", "Produção: manifesto modernista", "Escrita de um manifesto com a linguagem provocativa dos modernistas.", [
    H.i("**Objetivo:** produzir um manifesto curto que defenda uma ideia com linguagem provocativa e original."),
    H.te("Características do gênero", [
      "Tom de ruptura: declara o que deve ser abandonado e o que deve ser criado.",
      "Frases curtas, afirmativas e, muitas vezes, humor.",
      "Uso de slogans e de repetições.",
      "No Modernismo, o *Manifesto da Poesia Pau-Brasil* (1924), de Oswald de Andrade, é o modelo mais conhecido."
    ]),
    pl("Roteiro", [
      { min: "10", t: "Leitura", d: "Leia trechos do manifesto de Oswald e identifique as afirmações." },
      { min: "25", t: "Escrita", d: "Cada aluno escreve um manifesto de até dez linhas sobre um tema de sua escolha." },
      { min: "10", t: "Leitura em voz alta", d: "Voluntários leem os manifestos." }
    ]),
    H.ln("Meu manifesto", 10)
  ]);

  A("repertorio-banco", "Banco de repertórios: obras e autores modernistas", "Ficha para registrar repertórios socioculturais e literários usados na redação.", [
    H.i("**Objetivo:** organizar repertórios produtivos para a dissertação-argumentativa."),
    H.tab("Ficha de repertório", ["Obra ou autor", "Ideia central", "Tema em que serve"], [
      ["Mário de Andrade, Paulicéia Desvairada (1922)", "ruptura formal e cidade moderna", "urbanização, identidade"],
      ["Oswald de Andrade, Manifesto Pau-Brasil (1924)", "a poesia nasce dos fatos", "cultura nacional, arte e vida"],
      ["Carlos Drummond de Andrade, No meio do caminho (1930)", "obstáculo do cotidiano", "dificuldades e superação"],
      ["Cecília Meireles, Viagem (1939)", "valorização do instante", "sentido da vida, tempo"],
      ["Guimarães Rosa, Grande Sertão: Veredas (1956)", "reflexão sobre o viver", "condição humana"],
      ["", "", ""]
    ]),
    H.pf("Dica", ["Repertório só vale quando é usado: apresente, explique e relacione ao tema."])
  ]);

  A("linha-tempo-modernismo", "Linha do tempo: do Pré-modernismo à 3ª geração", "Cronologia do Modernismo, com marcos e autores de cada geração.", [
    H.i("**Objetivo:** organizar os marcos do Pré-modernismo e do Modernismo em ordem cronológica."),
    H.tab("Linha do tempo", ["Ano", "Marco ou obra", "Geração / movimento"], [
      ["1902", "Os Sertões, de Euclides da Cunha", "Pré-modernismo"],
      ["1922", "Semana de Arte Moderna (São Paulo)", "Modernismo, 1ª geração"],
      ["1924", "Manifesto da Poesia Pau-Brasil", "Modernismo, 1ª geração"],
      ["1930", "Libertinagem (Bandeira) e Alguma poesia (Drummond)", "Modernismo, 2ª geração"],
      ["1938", "Vidas Secas, de Graciliano Ramos", "Modernismo, 2ª geração"],
      ["1956", "Grande Sertão: Veredas", "Modernismo, 3ª geração"],
      ["", "", ""]
    ]),
    H.qs([
      ob("Qual obra é o marco da 2ª geração modernista?", "Alguma poesia (1930)|Paulicéia Desvairada (1922)|Os Sertões (1902)|Grande Sertão: Veredas (1956)", "A"),
      dis("Explique por que a 3ª geração pode ser considerada uma ampliação das conquistas de 1922.", "A 3ª geração retoma a inovação formal e a valorização da linguagem brasileira, aprofundando-a na prosa e na poesia.", 3)
    ])
  ]);

  A("quadro-geracoes", "Quadro comparativo das gerações modernistas", "Comparação entre as três gerações quanto a temas, forma e autores.", [
    H.i("**Objetivo:** comparar as características das três gerações modernistas."),
    H.tab("Quadro comparativo", ["Aspecto", "1ª geração (1922–1930)", "2ª geração (1930–1945)", "3ª geração (1945–1960)"], [
      ["Foco", "ruptura e experimentação", "problemas sociais e regionais", "renovação da linguagem"],
      ["Autores", "Mário e Oswald de Andrade", "Drummond, Graciliano, Cecília", "Guimarães Rosa, João Cabral"],
      ["Linguagem", "coloquial e irreverente", "direta e social", "inventiva e regional"],
      ["", "", "", ""]
    ]),
    H.qs([
      dis("Explique a diferença de linguagem entre a 1ª e a 3ª geração.", "A 1ª geração é irreverente e coloquial, enquanto a 3ª geração inventa palavras e aprofunda o regionalismo, ampliando as possibilidades expressivas.", 3)
    ])
  ]);

  A("resenha-critica", "Resenha crítica: roteiro e modelo", "Roteiro para escrever uma resenha de um livro ou poema, com apresentação, avaliação e recomendação.", [
    H.i("**Objetivo:** escrever uma resenha crítica com apresentação da obra, análise e avaliação."),
    H.te("Estrutura da resenha", [
      "**Apresentação**: título, autor, gênero e tema da obra.",
      "**Resumo** breve, sem revelar o desfecho.",
      "**Análise**: linguagem, personagens ou forma, com exemplos.",
      "**Avaliação**: opinião fundamentada e recomendação."
    ]),
    H.ln("Minha resenha", 14)
  ]);

  A("debate-arte-redes", "Debate: a arte na era das redes", "Debate regrado sobre a influência das redes na produção e no consumo de arte.", [
    H.i("**Objetivo:** debater com argumentos e contra-argumentos, respeitando as regras do debate."),
    pl("Roteiro", [
      { min: "5", t: "Tema", d: "“As redes sociais democratizam a arte ou empobrecem a experiência estética?”" },
      { min: "10", t: "Preparação", d: "Cada grupo define tese, dois argumentos e um contra-argumento." },
      { min: "20", t: "Debate", d: "Duas rodadas, com tempo de dois minutos para cada fala." },
      { min: "10", t: "Escrita", d: "Cada aluno escreve um parágrafo com sua posição." }
    ]),
    H.tab("Ficha", ["Grupo", "Tese", "Argumento", "Contra-argumento"], [["A favor", "", "", ""], ["Contra", "", "", ""]])
  ]);

  A("parodia-poema", "Produção: paródia de um poema modernista", "Reescrita humorada de Vou-me embora pra Pasárgada com nova realidade.", [
    H.i("**Objetivo:** criar uma paródia que mantenha a estrutura do poema e subverta seu sentido."),
    H.poema("Vou-me embora pra Pasárgada (estrofe)", "Vou-me embora pra Pasárgada\nLá sou amigo do rei\nLá tenho a mulher que eu quero\nNa cama que escolherei", "Manuel Bandeira, Libertinagem (1930)"),
    H.te("Como parodiar", [
      "Mantenha a estrutura e alguns versos do original.",
      "Troque o tema ou o tom para criar humor ou crítica.",
      "Relacione a paródia ao contexto atual."
    ]),
    H.ln("Minha paródia", 8)
  ]);

  A("analise-charge", "Análise de charge: sentido e humor", "Leitura de uma charge verbo-visual com foco em humor, crítica e elementos da imagem.", [
    H.i("**Objetivo:** interpretar uma charge, relacionando imagem, texto verbal e crítica."),
    H.t("Descrição da charge", [
      "Uma charge mostra uma fila de pessoas em um prédio público. Cada uma tem um papel com um número, e o último número da fila é “ano que vem”. Na parede, um cartaz diz: “Atendimento prioritário”."
    ], "Texto original, descrito para esta atividade"),
    H.qs([
      ob("O humor da charge se baseia em:", "exagero que revela a demora no atendimento|uma piada sobre animais|uma cena de festa|uma homenagem", "A"),
      ob("O cartaz “Atendimento prioritário” produz efeito de:", "ironia|elogio sincero|confusão|tristeza", "A"),
      dis("Explique a crítica social presente na charge.", "A charge critica a lentidão e a burocracia no atendimento público, exagerando a espera para mostrar o descaso.", 3)
    ])
  ]);

  A("entrevista-escritor", "Roteiro de entrevista com um escritor", "Roteiro para uma entrevista com um autor modernista, com perguntas sobre obra e contexto.", [
    H.i("**Objetivo:** elaborar perguntas que explorem obra, contexto e posicionamento do autor."),
    pl("Roteiro", [
      { min: "5", t: "Escolha", d: "Escolha um autor modernista e uma obra." },
      { min: "15", t: "Perguntas", d: "Elabore cinco perguntas abertas: contexto, forma, tema e influência." },
      { min: "20", t: "Entrevista simulada", d: "Duplas realizam a entrevista, uma no papel do autor." },
      { min: "10", t: "Socialização", d: "Duplas compartilham uma resposta marcante." }
    ]),
    H.ln("Minhas perguntas", 6)
  ]);

  A("reescrita-dissertacao", "Reescrita de parágrafo dissertativo", "Reescrita de um parágrafo com tese vaga, repertório solto e conectivo inadequado.", [
    H.i("**Objetivo:** identificar problemas de tese, repertório e coesão e reescrever o parágrafo."),
    H.t("Parágrafo original", [
      "A tecnologia é importante hoje em dia. Muitas pessoas usam celular. Por isso, tem coisas boas e ruins, por exemplo a leitura de livros. Então é isso."
    ], "Texto original, com problemas propositais"),
    H.qs([
      dis("Liste três problemas do parágrafo.", "Tese vaga (“é importante”); argumentos sem desenvolvimento; conectivo mal empregado (“Por isso”); conclusão fraca (“Então é isso”); ausência de repertório.", 3),
      dis("Reescreva o parágrafo com tese clara, um argumento e um repertório.", "Resposta pessoal. Verifique tese defendida, argumento desenvolvido, repertório pertinente e conclusão articulada.", 6)
    ])
  ]);

  A("correcao-competencias", "Correção de redação pelas cinco competências", "Checklist para avaliar uma dissertação-argumentativa pelas cinco competências do ENEM.", [
    H.i("**Objetivo:** avaliar um texto argumentativo usando as cinco competências."),
    H.tab("Checklist", ["Competência", "Critério", "Atende? (sim/não)"], [
      ["C1: norma-padrão", "ortografia, concordância, regência, pontuação", ""],
      ["C2: tema e repertório", "compreensão do tema e repertório pertinente", ""],
      ["C3: argumentação", "tese defendida com argumentos organizados", ""],
      ["C4: coesão", "uso adequado de conectivos e referenciação", ""],
      ["C5: proposta de intervenção", "agente, ação, meio, finalidade e detalhamento", ""]
    ]),
    H.pf("Dica", ["Ao corrigir, aponte o trecho e explique a sugestão. Corrigir é orientar."])
  ]);

  A("proposta-intervencao", "Proposta de intervenção: passo a passo", "Construção de uma proposta completa, com os cinco elementos exigidos pelo ENEM.", [
    H.i("**Objetivo:** elaborar proposta de intervenção detalhada e articulada à tese."),
    H.te("Elementos", [
      "**Agente**: quem deve agir (ex.: escolas, governo, família).",
      "**Ação**: o que deve ser feito.",
      "**Modo ou meio**: como será feito.",
      "**Finalidade**: para que será feito.",
      "**Detalhamento**: um elemento que explica a proposta."
    ]),
    H.qs([
      dis("Monte uma proposta para o problema da desinformação nas redes, com os cinco elementos.", "Resposta pessoal. Ex.: agente: escolas; ação: criar oficinas de checagem; meio: em parceria com bibliotecas; finalidade: formar leitores críticos; detalhamento: oficinas mensais com exercícios práticos.", 6)
    ])
  ]);

  A("pesquisa-semana-22", "Pesquisa: a Semana de Arte Moderna", "Ficha de pesquisa sobre a Semana de 1922, com seleção de fontes confiáveis.", [
    H.i("**Objetivo:** pesquisar a Semana de 1922 em fontes confiáveis e registrar as informações."),
    H.tab("Ficha de pesquisa", ["Pergunta", "Resposta", "Fonte (autor, ano, site)"], [
      ["Onde e quando aconteceu?", "", ""],
      ["Quem participou?", "", ""],
      ["Qual foi o objetivo?", "", ""],
      ["Quais foram as críticas recebidas?", "", ""]
    ]),
    H.pf("Dica", ["Confira a data e a autoria de cada fonte e evite textos sem origem clara."])
  ]);

  A("parafrase-citacao", "Oficina de paráfrase e citação", "Como usar o repertório sem copiar: paráfrase, citação direta e indireta.", [
    H.i("**Objetivo:** reescrever ideias de outro autor com as próprias palavras e citar corretamente."),
    H.te("Como citar", [
      "**Paráfrase**: reescrita das ideias com as próprias palavras, com indicação da fonte.",
      "**Citação direta**: transcrição literal, entre aspas, com indicação da fonte.",
      "Use a citação com moderação e sempre a relacione ao seu argumento."
    ]),
    H.qs([
      dis("Faça uma paráfrase de: “A arte é um modo de pensar o mundo com os sentidos.”", "Resposta pessoal. Ex.: Para a arte, pensamos o mundo por meio da percepção sensível.", 2),
      dis("Escreva uma frase com citação direta de Cecília Meireles e relacione-a ao tema da passagem do tempo.", "Resposta pessoal. Ex.: Como diz Cecília, “eu canto porque o instante existe”, e a plenitude vem do presente.", 3)
    ])
  ]);
})();
