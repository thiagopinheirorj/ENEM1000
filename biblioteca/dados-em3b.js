/* 3º ano do Ensino Médio · Interpretação de texto (20 materiais). Trechos citados são breves; os demais são textos originais. */
(function () {
  "use strict";
  var H = window.BIBLIOTECA.h, Y = H.para("3EM"), ob = H.ob, dis = H.dis;

  function I(id, titulo, resumo, textos, qs, assunto) {
    var hash = id.split("").reduce(function (x, ch) { return x + ch.charCodeAt(0); }, 0);
    var alvo = [1, 3, 0, 2, 3, 1, 2, 0], k = hash % 8;
    qs.forEach(function (q) {
      if (!q.alt) return;
      var t = alvo[k++ % alvo.length] % q.alt.length, tmp = q.alt[t];
      q.alt[t] = q.alt[q.g]; q.alt[q.g] = tmp; q.g = t;
    });
    var b = [H.i("Leia o(s) texto(s) com atenção e responda às questões.")].concat(textos, [H.qs(qs)]);
    Y.m("interpretacao", "i-" + id, titulo, assunto || ["Interpretação", "Literatura"], resumo, b);
  }

  /* ---------------- PRÉ-MODERNISMO ---------------- */
  I("euclides-sertanejo", "Euclides da Cunha: o sertanejo", "Pré-modernismo: visão científica e ensaística do sertão em trecho de Os Sertões.", [
    H.t("Trecho", [
      "O sertanejo é, antes de tudo, um forte. Não tem o raquitismo exaurido do caboclo; é reto, de ossatura e musculatura rija, e tem a extrema agilidade dos nervos.",
      "A seca, que o isola e o mata, também o forja: o homem do sertão sobrevive pela resistência, não pela ostentação de força."
    ], "Euclides da Cunha, Os Sertões (1902), trecho adaptado"),
  ], [
    ob("Segundo o trecho, o sertanejo é caracterizado sobretudo por:", "fragilidade física|força e resistência|vida urbana|riqueza material", "B"),
    ob("A expressão “homem do sertão” indica:", "uma classe social privilegiada|um tipo humano regional|um personagem fictício|um estrangeiro", "B"),
    ob("Qual figura de linguagem aparece em “A seca… também o forja”?", "metáfora|ironia|eufemismo|apóstrofe", "A"),
    dis("Explique a relação entre a seca e o caráter do sertanejo, segundo o texto.", "A seca isola e mata, mas também forja o homem: a adversidade molda sua resistência, que se torna marca do caráter sertanejo.", 4)
  ], ["Literatura", "Interpretação"]);

  I("lima-barreto-cidade", "Lima Barreto: a cidade e a ilusão", "Pré-modernismo: crítica ao nacionalismo ingênuo e à burocracia, em texto inspirado no autor.", [
    H.t("Texto", [
      "Na repartição, o funcionário lia os jornais com a solenidade de quem decifra o destino da pátria. Falava do progresso como quem fala de um parente distante, sempre elogiando e nunca indo visitar.",
      "À tarde, voltava para a casa dos subúrbios com a mesma crença: que o país, um dia, haveria de corresponder ao que nos ensinaram na escola."
    ], "Texto original, inspirado na obra de Lima Barreto"),
  ], [
    ob("A ironia do texto se concentra na:", "crença ingênua do funcionário no progresso nacional|descrição da natureza|fala de um parente|leitura de um livro", "A"),
    ob("A expressão “como quem decifra o destino da pátria” cria:", "um tom solene que contrasta com a realidade|uma descrição realista de uma cidade|uma citação científica|um diálogo entre personagens", "A"),
    ob("O narrador do texto é:", "observador em terceira pessoa|personagem em primeira pessoa|autor onisciente|narrador infantil", "A"),
    dis("Relacione o texto ao projeto de crítica social da obra de Lima Barreto.", "O texto expõe a distância entre o discurso nacionalista e a vida cotidiana do subúrbio, criticando o otimismo ilusório de quem repete ideais sem vivê-los.", 4)
  ], ["Literatura", "Interpretação"]);

  I("lobato-jeca", "Monteiro Lobato: o retrato do caboclo", "Pré-modernismo: visão crítica e crônica do homem rural, em texto inspirado em Urupês.", [
    H.t("Texto", [
      "O caboclo da roça vivia de cócoras, à porta do rancho, sem plano nem vontade. Não era preguiça de nascença, dizia o viajante que passava: era a doença que lhe tirava as forças e a esperança.",
      "A solução, pensava o viajante, estava na ciência e na escola, e não apenas no trabalho braçal."
    ], "Texto original, inspirado em Urupês, de Monteiro Lobato (1918)"),
  ], [
    ob("O texto apresenta o caboclo como vítima de:", "condições de saúde e falta de acesso a recursos|sua própria escolha|um destino divino|hábitos urbanos", "A"),
    ob("A expressão “de cócoras” sugere:", "imobilidade e falta de perspectiva|viagem e movimento|festa|trabalho intenso", "A"),
    ob("Segundo o viajante, a solução está em:", "ciência e escola|mais trabalho braçal|abandonar a roça|esperar pelo governo", "A"),
    dis("Explique a crítica social presente no texto e relacione-a ao debate sobre saúde pública.", "O texto critica a visão de que o homem do campo é preguiçoso por natureza, atribuindo sua condição a doenças e à falta de políticas de saúde e educação.", 4)
  ], ["Literatura", "Interpretação"]);

  I("cronica-rio", "Crônica: o bonde e a cidade", "Pré-modernismo: contraste entre progresso e vida popular, em crônica original.", [
    H.t("Texto", [
      "O bonde atravessava a cidade com o mesmo barulho de sempre. No banco da frente, um operário cochilava com a marmita no colo; atrás, uma senhora conversava com a vizinha sobre a vacina que todos temiam.",
      "Lá fora, prédios novos cresciam, anunciando um futuro que ninguém naquele bonde tinha tempo de conhecer."
    ], "Texto original"),
  ], [
    ob("O contraste central do texto é entre:", "o progresso urbano e a vida cotidiana dos passageiros|a natureza e a cidade|dois romances|duas épocas históricas", "A"),
    ob("A expressão “um futuro que ninguém naquele bonde tinha tempo de conhecer” sugere:", "a distância entre o desenvolvimento e a população comum|uma previsão científica|um desejo de viagem|uma lembrança de infância", "A"),
    ob("O “barulho de sempre” do bonde indica:", "a rotina dos passageiros|uma festa popular|um acidente|uma novidade", "A"),
    dis("Que sentido tem a “vacina que todos temiam” no conjunto do texto?", "Ela representa as tensões entre a modernização e a população, que desconfiava das transformações impostas pelo progresso urbano.", 3)
  ], ["Literatura", "Interpretação"]);

  /* ---------------- MODERNISMO: 1ª GERAÇÃO ---------------- */
  I("oswald-poesia-fatos", "Oswald de Andrade: a poesia nos fatos", "Modernismo (1ª geração): o princípio de uma poesia ligada à vida cotidiana.", [
    H.poema("Trecho de manifesto", "A poesia existe nos fatos.", "Oswald de Andrade, Manifesto da Poesia Pau-Brasil (1924), trecho"),
    H.t("Comentário", [
      "A frase defende uma poesia que parte do cotidiano e da experiência, afastando-se do lirismo tradicional e da linguagem erudita."
    ], "Texto original")
  ], [
    ob("A frase “A poesia existe nos fatos” defende:", "uma poesia ligada ao cotidiano e à experiência|a poesia puramente formal|a poesia de tema mitológico|a poesia sem relação com o mundo", "A"),
    ob("A proposta de Oswald se opõe principalmente:", "ao lirismo tradicional e à linguagem erudita|à vida urbana|à linguagem coloquial|ao humor", "A"),
    ob("Qual é o movimento literário associado ao manifesto?", "Modernismo|Romantismo|Parnasianismo|Barroco", "A"),
    dis("Explique como a frase de Oswald se relaciona à ruptura proposta pela Semana de Arte Moderna.", "A Semana rompeu com a erudição e o academicismo; a frase defende uma poesia enraizada na realidade brasileira e nas experiências comuns, em linha com essa ruptura.", 4)
  ], ["Literatura", "Interpretação"]);

  I("mario-cidade-tumulto", "Mário de Andrade: a cidade em tumulto", "Modernismo (1ª geração): fragmentação e ritmo da cidade, em texto inspirado na obra do autor.", [
    H.t("Texto", [
      "São Paulo era um tumulto de vozes, buzinas e sotaques. Gente de toda parte cruzava as ruas, e cada conversa parecia uma língua nova, feita de pedaços de outras.",
      "Nessa mistura, o poeta buscava o ritmo da cidade e tentava escrever como se fala, sem medo do erro, sem a farda da gramática."
    ], "Texto original, inspirado em Paulicéia Desvairada (1922)"),
  ], [
    ob("A imagem da cidade no texto é construída por:", "fragmentos de sons e vozes que se misturam|uma descrição calma e silenciosa|uma lista de regras gramaticais|um relato histórico", "A"),
    ob("A expressão “sem a farda da gramática” indica:", "a recusa da linguagem normativa e rígida|uma ordem militar|um elogio à disciplina|uma citação de um manual", "A"),
    ob("O texto defende, para a poesia, uma linguagem:", "que se aproxime da fala cotidiana|erudita e rebuscada|exclusivamente formal|sem relação com o ritmo", "A"),
    dis("Relacione o texto ao ideal modernista de uma língua brasileira.", "O texto valoriza a fala popular e a mistura de sotaques, em consonância com a defesa de uma língua brasileira, afastada da norma lusitana.", 4)
  ], ["Literatura", "Interpretação"]);

  I("alcantara-bras", "Alcântara Machado: imigrantes em São Paulo", "Modernismo (1ª geração): prosa curta e linguagem coloquial sobre a vida dos imigrantes.", [
    H.t("Texto", [
      "Chegou no bairro com uma mala de papelão e um sotaque que ninguém entendia direito. Trabalhou na fábrica de dia, à noite aprendeu a falar português com os vizinhos, e no fim do mês mandava dinheiro para a família na Itália.",
      "Ninguém perguntava de onde vinha. Bastava que trabalhasse."
    ], "Texto original, inspirado em Brás, Bexiga e Barra Funda (1927)"),
  ], [
    ob("O texto retrata a experiência de:", "um imigrante que se integra ao trabalho e à língua|um político|um artista consagrado|um viajante estrangeiro", "A"),
    ob("A frase “Ninguém perguntava de onde vinha. Bastava que trabalhasse.” revela:", "a exploração e a indiferença diante do imigrante|a simpatia da comunidade|uma pergunta sem resposta|uma regra escolar", "A"),
    ob("A linguagem da prosa é marcada por:", "frases curtas e coloquialismo|períodos longos e eruditos|rimas e métrica|linguagem jurídica", "A"),
    dis("Explique a crítica social implícita no segundo parágrafo.", "A indiferença em relação à origem do imigrante revela um tratamento que valoriza apenas o trabalho, sem reconhecer sua história ou sua dignidade.", 3)
  ], ["Literatura", "Interpretação"]);

  /* ---------------- MODERNISMO: 2ª GERAÇÃO ---------------- */
  I("bandeira-pasargada", "Manuel Bandeira: Vou-me embora pra Pasárgada", "Modernismo (2ª geração): fuga, sonho e liberdade em poema de Libertinagem.", [
    H.poema("Vou-me embora pra Pasárgada (estrofes iniciais)", "Vou-me embora pra Pasárgada\nLá sou amigo do rei\nLá tenho a mulher que eu quero\nNa cama que escolherei", "Manuel Bandeira, Libertinagem (1930)"),
  ], [
    ob("O poema expressa principalmente:", "o desejo de fuga para um lugar de realização e liberdade|a descrição de uma cidade real|um relato histórico|uma crítica política direta", "A"),
    ob("A expressão “Lá sou amigo do rei” sugere:", "um lugar onde o eu lírico é valorizado e livre|um elogio à monarquia|um fato histórico|uma ironia ao rei", "A"),
    ob("Pasárgada é um lugar:", "imaginário, de sonho e liberdade|real, no interior de Minas|histórico da Pérsia, sem relação com o poema|urbano e moderno", "A"),
    dis("Relacione o poema à atitude diante da vida, considerando a melancolia e o desejo de liberdade.", "O poema mistura melancolia e sonho: a fuga para Pasárgada é uma forma de compensar uma realidade que não oferece realização, buscando um espaço de liberdade imaginária.", 4)
  ], ["Literatura", "Interpretação"]);

  I("drummond-caminho", "Carlos Drummond de Andrade: a pedra no caminho", "Modernismo (2ª geração): repetição e humor em um dos poemas mais conhecidos da língua.", [
    H.poema("No meio do caminho (trecho)", "No meio do caminho tinha uma pedra\ntinha uma pedra no meio do caminho\ntinha uma pedra", "Carlos Drummond de Andrade, Alguma poesia (1930)"),
  ], [
    ob("A repetição de “tinha uma pedra” produz o efeito de:", "insistência e obsessão|alegria festiva|calma contemplação|pressa", "A"),
    ob("A “pedra” pode ser lida como:", "um obstáculo que marca a vida|uma pedra preciosa|um lugar turístico|um objeto de museu", "A"),
    ob("O poema pertence à linguagem:", "marcada pelo humor e pela simplicidade|erudita e parnasiana|ultrarromântica|barroca", "A"),
    dis("Explique o efeito de sentido da repetição e como ela se relaciona à ruptura modernista.", "A repetição, o verso curto e a linguagem simples criam uma leitura de obstáculo cotidiano; é um exemplo de liberdade formal e de humor típicos do Modernismo.", 4)
  ], ["Literatura", "Interpretação"]);

  I("cecilia-motivo", "Cecília Meireles: o instante", "Modernismo (2ª geração): poesia de sensibilidade e valorização do instante.", [
    H.poema("Motivo (trecho)", "Eu canto porque o instante existe\ne a minha vida está completa.", "Cecília Meireles, Viagem (1939)"),
  ], [
    ob("Para o eu lírico, o canto se justifica:", "pela existência do instante|pelo dinheiro|pelo medo da morte|pela tradição", "A"),
    ob("A ideia de “vida completa” no poema revela:", "uma aceitação e plenitude diante do presente|uma crítica social|uma visão de fracasso|uma descrição científica", "A"),
    ob("O poema valoriza principalmente:", "o momento presente e a sensibilidade|a história nacional|a técnica da prosa|a ironia política", "A"),
    dis("Relacione o poema a uma atitude de serenidade diante da passagem do tempo.", "O eu lírico encontra sentido no instante presente; a plenitude não depende do futuro, mas da capacidade de viver e cantar o momento.", 4)
  ], ["Literatura", "Interpretação"]);

  I("vinicius-soneto", "Vinicius de Moraes: fidelidade e chama", "Modernismo (2ª geração): paradoxo entre o eterno e o efêmero em soneto.", [
    H.poema("Soneto de fidelidade (trecho)", "Que não seja imortal, posto que é chama\nmas que seja infinito enquanto dure.", "Vinicius de Moraes, Soneto de fidelidade (1939)"),
  ], [
    ob("O paradoxo central do trecho é entre:", "o imortal e o efêmero|a cidade e o campo|a alegria e o luto|o passado e o futuro", "A"),
    ob("A palavra “chama” simboliza:", "algo intenso, mas passageiro|um objeto de cozinha|uma longa duração|a calma", "A"),
    ob("A expressão “infinito enquanto dure” sugere:", "que o amor vale pela intensidade de cada momento|que o amor é eterno|que o amor não existe|que o amor é uma obrigação", "A"),
    dis("Explique a relação entre o paradoxo do soneto e a valorização do instante presente em outros poemas modernistas.", "O soneto defende a intensidade do instante, como Cecília, que não depende da eternidade para ser vivido; ambos valorizam o presente como forma de plenitude.", 4)
  ], ["Literatura", "Interpretação"]);

  I("graciliano-fabiano", "Graciliano Ramos: a seca e a família", "Modernismo (2ª geração): prosa seca e econômica sobre a vida no sertão, em texto inspirado no autor.", [
    H.t("Texto", [
      "Fabiano olhou o céu sem nuvens e pensou na seca que chegava. Sinhá Vitória, em silêncio, arrumava as panelas vazias. Os meninos brincavam com gravetos, sem saber que a fome era a palavra mais repetida daquele ano.",
      "Pouco disse. Pensar demais era luxo, e ele não tinha dinheiro para isso."
    ], "Texto original, inspirado em Vidas Secas (1938)"),
  ], [
    ob("A linguagem do texto é marcada por:", "economia de palavras e observação direta|longos períodos e adjetivação excessiva|rimas e métrica|humor exagerado", "A"),
    ob("A frase “Pensar demais era luxo” critica:", "a dureza da vida do sertanejo, que não tem tempo nem condições para reflexões|a falta de estudo na escola|a preguiça da família|o excesso de conforto", "A"),
    ob("A fome aparece no texto como:", "um tema central que atravessa a vida da família|um acontecimento passageiro|um tema secundário|uma lembrança alegre", "A"),
    dis("Explique como a linguagem do texto reforça a situação de miséria retratada.", "A frase curta, a economia de palavras e a repetição de fatos simples refletem a vida limitada e a falta de recursos da família, criando um estilo que espelha a aridez do sertão.", 4)
  ], ["Literatura", "Interpretação"]);

  /* ---------------- MODERNISMO: 3ª GERAÇÃO ---------------- */
  I("rosa-perigoso", "Guimarães Rosa: viver é perigoso", "Modernismo (3ª geração): linguagem inventiva e reflexão existencial em trecho de Grande Sertão: Veredas.", [
    H.poema("Trecho", "Viver é muito perigoso…", "João Guimarães Rosa, Grande Sertão: Veredas (1956)"),
    H.t("Comentário", [
      "A frase inicia uma reflexão sobre a condição humana e o risco constante de viver, com linguagem marcada pelo sertão e pela invenção de palavras."
    ], "Texto original")
  ], [
    ob("A frase “Viver é muito perigoso” expressa:", "uma reflexão sobre a condição humana e seus riscos|uma ordem|uma pergunta científica|uma piada", "A"),
    ob("A linguagem de Guimarães Rosa é marcada por:", "invenção de palavras e regionalismo|norma culta rígida|metrificação clássica|linguagem jurídica", "A"),
    ob("Esse movimento é conhecido como:", "Modernismo (3ª geração)|Parnasianismo|Realismo|Arcadismo", "A"),
    dis("Explique por que a inovação linguística é importante na obra de Guimarães Rosa.", "A invenção de palavras e a fala regional permitem representar a experiência do sertão e a complexidade humana, ampliando as possibilidades expressivas da língua.", 4)
  ], ["Literatura", "Interpretação"]);

  I("clarice-hora", "Clarice Lispector: a vida que se apresenta", "Modernismo (3ª geração): prosa introspectiva em texto inspirado no estilo da autora.", [
    H.t("Texto", [
      "Macabéa andava pela cidade sem saber bem o que queria. Olhava as vitrines como quem olha um mundo que não lhe pertencia, e às vezes achava que a vida era uma coisa que os outros tinham e ela apenas observava.",
      "Não sabia dizer seus sentimentos. Sentia, mas as palavras lhe faltavam."
    ], "Texto original, inspirado em A hora da estrela (1977)"),
  ], [
    ob("O texto mostra a personagem como alguém que:", "observa a vida sem se sentir pertencente a ela|tem total controle do próprio destino|é uma figura alegre e extrovertida|escreve romances", "A"),
    ob("A frase “Sentia, mas as palavras lhe faltavam” trata da:", "dificuldade de expressar a experiência interior|facilidade de comunicação|linguagem jurídica|técnica de dissertação", "A"),
    ob("A narração é marcada pela:", "introspecção e pela observação do mundo interior|narração objetiva de fatos históricos|linguagem científica|descrição de uma batalha", "A"),
    dis("Relacione a dificuldade de expressão da personagem ao tema da identidade na literatura da 3ª geração modernista.", "A dificuldade de expressar sentimentos reflete a busca de identidade e o questionamento da própria existência, temas centrais da prosa de Clarice e dos modernistas da 3ª geração.", 4)
  ], ["Literatura", "Interpretação"]);

  /* ---------------- CONTEMPORÂNEO ---------------- */
  I("charge-leitura", "Charge: a leitura no celular", "Texto verbo-visual sobre hábitos de leitura, para interpretar humor e crítica.", [
    H.t("Descrição da charge", [
      "Uma charge mostra um leitor com um livro aberto nas mãos e o celular na outra. No balão, a legenda: “Estou lendo, mas só até a próxima notificação.”"
    ], "Texto original, descrito para esta atividade"),
  ], [
    ob("O humor da charge se baseia em:", "contraste entre a leitura e a distração do celular|uma piada sobre animais|uma cena de guerra|uma crítica à escola", "A"),
    ob("A palavra “só” na legenda indica:", "a dificuldade de manter a atenção na leitura|uma restrição de tempo|uma ordem|uma promessa", "A"),
    ob("A charge é um gênero:", "verbo-visual, em que imagem e texto se completam|apenas verbal|exclusivamente jornalístico|técnico", "A"),
    dis("Relacione a crítica da charge a um hábito de leitura da sua vida.", "Resposta pessoal. Espera-se a relação entre a distração digital e a dificuldade de concentração, com exemplo concreto.", 4)
  ], ["Interpretação", "Literatura"]);

  I("noticia-leitura", "Notícia: a leitura entre jovens", "Gênero notícia: fato, fonte e dados em texto original.", [
    H.t("Notícia", [
      "Pesquisa divulgada nesta semana mostra que o número de leitores de livros entre jovens de 16 a 24 anos caiu em relação a dez anos antes. Segundo a pesquisadora Helena Matos, a leitura compete com as redes sociais, mas o interesse por histórias ainda é alto quando há mediação e conversas em sala de aula."
    ], "Texto original, criado para esta atividade (fictício)"),
  ], [
    ob("O fato central da notícia é:", "a queda na leitura de livros entre jovens|a criação de uma escola|um prêmio literário|a morte de um escritor", "A"),
    ob("Ao afirmar que a leitura compete com as redes, o texto apresenta:", "uma explicação para o fato|uma opinião pessoal da repórter|uma ordem de leitura|uma ironia", "A"),
    ob("A menção à pesquisadora serve para:", "dar credibilidade à informação, indicando a fonte|criar suspense|fazer propaganda|contar uma história", "A"),
    dis("Que informação o texto oferece para uma solução do problema apresentado?", "A mediação e as conversas em sala de aula: o texto indica que o interesse aumenta quando há acompanhamento e diálogo.", 3)
  ], ["Interpretação", "Redação"]);

  I("artigo-literatura", "Artigo de opinião: para que serve a literatura", "Artigo de opinião: tese, argumentos e concessão sobre o papel da literatura.", [
    H.t("Artigo", [
      "A literatura não serve para dar respostas prontas à vida. Ela não ensina como fazer dinheiro nem como vencer uma prova. Mesmo assim, é uma das poucas práticas que nos obrigam a sentir o que outra pessoa sente.",
      "É verdade que, na escola, a leitura costuma virar obrigação. Mas o problema não está no livro: está na forma como ele é apresentado. Quando o texto é tratado como exercício, perde o que tem de mais vivo.",
      "Por isso, defendo que a escola trate a literatura como experiência, e não como lista de nomes e datas."
    ], "Texto original, criado para esta atividade"),
  ], [
    ob("A tese do artigo é que:", "a literatura deve ser vivida como experiência, e não como exercício|a literatura é inútil|a escola deve abolir a leitura|a leitura é só um passatempo", "A"),
    ob("A expressão “É verdade que” introduz:", "uma concessão, reconhecendo um argumento contrário|uma conclusão|uma causa|uma ordem", "A"),
    ob("O conectivo “Por isso” indica:", "uma conclusão a partir do argumento anterior|uma oposição|uma explicação|uma enumeração", "A"),
    dis("Aponte um argumento usado pelo autor e explique por que ele sustenta a tese.", "O autor argumenta que a literatura nos faz sentir o que outra pessoa sente; esse argumento de experiência sustenta a tese de que o texto deve ser vivido, não apenas estudado.", 4)
  ], ["Redação", "Interpretação"]);

  I("cronica-celular", "Crônica: a conversa perdida", "Crônica contemporânea sobre a convivência e a atenção.", [
    H.t("Crônica", [
      "Na mesa do restaurante, cinco amigos olhavam para a tela. Um deles tentou contar uma história engraçada; ninguém riu, pois ninguém ouviu. Quando a conta chegou, todos olharam para cima ao mesmo tempo, como se acordassem de um sonho que não tinham vivido."
    ], "Texto original, criado para esta atividade"),
  ], [
    ob("O texto critica principalmente:", "a falta de atenção nas relações pessoais|a comida do restaurante|a cobrança da conta|a música ambiente", "A"),
    ob("A expressão “como se acordassem de um sonho que não tinham vivido” sugere:", "que os amigos perderam a experiência do encontro|que estavam dormindo|que tiveram um sonho bom|que o restaurante era bonito", "A"),
    ob("A ironia do texto está na frase:", "“ninguém riu, pois ninguém ouviu”|“cinco amigos”|“a conta chegou”|“olhavam para a tela”", "A"),
    dis("Relacione a crônica ao tema da atenção e da convivência no mundo contemporâneo.", "A crônica mostra como a presença física não garante a convivência: a atenção voltada à tela impede o diálogo e a troca de experiências.", 4)
  ], ["Literatura", "Interpretação"]);

  I("dissertativo-leitura", "Texto dissertativo: leitura e cidadania", "Texto argumentativo original sobre o papel da leitura na formação do cidadão.", [
    H.t("Texto", [
      "A leitura é um direito que precisa ser garantido a todos. Quem lê compreende melhor o mundo, questiona informações e participa das decisões da comunidade. Sem leitura, a população fica mais vulnerável a notícias falsas e a discursos que simplificam problemas complexos.",
      "Assim, é preciso investir em bibliotecas públicas e em mediadores de leitura que aproximem os cidadãos dos livros, sobretudo nas comunidades mais afastadas dos centros culturais."
    ], "Texto original, criado para esta atividade"),
  ], [
    ob("A tese defendida no texto é:", "a leitura é um direito que deve ser garantido a todos|a leitura é desnecessária|a leitura serve apenas para o lazer|a biblioteca é um prédio antigo", "A"),
    ob("Segundo o texto, a falta de leitura torna a população mais vulnerável a:", "notícias falsas e discursos simplistas|o frio|o trânsito|a inflação", "A"),
    ob("A proposta de intervenção aparece no:", "segundo parágrafo|primeiro parágrafo|último parágrafo, mas sem agente|título", "A"),
    dis("Identifique, no texto, um argumento de causa e consequência e explique-o.", "Quem lê compreende melhor o mundo e questiona informações; sem leitura, a população fica vulnerável a notícias falsas. A falta de leitura é a causa; a vulnerabilidade é a consequência.", 4)
  ], ["Redação", "Interpretação"]);

  I("joao-cabral-severina", "João Cabral: a vida severina", "Modernismo (3ª geração): poesia social em texto inspirado em Morte e Vida Severina.", [
    H.t("Texto", [
      "Severino, retirante, andava com a família pela estrada seca. Não tinha terra, nem casa, nem trabalho. Carregava o nome que o pai lhe dera e a esperança de encontrar um lugar onde a vida não fosse só sobrevivência."
    ], "Texto original, inspirado em Morte e Vida Severina (1955)"),
  ], [
    ob("O texto retrata a vida do retirante como:", "uma luta pela sobrevivência em condições de miséria|uma viagem de lazer|uma escolha livre|uma aventura urbana", "A"),
    ob("O nome “Severino” sugere:", "a identidade de muitos nordestinos submetidos à mesma condição|um personagem de origem estrangeira|uma figura mítica sem relação com o texto|um apelido sem sentido", "A"),
    ob("A linguagem da poesia social costuma ser:", "direta e objetiva, com denúncia|sentimental e emotiva|mística|humorística", "A"),
    dis("Explique a crítica social presente no texto.", "O texto denuncia a miséria e a falta de direitos básicos, como terra e trabalho, mostrando a vida como sobrevivência.", 4)
  ], ["Literatura", "Interpretação"]);
})();
