/* 3º ano do Ensino Médio · Gramática (18 materiais). */
(function () {
  "use strict";
  var H = window.BIBLIOTECA.h, Y = H.para("3EM"), ob = H.ob, dis = H.dis;

  function G(id, titulo, resumo, li, qs, extra) {
    /* distribui a posição da resposta correta nas objetivas, sem alterar qual alternativa é a certa */
    var hash = id.split("").reduce(function (x, ch) { return x + ch.charCodeAt(0); }, 0);
    var alvo = [2, 0, 3, 1, 3, 0, 1, 2], k = hash % 6;
    qs.forEach(function (q) {
      if (!q.alt) return;
      var t = alvo[k++ % alvo.length] % q.alt.length, tmp = q.alt[t];
      q.alt[t] = q.alt[q.g]; q.alt[q.g] = tmp; q.g = t;
    });
    var b = [H.te("Para lembrar", li)];
    if (extra) b.push(extra);
    b.push(H.qs(qs));
    Y.m("gramatica", "g-" + id, titulo, ["Gramática"], resumo, b);
  }

  G("coordenadas", "Orações coordenadas: sindéticas e assindéticas", "Valores das conjunções coordenativas e uso da vírgula.", [
    "**Assindética**: coordenação sem conjunção, marcada pela vírgula (//Chegou, viu, venceu//).",
    "**Sindética**: com conjunção. Aditiva (//e, nem, não só… mas também//), adversativa (//mas, porém, contudo//), alternativa (//ou… ou//), conclusiva (//logo, portanto//), explicativa (//pois, que//).",
    "Antes de conjunção adversativa, use vírgula. Antes de //e// aditivo com sujeitos diferentes, também."
  ], [
    ob("“Chegou, viu, venceu.” A oração é coordenada:", "assindética|sindética aditiva|sindética adversativa|sindética conclusiva", "A"),
    ob("“Não só estudou, mas também trabalhou.” O valor da coordenação é:", "aditiva|adversativa|alternativa|explicativa", "A"),
    ob("“O trabalho era longo, porém terminamos cedo.” O valor é:", "conclusiva|adversativa|explicativa|alternativa", "B"),
    ob("“Não chore, pois a vida continua.” O valor de //pois// é:", "conclusivo|explicativo|adversativo|aditivo", "B"),
    dis("Por que se usa vírgula antes de “mas” em “Estudei, mas não entendi”?", "Porque “mas” inicia uma oração coordenada adversativa, e a vírgula separa as duas orações.", 3),
    dis("Reescreva usando conjunção conclusiva: “A prova terminou cedo. Fomos embora.”", "A prova terminou cedo; por isso (portanto), fomos embora.", 2)
  ]);

  G("subst", "Orações subordinadas substantivas", "Seis funções sintáticas e as conjunções //que// e //se//.", [
    "A oração subordinada **substantiva** exerce a função de um substantivo na oração principal: sujeito, objeto direto, objeto indireto, predicativo, complemento nominal ou aposto.",
    "São introduzidas por **que** (integrante) ou **se** (integrante, em dúvida) e, às vezes, por pronomes e advérbios interrogativos.",
    "Dica: substitua a oração por um substantivo. “Espero **que você venha**” equivale a “Espero **a sua vinda**”: é objetiva direta."
  ], [
    ob("“É preciso **que todos estudem**.” A oração destacada é:", "subjetiva|objetiva direta|predicativa|apositiva", "A"),
    ob("“Duvido **que ele aceite a proposta**.” A oração é:", "objetiva direta|subjetiva|apositiva|completiva nominal", "A"),
    ob("“Não sei **se ele virá**.” A oração destacada é:", "subjetiva|objetiva direta|adverbial condicional|apositiva", "B"),
    ob("“O problema é **que faltam professores**.” A oração é:", "predicativa|objetiva indireta|adjetiva|adverbial causal", "A"),
    dis("Classifique a oração destacada em “Lembro-me **de que você prometeu voltar**”.", "Objetiva indireta (complementa o verbo “lembrar-se de”).", 2)
  ]);

  G("adjet", "Orações subordinadas adjetivas: restritivas e explicativas", "Pronomes relativos, vírgula e sentido do período.", [
    "A oração **adjetiva** caracteriza um substantivo e é iniciada por um **pronome relativo**: //que, quem, cujo, onde, o qual, a qual, quanto//.",
    "**Restritiva**: limita o sentido do antecedente e não usa vírgula (//Os alunos que estudaram foram aprovados//).",
    "**Explicativa**: acrescenta uma informação sobre o antecedente, que já está definido, e usa vírgulas (//Os alunos, que estudaram, foram aprovados//).",
    "**Cujo** concorda com o termo seguinte (//cujo// + substantivo), não com o antecedente: //a aluna cujos pais//."
  ], [
    ob("“A cidade **onde nasci** é pequena.” A oração destacada é:", "adjetiva restritiva|adjetiva explicativa|adverbial locativa|substantiva", "A"),
    ob("“Meu pai, **que é médico**, viajou.” Sobre a oração destacada, é correto afirmar:", "restritiva, sem vírgula|explicativa, entre vírgulas|substantiva objetiva|adverbial causal", "B"),
    ob("Em “o escritor **cujas obras** li”, o pronome //cujas// concorda com:", "escritor|obras|li|cujo", "B"),
    ob("A forma correta com pronome relativo é:", "O livro que eu preciso é caro.|O livro do qual eu preciso é caro.|O livro onde eu preciso é caro.|O livro quem eu preciso é caro.", "B"),
    dis("Explique a diferença de sentido: “Os produtos que vendemos são importados” × “Os produtos, que vendemos, são importados”.", "Na primeira, a oração é restritiva: só alguns produtos são importados. Na segunda, é explicativa: todos os produtos vendidos são importados.", 4)
  ]);

  G("adverb", "Orações subordinadas adverbiais", "Causa, consequência, condição, concessão, finalidade, tempo, comparação, conformidade e proporção.", [
    "A oração **adverbial** funciona como um advérbio e indica uma circunstância da ação principal.",
    "- **Causa** (porque, visto que, já que); **consequência** (de modo que, tanto que); **condição** (se, caso, desde que); **concessão** (embora, ainda que, mesmo que).",
    "- **Finalidade** (para que, a fim de que); **tempo** (quando, enquanto, assim que); **comparação** (como, assim como); **conformidade** (conforme, segundo); **proporção** (à medida que, quanto mais… mais).",
    "Atenção: o valor depende do conectivo, não da ordem das orações."
  ], [
    ob("“Estudou muito, **tanto que passou em primeiro lugar**.” A oração destacada indica:", "consequência|causa|finalidade|concessão", "A"),
    ob("“**Embora chovesse**, saímos.” A oração destacada indica:", "concessão|condição|causa|proporção", "A"),
    ob("“Vou ao mercado **para que** você possa descansar.” A oração destacada indica:", "finalidade|causa|tempo|comparação", "A"),
    ob("“**À medida que** lia, compreendia melhor.” A oração destacada indica:", "tempo|proporção|conformidade|condição", "B"),
    dis("Classifique: “Não viajarei **caso chova**.”", "Adverbial condicional (condição), introduzida por “caso”.", 2)
  ]);

  G("reduzidas", "Orações reduzidas: infinitivo, gerúndio e particípio", "Como reduzir uma oração e o cuidado com o sujeito.", [
    "A oração **reduzida** tem o verbo no infinitivo (//-r//), no gerúndio (//-ndo//) ou no particípio (//-do//). Ela tem sentido de oração desenvolvida.",
    "- **Infinitivo**: //Ao chegar//, cumprimentou todos (= quando chegou).",
    "- **Gerúndio**: //Chegando// cedo, pegou um bom lugar (= como chegou cedo).",
    "- **Particípio**: //Terminada// a prova, saímos (= depois que a prova terminou).",
    "Erro comum: reduzida sem sujeito compatível com o da principal, como em “Saindo de casa, o ônibus passou” (quem saiu? o ônibus?)."
  ], [
    ob("“**Terminada a aula**, os alunos saíram.” A oração reduzida é de:", "particípio|infinitivo|gerúndio|nenhuma", "A"),
    ob("“**Chegando** ao hotel, descansei.” A forma reduzida equivale a:", "quando cheguei|porque cheguei|embora chegasse|para chegar", "A"),
    ob("“**Ao sair**, esqueci a chave.” A oração reduzida equivale a:", "quando saí|porque saí|se saí|embora saísse", "A"),
    ob("Qual frase apresenta erro de sujeito na oração reduzida?", "Ao entrar na sala, o quadro estava limpo.|Saindo de casa, a chuva começou.|Chegando cedo, encontrei a porta aberta.|Terminada a prova, entregamos as folhas.", "B"),
    dis("Reescreva desenvolvendo a reduzida: “Havendo muitos candidatos, o concurso foi adiado.”", "Como havia muitos candidatos, o concurso foi adiado. (ou: Porque havia muitos candidatos…)", 2)
  ]);

  G("conc-nominal", "Concordância nominal: casos especiais", "Adjetivo, numeral, particípio e as expressões que causam dúvida.", [
    "O adjetivo concorda com o substantivo em gênero e número. Casos que exigem atenção:",
    "- **Um e outro, nem um nem outro**: o substantivo fica no singular (//um e outro candidato//).",
    "- **É bom, é necessário, é proibido** (predicativo com sujeito oculto ou indeterminado): permanece no masculino singular (//É necessário paciência//), se o sujeito não estiver determinado.",
    "- **Anexo, incluso, mesmo, próprio**: concordam com o termo a que se referem (//Seguem anexas as cópias//).",
    "- **Meio**: como adjetivo, concorda; como advérbio, fica invariável (//Estou meio cansada//)."
  ], [
    ob("“Seguem ___ as declarações.”", "anexo|anexas|anexos|anexa", "B"),
    ob("“Estamos ___ cansadas.” (advérbio de intensidade)", "meio|meias|meios|meia", "A"),
    ob("“São ___ os documentos.” (concordância com “necessário”, sujeito posposto)", "necessário|necessários|necessária|necessárias", "B"),
    ob("“Mais de um aluno ___ a prova.”", "fez|fizeram|fizesse|fazem", "A"),
    dis("Corrija: “Seguem em anexo as fotos.”", "Seguem anexas as fotos. (ou: Seguem, em anexo, as fotos.)", 2)
  ]);

  G("conc-verbal", "Concordância verbal: regra geral e sujeito composto", "Sujeito simples, composto, com //se// e com expressões partitivas.", [
    "O verbo concorda com o **sujeito** em pessoa e número.",
    "- **Sujeito composto** posposto: o verbo pode ir ao plural ou concordar com o núcleo mais próximo (//Chegou Ana e Pedro//, ou //Chegaram Ana e Pedro//).",
    "- **Sujeito composto** anteposto: o verbo vai sempre ao plural (//Ana e Pedro chegaram//).",
    "- **Expressões partitivas** (//a maioria de, grande parte de, metade de//): o verbo pode concordar com o núcleo (//a maioria dos alunos aprovou//) ou com o termo partitivo no singular, se a ideia for coletiva.",
    "- **Pronome de tratamento** (//Vossa Excelência//): verbo na 3ª pessoa."
  ], [
    ob("“A maioria dos alunos ___ a proposta.”", "aprovou|aprovaram|aprovariam|aprovavam", "A"),
    ob("“Ana e Pedro ___ juntos.” (sujeito anteposto)", "chegou|chegaram|chegaria|chegava", "B"),
    ob("“Vossa Excelência ___ a decisão.” (pronome de tratamento)", "tomaram|tomou|tomaste|tomastes", "B"),
    ob("“Houve muitos problemas.” Qual é a classificação do verbo “haver”?", "impessoal, no singular|pessoal, concordando com problemas|auxiliar|transitivo direto", "A"),
    dis("Corrija: “Fazem dez anos que nos conhecemos.”", "Faz dez anos que nos conhecemos. (Fazer, indicando tempo decorrido, é impessoal.)", 2)
  ]);

  G("conc-casos", "Concordância verbal: casos especiais (partes do todo, //se// e “ser”)", "Verbo “ser” com predicativo, índice de indeterminação e voz passiva sintética.", [
    "- **Verbo “ser”** com sujeito e predicativo no plural, ou com pronome: concorda com o termo que estiver no plural, em geral o sujeito (//Essas são as dificuldades//).",
    "- **Pronome “se” apassivador**: o verbo concorda com o sujeito paciente (//Vendem-se casas//).",
    "- **Índice de indeterminação do sujeito (se + verbo transitivo indireto)**: o verbo fica no singular (//Precisa-se de professores//).",
    "- **Porcentagem e fração**: concordam com o numeral (//20% dos alunos chegaram//; //20% dos alunos chegou// é variação menos aceita na norma-padrão)."
  ], [
    ob("“Vendem-se ___ no bairro.”", "casa|casas|casos|casamentos", "B"),
    ob("“Precisa-se ___ auxiliares.” (índice de indeterminação)", "de|de os|ao|em", "A"),
    ob("“Essas são ___ dificuldades.” (verbo “ser”, concorda com o termo plural)", "a principal|as principais|o principal|os principal", "B"),
    ob("“Trinta por cento dos alunos ___ à festa.” (norma-padrão)", "compareceram|compareceu|compareciam|comparecerá", "A"),
    dis("Corrija: “Aluga-se apartamentos mobiliados.”", "Alugam-se apartamentos mobiliados.", 2)
  ]);

  G("reg-verbal-1", "Regência verbal: verbos transitivos indiretos", "Verbos que exigem preposição e o cuidado com os pronomes //lhe// e //o//.", [
    "**Regência** é a relação entre o verbo e seus complementos. Verbos transitivos indiretos pedem preposição.",
    "- **Assistir** (ver) pede **a**: //assisti ao filme//. Assistir (ajudar) é transitivo direto: //assistiu o doente//.",
    "- **Obedecer** e **desobedecer** pedem **a**: //obedeça às regras//; //obedeça-lhes//.",
    "- **Preferir** pede **a** (sem comparação com “do que”): //prefiro cinema a teatro//.",
    "- **Visar** (ter como objetivo) é transitivo indireto: //visamos à aprovação//; **visar** (mirar) é transitivo direto."
  ], [
    ob("“Assisti ___ filme ontem.” (ver)", "ao|o|em|a", "A"),
    ob("“Prefiro cinema ___ teatro.”", "a|do que|em|de", "A"),
    ob("“Todos devem obedecer ___ leis.”", "às|as|aos|a", "A"),
    ob("“Visamos ___ aprovação dos alunos.”", "à|a|ao|a a", "A"),
    dis("Reescreva usando pronome oblíquo: “Obedeci às regras.”", "Obedeci-lhes. (ou: obedeci a elas)", 2)
  ]);

  G("reg-verbal-2", "Regência verbal: verbos com mais de uma regência", "Ir, chegar, aspirar, preferir e outros verbos que mudam de sentido ao mudar de regência.", [
    "Alguns verbos mudam de sentido conforme a regência:",
    "- **Ir**: //ir a// (lugar) e //ir de// (origem): //fui a Roma//; //vim de Roma//.",
    "- **Chegar**: //chegar a// (lugar); //chegar em// (informal, ou com sentido de tocar).",
    "- **Aspirar**: //aspirar a// (desejar, pretender); //aspirar// (inspirar o ar) é transitivo direto.",
    "- **Implicar**: //implicar em// (acarretar, ter como consequência); //implicar com// (provocar, irritar).",
    "- **Namorar**, **obedecer**, **pagar**: uso transitivo direto ou indireto, conforme o sentido."
  ], [
    ob("“Chegamos ___ capital ao amanhecer.” (norma-padrão)", "à|em|na|a", "A"),
    ob("“O novo cargo aspira ___ maior responsabilidade.”", "a|de|por|em", "A"),
    ob("“A decisão implicou ___ mudanças importantes.” (acarretar)", "em|a|com|de", "A"),
    ob("“Vou ___ São Paulo amanhã.”", "a|de|em|para", "A"),
    dis("Explique a diferença de sentido: “Ele implicou com o colega” × “A decisão implicou mudanças”.", "No primeiro, “implicar com” significa provocar, importunar; no segundo, “implicar em” significa acarretar, ter como consequência.", 3)
  ]);

  G("reg-nominal", "Regência nominal", "Substantivos, adjetivos e advérbios que exigem preposição.", [
    "A **regência nominal** envolve substantivos, adjetivos e advérbios que exigem uma preposição para completar seu sentido.",
    "- **Atencioso** com/para com; **bom para** (ou bom em); **preferível a**; **residente em**; **compatível com**.",
    "- **Obediente a**; **acessível a**; **necessário a** (ou para); **relativo a**.",
    "- Na dúvida, procure no dicionário ou verifique a construção mais usada em textos formais."
  ], [
    ob("“Ele é um professor atencioso ___ alunos.”", "com os|aos|para os|a os", "A"),
    ob("“A solução é compatível ___ o orçamento.”", "com|a|para|de", "A"),
    ob("“Esta medida é preferível ___ a anterior.”", "a|de|com|para", "A"),
    ob("“O documento é necessário ___ a inscrição.”", "para|a|de|em", "A"),
    dis("Corrija: “Ele era residente de Florianópolis.”", "Ele era residente em Florianópolis.", 2)
  ]);

  G("crase-regra", "Crase: a regra geral e o teste prático", "Fusão da preposição //a// com o artigo //a(s)// e o teste de substituição.", [
    "**Crase** é a fusão da preposição **a** com o artigo feminino **a(s)**, indicada pelo acento grave (à, às).",
    "**Teste prático**: troque a palavra feminina por uma masculina. Se aparecer **ao(s)**, há crase: //Vou à escola// (Vou ao colégio).",
    "Há crase diante de palavras femininas que pedem **a** como preposição e aceitam artigo: //refiro-me à lei//, //cheguei à cidade//.",
    "Não há crase diante de verbos, de palavras masculinas, de pronomes pessoais e de pronomes de tratamento que não aceitam artigo."
  ], [
    ob("“Fui ___ feira com minha mãe.”", "a|à|às|ao", "B"),
    ob("“Refiro-me ___ questões da prova.”", "a|à|às|aos", "C"),
    ob("“Não entreguei ___ professora o trabalho.”", "a|à|às|ao", "B"),
    ob("“Assisti ___ filme ontem.”", "a|à|ao|às", "C"),
    dis("Explique por que há crase em “Obedeço à lei”.", "O verbo obedecer exige a preposição a, e “lei” aceita o artigo a (a lei). A fusão a + a gera crase.", 3)
  ]);

  G("crase-casos", "Crase: locuções, pronomes e casos especiais", "Locuções femininas, pronome demonstrativo “aquele/aquela” e o que não leva crase.", [
    "Há crase em **locuções adverbiais, prepositivas e conjuntivas** femininas: //à noite//, //às pressas//, //à medida que//, //à procura de//.",
    "Há crase diante de **aquele(s), aquela(s), aquilo**, quando a preposição a é exigida pelo verbo: //Refiro-me àquela proposta//.",
    "Não há crase antes de **pronomes de tratamento** masculinos ou que não aceitam artigo (//a você//, //a Vossa Excelência//), exceto **senhora, senhorita, dona** (//à senhora//).",
    "Não há crase diante de palavras repetidas (//cara a cara//), de verbos e de artigo indefinido (//a uma pessoa//)."
  ], [
    ob("“Estudamos ___ noite para a prova.”", "à|a|às|ao", "A"),
    ob("“Dirigi-me ___ senhora da recepção.”", "à|a|às|ao", "A"),
    ob("“Mandei um recado ___ você.”", "à|a|ao|às", "B"),
    ob("“Refiro-me ___ aquela proposta que apresentei.”", "a|à|às|aos", "B"),
    dis("Justifique a ausência de crase em “Respondemos a Vossa Excelência com brevidade”.", "Antes de pronome de tratamento masculino (Vossa Excelência) não se usa crase: o pronome não aceita artigo.", 3)
  ]);

  G("colocacao-1", "Colocação pronominal: próclise, mesóclise e ênclise", "Posições do pronome oblíquo e as regras básicas.", [
    "- **Próclise**: pronome antes do verbo (//Não me disseram//).",
    "- **Ênclise**: pronome depois do verbo, com hífen (//Disseram-me//).",
    "- **Mesóclise**: pronome no meio do futuro do presente ou do pretérito (//Dar-te-ei//; //Dar-te-ia//).",
    "Regra básica: no início de frase, ou depois de vírgula (em alguns casos), usa-se ênclise (//Ofereço-lhe ajuda//)."
  ], [
    ob("“___ dei o recado ontem.” (início de frase)", "Me|Mo|Lhe|Te", "A"),
    ob("“Ofereceram-___ uma vaga.” (pronome de terceira pessoa)", "lhe|me|nos|te", "A"),
    ob("“Dar-___-ei o livro amanhã.” (mesóclise)", "te|me|lhe|nos", "A"),
    ob("“Não ___ entreguei o trabalho.”", "lhe|me|nos|se", "A"),
    dis("Reescreva em ênclise: “Me disseram a verdade.”", "Disseram-me a verdade.", 2)
  ]);

  G("colocacao-2", "Colocação pronominal: palavras atrativas e registro formal", "Como “não”, “que”, “nunca” e os pronomes relativos atraem o pronome.", [
    "Algumas palavras **atraem** o pronome para antes do verbo (próclise): **não, nunca, jamais, que, quem, se, todo, tudo, já (quando não está no início)**.",
    "Exemplo: //Não o vi//; //Quem me chamou?//; //Espero que me ajudem//.",
    "Na linguagem formal e escrita da norma-padrão, prefere-se a próclise nesses casos; na fala, a ênclise é comum, mas evite-a no texto dissertativo."
  ], [
    ob("“Ninguém ___ avisou da mudança.” (palavra atrativa: “ninguém”)", "me|mo|lhe|nos", "A"),
    ob("“Espero que ___ compreendam.” (palavra atrativa: “que”)", "os|lhes|nos|vos", "A"),
    ob("“Já ___ disseram a verdade.” (palavra atrativa: “já”)", "me|nos|lhe|se", "A"),
    ob("Qual frase respeita a norma-padrão?", "Não lhe disse nada.|Não disse-lhe nada.|Não disse lhe nada.|Não dizê-lhe nada.", "A"),
    dis("Reescreva usando próclise: “Espero ajudá-la.”", "Espero que a ajude. (A palavra atrativa “que” puxa o pronome para antes do verbo.)", 2)
  ]);

  G("virgula-sub", "Vírgula e orações subordinadas", "Quando separar a oração subordinada da principal.", [
    "- **Adjetiva explicativa** e **adverbial deslocada** (no início ou no meio): usam vírgula.",
    "- **Substantiva** (objetiva direta, subjetiva, predicativa): sem vírgula antes da oração, pois ela é termo essencial da principal.",
    "- **Adjetiva restritiva** e **substantiva objetiva direta**: sem vírgula.",
    "Erro comum: separar sujeito e verbo, ou verbo e complemento, com vírgula, mesmo quando há oração subordinada."
  ], [
    ob("Em qual frase a vírgula está correta?", "Acredito, que você vai conseguir.|Acredito que você vai conseguir.|Acredito que, você vai conseguir.|Acredito, que, você vai conseguir.", "B"),
    ob("“Quando a chuva parou, saímos.” A vírgula está correta porque:", "a oração adverbial deslocada vem antes da principal|a oração é substantiva|a oração é restritiva|não há oração subordinada", "A"),
    ob("“O aluno que chegou atrasado perdeu a prova.” Por que não há vírgula antes de “que”?", "a oração é restritiva|a oração é explicativa|a oração é coordenada|a oração é reduzida", "A"),
    ob("“Os candidatos, que foram aprovados, comemoraram.” A oração destacada é:", "explicativa|restritiva|substantiva|reduzida", "A"),
    dis("Pontue: “Disse ao professor que não entendera a questão.”", "Disse ao professor que não entendera a questão. (sem vírgula antes de “que”, pois a oração é objetiva direta)", 2)
  ]);

  G("termos", "Termos da oração: objeto, predicativo e agente da passiva", "Complementos verbais, predicativo do sujeito e do objeto e agente da passiva.", [
    "- **Objeto direto**: complemento sem preposição (//comprou o livro//).",
    "- **Objeto indireto**: complemento com preposição (//gosta de música//).",
    "- **Predicativo do sujeito**: atribui uma característica ao sujeito por meio de um verbo de ligação (//Ele parece cansado//).",
    "- **Predicativo do objeto**: atribui uma característica ao objeto direto (//Achei o filme chato//).",
    "- **Agente da passiva**: quem pratica a ação na voz passiva, introduzido por **por** (//foi escrito pelo professor//)."
  ], [
    ob("Em “Achei o livro interessante”, “interessante” é:", "predicativo do objeto|predicativo do sujeito|objeto direto|adjunto adnominal", "A"),
    ob("Em “O menino parecia nervoso”, “nervoso” é:", "predicativo do sujeito|predicativo do objeto|objeto indireto|complemento nominal", "A"),
    ob("Em “A carta foi escrita pelo diretor”, “pelo diretor” é:", "agente da passiva|objeto indireto|adjunto adverbial|predicativo", "A"),
    ob("Em “Não gosto de injustiça”, “de injustiça” é:", "objeto indireto|objeto direto|predicativo|adjunto adnominal", "A"),
    dis("Classifique o termo destacado: “Consideraram o projeto **inviável**.”", "Predicativo do objeto (atribui característica ao objeto direto “o projeto”).", 2)
  ]);

  G("regencia-verbal-3", "Regência verbal: verbos que pedem //de// e //em//", "Verbos como “lembrar”, “esquecer”, “precisar”, “confiar”, “acreditar”, “insistir” e “consistir”.", [
    "- **Lembrar** e **esquecer**: transitivos diretos quando não são pronominais (//Esqueci o nome//); pronominais com preposição **de** (//Lembrei-me do nome//).",
    "- **Precisar** (necessitar) pede **de**: //Precisamos de ajuda//. Precisar (determinar com exatidão) é transitivo direto.",
    "- **Confiar** e **acreditar** pedem **em** (//confio em você//; //acredito em Deus//).",
    "- **Consistir** pede **em**: //o problema consiste na falta de professores//."
  ], [
    ob("“Preciso ___ sua ajuda.”", "de|em|a|por", "A"),
    ob("“Ninguém se lembrou ___ aniversário dela.”", "do|o|em|com", "A"),
    ob("“O sucesso consiste ___ persistência.”", "em|de|a|com", "A"),
    ob("“Confio ___ tua palavra.”", "em|a|de|com", "A"),
    dis("Corrija a regência: “Lembrei do compromisso.” (sentido de recordar-se)", "Lembrei-me do compromisso. (Com a forma pronominal “lembrar-se”, usa-se a preposição “de”.)", 2)
  ]);

})();
