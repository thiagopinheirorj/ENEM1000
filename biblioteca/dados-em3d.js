/* 3º ano do Ensino Médio · Provas (8) e simulados (4). Valor das provas: 10 pontos (1 por questão). */
(function () {
  "use strict";
  var H = window.BIBLIOTECA.h, Y = H.para("3EM"), ob = H.ob, dis = H.dis;

  function distribui(qs, hash, alvo, inicio) {
    var k = inicio;
    qs.forEach(function (q) {
      if (!q.alt) return;
      var t = (alvo[k++ % alvo.length] + hash) % q.alt.length, tmp = q.alt[t];
      q.alt[t] = q.alt[q.g]; q.alt[q.g] = tmp; q.g = t;
    });
  }
  function hashDe(id) { return id.split("").reduce(function (a, ch) { return a + ch.charCodeAt(0); }, 0); }

  function P(id, titulo, resumo, texto, qs, assunto) {
    var h = hashDe(id);
    distribui(qs, h % 4, [2, 0, 3, 1, 3, 0, 2, 1, 0, 3], h % 7);
    var b = [H.i("**Valor: 10,0 pontos** (1,0 por questão). Leia o(s) texto(s) com atenção e responda às questões.")].concat(texto);
    b.push(H.qs(qs));
    Y.m("prova", "p-" + id, titulo, assunto || ["Literatura", "Interpretação"], resumo, b);
  }
  function S(id, titulo, resumo, qs) {
    distribui(qs, parseInt(id, 10) || 0, [3, 1, 0, 2, 1, 3, 2, 0], 0);
    Y.m("simulado", "s-" + id, titulo, ["Interpretação", "Literatura", "Gramática"], resumo, [
      H.i("Cada questão tem **uma** alternativa correta. Leia o texto de cada questão antes de responder. Tempo sugerido: 60 minutos."),
      H.qs(qs)
    ], "60 min");
  }

  /* ---------------- PROVAS ---------------- */
  P("diagnostica", "Avaliação diagnóstica · início do 3º ano do Ensino Médio", "Revisão de Romantismo a Modernismo, concordância e produção: ponto de partida do ano.", [
    H.t("Texto", [
      "A cidade crescia rápido. Os prédios novos substituíam as casas antigas, e as pessoas falavam de progresso como quem fala de uma promessa. Entre elas, um jovem escrevia versos sobre a rua onde nasceu, sem pressa de publicá-los.",
      "Para ele, a poesia não precisava de regras rígidas; bastava olhar o mundo com atenção e escrever a verdade do que se via."
    ], "Texto original"),
  ], [
    ob("O texto descreve a cidade como lugar de:", "transformação e progresso|silêncio absoluto|natureza intocada|guerra", "A"),
    ob("A concepção de poesia do jovem se aproxima do:", "Modernismo, com liberdade formal|Barroco, com excesso de figuras|Arcadismo, com pastores|Classicismo, com soneto", "A"),
    ob("Em “como quem fala de uma promessa”, há uma:", "comparação|metáfora|elipse|anacoluto", "A"),
    ob("“Os prédios novos substituíam as casas antigas” está em:", "pretérito imperfeito|presente|futuro do presente|pretérito perfeito", "A"),
    ob("Assinale a alternativa com concordância correta:", "Faziam dez anos que a casa foi construída.|Fazia dez anos que a casa foi construída.|Fizeram dez anos que a casa foi construída.|Fazem dez anos que a casa foi construída.", "B"),
    ob("“Entre elas, um jovem escrevia versos…” O sujeito de “escrevia” é:", "um jovem|elas|versos|a cidade", "A"),
    ob("Qual movimento literário é mais associado à ideia de poesia sem regras rígidas?", "Modernismo|Parnasianismo|Classicismo|Árcade", "A"),
    ob("A expressão “verdade do que se via” sugere:", "compromisso com a observação do real|crença religiosa|fuga da realidade|poesia puramente formal", "A"),
    dis("Explique a relação entre o texto e a ideia de progresso urbano.", "O texto mostra a transformação da cidade e a expectativa de progresso, contrapondo a pressa à observação atenta do poeta.", 4),
    dis("Escreva um parágrafo de cinco a sete linhas sobre a importância da poesia hoje, com tese e argumento.", "Resposta pessoal. Verifique tese, argumento, coesão e norma-padrão.", 6)
  ]);

  P("bimestral-1", "Prova bimestral · 1º bimestre (Pré-modernismo e Modernismo)", "Pré-modernismo, primeira e segunda gerações e a Semana de 1922.", [
    H.t("Texto", [
      "Em fevereiro de 1922, São Paulo recebeu artistas que queriam romper com a arte da tradição. Eles defendiam uma linguagem próxima da fala brasileira, com humor e liberdade formal.",
      "A ruptura não foi imediata nem consensual: críticos reagiram, e muitos jovens leitores se sentiram provocados pela novidade."
    ], "Texto original, inspirado na Semana de Arte Moderna"),
  ], [
    ob("A Semana de Arte Moderna aconteceu em:", "1922|1902|1930|1945", "A"),
    ob("O texto defende uma linguagem:", "próxima da fala brasileira|erudita e greco-latina|exclusivamente jurídica|religiosa", "A"),
    ob("Qual dos autores abaixo é da 1ª geração modernista?", "Mário de Andrade|Guimarães Rosa|João Cabral|Clarice Lispector", "A"),
    ob("A palavra “consensual” indica:", "que a ruptura não foi aceita por todos|que a ruptura foi aceita por todos|uma data|um livro", "A"),
    ob("Qual obra é da 2ª geração modernista?", "Alguma poesia|Paulicéia Desvairada|Os Sertões|Grande Sertão: Veredas", "A"),
    ob("“Eles defendiam uma linguagem…” Qual é a classificação do verbo?", "pretérito imperfeito do indicativo|pretérito perfeito|futuro|presente", "A"),
    dis("Explique a ruptura modernista com a tradição literária do início do século XX.", "Os modernistas romperam com o academicismo e a linguagem erudita, valorizando a liberdade formal e a fala brasileira.", 4),
    dis("Relacione o humor e a liberdade formal à identidade nacional proposta pelo Modernismo.", "O humor e a liberdade formal afirmam uma arte brasileira, próxima do cotidiano e da fala, em contraposição à imitação de modelos europeus.", 4)
  ]);

  P("bimestral-2", "Prova bimestral · 2º bimestre (Gramática: orações e concordância)", "Orações coordenadas e subordinadas, concordância nominal e verbal.", [
    H.t("Texto", [
      "Os candidatos, que se preparavam havia meses, chegaram cedo ao local da prova. Alguns estavam nervosos, mas a maioria respirava fundo antes de entrar na sala.",
      "Quando o fiscal anunciou o início, o silêncio tomou conta do ambiente, e cada um se concentrou nas questões."
    ], "Texto original"),
  ], [
    ob("Em “Os candidatos, que se preparavam havia meses, chegaram cedo”, a oração destacada é:", "adjetiva explicativa|adjetiva restritiva|substantiva|adverbial causal", "A"),
    ob("Em “Alguns estavam nervosos, mas a maioria respirava fundo”, “mas” introduz uma oração:", "coordenada adversativa|coordenada aditiva|subordinada causal|subordinada consecutiva", "A"),
    ob("Em “Quando o fiscal anunciou o início”, a oração é:", "adverbial temporal|substantiva|adjetiva|coordenada", "A"),
    ob("A concordância está correta em:", "A maioria dos candidatos respirava fundo.|A maioria dos candidatos respiravam fundo.|A maioria dos candidatos respiraram fundo.|Os candidatos respirou fundo.", "A"),
    ob("Qual frase apresenta erro de concordância?", "Chegou dois candidatos.|Chegaram dois candidatos.|Os candidatos chegaram.|A maioria chegou cedo.", "A"),
    ob("“Ao anunciar o início, o fiscal…” — a forma reduzida equivale a:", "quando anunciou|porque anunciou|embora anunciasse|para anunciar", "A"),
    dis("Classifique a oração “que se preparavam havia meses” e justifique.", "Adjetiva explicativa: está entre vírgulas e acrescenta informação sobre os candidatos, já determinados.", 3),
    dis("Reescreva a frase “Chegaram cedo ao local da prova” usando sujeito composto.", "Eu e meus colegas chegamos cedo ao local da prova. (Resposta pessoal, com concordância no plural.)", 3)
  ]);

  P("bimestral-3", "Prova bimestral · 3º bimestre (Regência, crase e colocação pronominal)", "Regência verbal e nominal, crase e colocação pronominal.", [
    H.t("Texto", [
      "Os professores sempre visaram à formação de leitores críticos. Mesmo assim, muitos alunos não se lembram do que leram, e isso preocupa quem acompanha a escola de perto.",
      "A equipe assistiu a aulas diferentes e percebeu que as práticas que davam resultado envolviam conversa e escolha de leituras."
    ], "Texto original"),
  ], [
    ob("“Os professores sempre visaram ___ formação de leitores críticos.” (ter como objetivo)", "à|a|ao|às", "A"),
    ob("“Muitos alunos não se lembram ___ que leram.” (regência de “lembrar-se”)", "do|o|em|com", "A"),
    ob("“A equipe assistiu ___ aulas diferentes.” (ver)", "a|à|ao|a as", "A"),
    ob("Assinale a colocação pronominal correta:", "Não lhe disseram nada.|Não disseram-lhe nada.|Não disseram lhe nada.|Não dizê-lhe nada.", "A"),
    ob("“Escolhemos leituras que ___ interessavam.” (sentido de agradar)", "lhes|os|nos|se", "A"),
    ob("“Preocupa ___ acompanha a escola.” (regência de “quem”, sem crase)", "quem|a quem|à quem|às quem", "A"),
    dis("Justifique o uso da crase em “Refiro-me às práticas de leitura”.", "O verbo referir-se exige a preposição a, e “práticas” é feminino plural, aceitando artigo (as). A fusão a + as gera crase (às).", 3),
    dis("Reescreva em próclise, com palavra atrativa: “Dirão-lhe a verdade amanhã.”", "Não lhe dirão a verdade amanhã. (A palavra atrativa “não” puxa o pronome para antes do verbo.)", 3)
  ]);

  P("bimestral-4", "Prova bimestral · 4º bimestre (Literatura contemporânea e dissertação)", "Literatura contemporânea, modernismo tardio e produção dissertativa.", [
    H.t("Texto", [
      "Em uma biblioteca pública da periferia, uma senhora ensinava as crianças a ler com as mãos, usando histórias de cordel e poemas recitados. Ali, a literatura não era um luxo: era um modo de dizer o mundo."
    ], "Texto original"),
  ], [
    ob("O texto valoriza a literatura como:", "forma de expressão e de compreensão do mundo|passatempo caro|disciplina militar|técnica jurídica", "A"),
    ob("O cordel é um exemplo de:", "tradição popular|vanguarda europeia|poesia concretista|prosa realista", "A"),
    ob("A expressão “ler com as mãos” sugere:", "uma leitura sensível e inventiva|uma leitura proibida|uma atividade física|um erro", "A"),
    ob("O texto apresenta a biblioteca como espaço de:", "acesso à cultura e à convivência|exclusão|silêncio absoluto|comércio", "A"),
    dis("Escreva uma tese sobre a importância das bibliotecas públicas e apresente um argumento.", "Resposta pessoal. Verifique tese clara, argumento pertinente e articulação com o texto.", 4),
    dis("Proponha uma intervenção para ampliar o acesso à leitura, com agente, ação, meio e finalidade.", "Resposta pessoal. Verifique os quatro elementos, articulados à tese.", 6)
  ]);

  P("final", "Prova final · 3º ano do Ensino Médio", "Avaliação integrada: literatura, gramática e produção textual.", [
    H.t("Texto", [
      "A escola deve ser lugar de descoberta. Quando o aluno encontra um livro que o emociona, a leitura deixa de ser obrigação e vira escolha. Por isso, os professores precisam conhecer seus alunos e oferecer caminhos variados de leitura."
    ], "Texto original"),
  ], [
    ob("A tese do texto é:", "a leitura deve ser escolha, e o professor deve conhecer os alunos|a escola deve acabar|a leitura é obrigatória|o livro é ultrapassado", "A"),
    ob("A oração “quando o aluno encontra um livro que o emociona” é:", "adverbial temporal|substantiva|adjetiva restritiva|coordenada", "A"),
    ob("O conectivo “Por isso” indica:", "conclusão|oposição|tempo|explicação", "A"),
    ob("“Os professores precisam conhecer seus alunos” está no:", "presente do indicativo|futuro do pretérito|pretérito mais-que-perfeito|infinitivo", "A"),
    ob("Assinale a frase com crase correta:", "Entreguei o trabalho à professora.|Entreguei o trabalho a professora.|Entreguei o trabalho à ela.|Entreguei o trabalho às professoras.", "A"),
    ob("A ideia de “descoberta” sugere:", "a relação afetiva com a leitura|uma ordem institucional|um erro|um exame", "A"),
    dis("Identifique a figura de linguagem na frase “a leitura deixa de ser obrigação e vira escolha”.", "Antítese: contraste entre obrigação e escolha.", 2),
    dis("Escreva um parágrafo argumentativo (oito a dez linhas) sobre o papel da escola na formação de leitores.", "Resposta pessoal. Verifique tese, argumentos, repertório, coesão e norma-padrão.", 8)
  ]);

  P("recuperacao", "Prova de recuperação · 3º ano do Ensino Médio", "Recuperação das habilidades de literatura modernista e gramática.", [
    H.t("Texto", [
      "O poeta observava a rua e escrevia pequenas cenas: um vendedor de frutas, uma criança que corria, um ônibus cheio. Não havia um herói; havia pessoas comuns em movimento."
    ], "Texto original"),
  ], [
    ob("O poeta retrata:", "pessoas comuns no cotidiano urbano|heróis mitológicos|a natureza intocada|batalhas históricas", "A"),
    ob("A frase “Não havia um herói” sugere:", "a recusa do herói clássico, comum no Modernismo|a saudade de um herói|a valorização da guerra|um erro de sentido", "A"),
    ob("“Uma criança que corria” é uma oração:", "adjetiva restritiva|substantiva|coordenada aditiva|adverbial causal", "A"),
    ob("Assinale a alternativa correta quanto à concordância:", "Havia muitas pessoas na rua.|Havia muitas pessoa na rua.|Houveram muitas pessoas na rua.|Haviam muitas pessoas na rua.", "A"),
    dis("Explique como a cena do texto revela a estética modernista.", "A valorização do cotidiano, das pessoas comuns e da observação direta é característica do Modernismo.", 4)
  ]);

  P("leitura", "Prova de leitura · 3º ano do Ensino Médio", "Leitura de texto literário, com foco em interpretação e sentido.", [
    H.poema("Poema", "Eu canto porque o instante existe\ne a minha vida está completa.", "Cecília Meireles, Viagem (1939)"),
  ], [
    ob("O eu lírico se diz completo porque:", "o instante presente lhe basta|tem muitas riquezas|está em uma cidade grande|fez uma viagem", "A"),
    ob("“Eu canto porque o instante existe” expressa:", "uma justificativa para o canto|uma dúvida sobre a existência|uma ordem|uma pergunta", "A"),
    ob("O verso “e a minha vida está completa” tem sentido de:", "plenitude|fracasso|pressa|saudade", "A"),
    dis("Relacione o poema a uma atitude diante do tempo.", "O poema valoriza o presente como forma de plenitude, sem depender do futuro.", 4)
  ]);

  /* ---------------- SIMULADOS ---------------- */
  S("1", "Simulado 1 · Modernismo e interpretação", "Questões em estilo ENEM sobre Modernismo, interpretação e gramática.", [
    ob("Quanto à figura de linguagem, a expressão “o poeta é um rio sem margens” é uma:", "metáfora|ironia|eufemismo|elipse", "A"),
    ob("No Modernismo, a valorização da fala cotidiana aparece principalmente em:", "linguagem coloquial e verso livre|métrica rígida|rimas decassílabas|latim erudito", "A"),
    ob("Assinale a alternativa em que o pronome está bem colocado:", "Não me esqueça.|Não esqueça-me.|Esqueça-me não.|Não esqueça me.", "A"),
    ob("“Os alunos que chegaram atrasados perderam a aula.” A oração destacada é:", "adjetiva restritiva|adjetiva explicativa|substantiva|adverbial", "A"),
    ob("Os versos livres e a ruptura formal caracterizam:", "o Modernismo|o Arcadismo|o Barroco|o Classicismo", "A"),
    ob("Em “Aluga-se casas”, o erro está em:", "concordância verbal|regência|crase|pontuação", "A"),
    ob("“Refiro-me ___ mudanças que vimos.” Completa-se com:", "a|às|ao|aos", "B"),
    ob("Qual autor é da 3ª geração modernista?", "Guimarães Rosa|Mário de Andrade|Oswald de Andrade|Manuel Bandeira", "A")
  ]);

  S("2", "Simulado 2 · Romantismo, Realismo e análise de texto", "Questões em estilo ENEM sobre escolas literárias e análise.", [
    ob("O Realismo valoriza principalmente:", "objetividade e análise da realidade|idealização da natureza|emoção e subjetivismo|misticismo", "A"),
    ob("No Romantismo, a 3ª geração é conhecida como:", "condoreira|ultrarromântica|nacionalista|simbolista", "A"),
    ob("Em “Fui à reunião, mas não entendi nada”, a conjunção introduz uma oração:", "coordenada adversativa|coordenada aditiva|subordinada causal|subordinada temporal", "A"),
    ob("Assinale a frase em que há regência correta:", "Assisti ao filme.|Assisti o filme.|Assisti no filme.|Assisti de o filme.", "A"),
    ob("O verbo do texto está em voz passiva em:", "A carta foi escrita pelo diretor.|O diretor escreveu a carta.|O diretor escreve cartas.|O diretor se escreveu.", "A"),
    ob("A figura “como um jardim precisa de terra” é:", "comparação|metáfora|hipérbole|anáfora", "A"),
    ob("Qual autor escreve “Vou-me embora pra Pasárgada”?", "Manuel Bandeira|Castro Alves|Álvares de Azevedo|Gonçalves Dias", "A"),
    ob("O narrador de Memórias Póstumas de Brás Cubas é:", "um defunto-autor|um narrador onisciente em terceira pessoa|um menino|uma personagem secundária", "A")
  ]);

  S("3", "Simulado 3 · Gramática e produção textual", "Questões em estilo ENEM sobre gramática, coesão e argumentação.", [
    ob("Qual conectivo indica consequência?", "de modo que|embora|para que|caso", "A"),
    ob("Assinale a alternativa com concordância nominal correta:", "Seguem anexas as cópias.|Seguem anexo as cópias.|Seguem anexos as cópias.|Segue anexa as cópias.", "A"),
    ob("“Não lhe disse nada” está correto porque:", "a palavra atrativa “não” puxa o pronome para antes do verbo|o pronome deve ficar no fim|é mesóclise|é ênclise obrigatória", "A"),
    ob("Assinale a frase em que a crase é obrigatória:", "Vou à feira amanhã.|Vou a Roma amanhã.|Vou a pé.|Vou a fazenda.", "A"),
    ob("Em um texto dissertativo, o uso de conectivos variados ajuda a:", "organizar a relação lógica entre as ideias|aumentar o número de palavras|evitar argumentos|copiar outros textos", "A"),
    ob("Um argumento de autoridade se apoia em:", "uma fonte confiável, como lei ou pesquisa|uma opinião pessoal|um sentimento|uma piada", "A"),
    ob("Qual é a classificação de “pois” em “Saia, pois chove”?", "explicativo|conclusivo|adversativo|aditivo", "A"),
    ob("A proposta de intervenção deve conter:", "agente, ação, meio, finalidade e detalhamento|apenas uma frase de efeito|uma citação|o título", "A")
  ]);

  S("4", "Simulado 4 · Revisão geral do 3º ano", "Questões de revisão: literatura, gramática e interpretação.", [
    ob("O texto “A saudade é um sentimento que ocupa o lugar do que se perdeu” apresenta:", "uma definição de saudade|uma ordem|uma pergunta|uma ironia", "A"),
    ob("Qual movimento valoriza a poesia de forma elaborada, com rigor formal e tema mitológico?", "Parnasianismo|Modernismo|Romantismo|Pré-modernismo", "A"),
    ob("Assinale a alternativa em que a oração destacada é subordinada adverbial condicional:", "Vou à praia, caso faça sol.|Vou à praia, mas não sei.|Vou à praia e volto.|Vou à praia; logo, cheguei.", "A"),
    ob("“Espero que você venha” apresenta uma oração:", "substantiva objetiva direta|adjetiva|adverbial|coordenada", "A"),
    ob("Em “O vento sussurrava nas folhas”, há:", "personificação|hipérbole|paradoxo|elipse", "A"),
    ob("A forma verbal “tínhamos” está no:", "pretérito imperfeito|pretérito perfeito|futuro do pretérito|presente", "A"),
    ob("Sobre “Fazem dez anos”, a norma-padrão recomenda:", "Faz dez anos.|Fazem dez anos.|Fizeram dez anos.|Fazia dez anos.", "A"),
    ob("A linguagem de Guimarães Rosa se destaca por:", "invenção de palavras e regionalismo|norma culta rígida|métrica clássica|linguagem jurídica", "A")
  ]);
})();
