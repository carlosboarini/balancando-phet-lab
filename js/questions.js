// Banco completo das 30 questões investigativas (10 por tela × 3 telas)
// Todos os valores, rótulos de interface e comportamentos foram validados
// no código-fonte oficial do simulador PhET Balançando (balancing-act 1.3, pt_BR).

window.LAB_SCREENS = [
  {
    "id": "intro",
    "index": 1,
    "phetTabName": "Introdução",
    "title": "Tela 1 — Introdução",
    "subtitle": "Simetria, braço de alavanca, proporcionalidade inversa e superposição de torques com extintores e lixeira.",
    "objective": "Investigar como a massa e a distância ao pivô determinam o torque e a condição de equilíbrio em uma gangorra, comparando as escalas de Réguas e Marcas.",
    "recommendedControls": [
      "Em \"Mostrar\", marque: Marcadores de Massa, Forças dos Objetos e Nível",
      "Em \"Posição\", alterne entre \"Réguas\" (em metros) e \"Marcas\" (pinos numerados de 1 a 8)",
      "Use o botão deslizante inferior para remover os suportes e testar se a prancha permanece nivelada"
    ],
    "questions": [
      {
        "id": "I01",
        "number": 1,
        "topic": "Simetria com massas iguais",
        "procedure": [
          "Na aba inferior do simulador, selecione \"Introdução\" e clique no botão laranja de reiniciar (canto inferior direito).",
          "Em \"Mostrar\", marque \"Marcadores de Massa\" e \"Nível\". Em \"Posição\", selecione \"Réguas\".",
          "Coloque os dois extintores de 5 kg a 1 m do centro (um à esquerda e outro à direita) e remova os suportes. Em seguida, mova o extintor da direita para 1,5 m."
        ],
        "hint": "Compare os produtos massa × distância de cada lado nas duas configurações.",
        "question": "Quando os dois extintores de 5 kg estão a 1 m do centro, a gangorra fica nivelada; ao deslocar o extintor direito para 1,5 m, ela inclina para a direita. Qual conclusão física explica essa mudança?",
        "options": {
          "A": "A massa do extintor direito aumenta quando ele é afastado do pivô central.",
          "B": "Mesmo com massas iguais, aumentar a distância ao pivô aumenta o torque produzido daquele lado (7,5 kg·m contra 5,0 kg·m).",
          "C": "A gangorra sempre tomba para o lado em que o objeto é colocado por último, independentemente da distância.",
          "D": "O nível verde só se mantém aceso quando ambos os objetos estão a menos de 1,25 m do centro.",
          "E": "O lado esquerdo passa a sofrer uma força gravitacional menor quando o extintor direito se afasta."
        },
        "answer": "B",
        "explanation": "O torque depende tanto da força (peso) quanto do braço de alavanca (distância ao pivô). A 1 m de cada lado, os torques se cancelam (5 × 1 = 5 × 1). Quando o extintor direito vai para 1,5 m, seu torque sobe para 5 × 1,5 = 7,5 kg·m (ou 73,5 N·m), superando os 5,0 kg·m da esquerda."
      },
      {
        "id": "I02",
        "number": 2,
        "topic": "Proporcionalidade inversa 2:1",
        "procedure": [
          "Ative os suportes no botão inferior e deixe \"Réguas\" e \"Nível\" ligados.",
          "Coloque a lixeira (10 kg) exatamente em 1 m à esquerda do centro.",
          "Teste o extintor (5 kg) em 1 m, 1,5 m e 2 m à direita, removendo os suportes em cada tentativa para observar o nível."
        ],
        "hint": "A razão entre a massa da lixeira e a massa do extintor é 2:1.",
        "question": "Com a lixeira de 10 kg posicionada a 1 m à esquerda, em qual distância à direita um único extintor de 5 kg equilibra exatamente a gangorra?",
        "options": {
          "A": "Em 0,5 m, pois metade da massa exige metade da distância.",
          "B": "Em 1,0 m, pois o centro da prancha absorve a diferença de massa.",
          "C": "Em 1,5 m, porque a diferença entre as massas é de apenas 5 kg.",
          "D": "Em 2,0 m, pois metade da massa exige o dobro da distância para manter o produto massa × distância igual a 10 kg·m.",
          "E": "Em nenhuma posição, pois 5 kg nunca pode equilibrar 10 kg sem um segundo objeto."
        },
        "answer": "D",
        "explanation": "Para o equilíbrio de rotação, os torques em torno do pivô devem se igualar: m₁ · d₁ = m₂ · d₂. Substituindo 10 × 1 = 5 × d₂, obtemos d₂ = 2,0 m. Como o extintor tem metade da massa da lixeira, precisa do dobro do braço de alavanca."
      },
      {
        "id": "I03",
        "number": 3,
        "topic": "Invariância de escala e limite da prancha",
        "procedure": [
          "Mantenha \"Réguas\" e \"Nível\" ligados. Posicione a lixeira (10 kg) em 0,5 m à esquerda e encontre a posição de equilíbrio do extintor (5 kg) à direita.",
          "Repita o teste colocando a lixeira em 0,75 m à esquerda.",
          "Por fim, coloque a lixeira em 1,25 m à esquerda e tente equilibrá-la usando apenas um extintor de 5 kg."
        ],
        "hint": "Multiplique a distância da lixeira por 2 e compare com o maior valor exibido na régua.",
        "question": "A lixeira (10 kg) é equilibrada por um extintor (5 kg) quando está em 0,5 m (extintor em 1 m) e em 0,75 m (extintor em 1,5 m). Por que não é possível equilibrá-la quando ela é colocada em 1,25 m?",
        "options": {
          "A": "Porque o equilíbrio exigiria colocar o extintor a 2,5 m, além do limite máximo de 2 m da prancha (5 × 2 = 10 < 12,5).",
          "B": "Porque a régua só aceita distâncias múltiplas de 0,5 m quando o torque é maior que 10 kg·m.",
          "C": "Porque a lixeira de 10 kg gera atrito excessivo no pivô acima de 1 m.",
          "D": "Porque um extintor perde metade do seu peso quando passa da marca de 1,75 m.",
          "E": "Porque em 1,25 m o torque da lixeira torna-se negativo e inverte o sentido da gangorra."
        },
        "answer": "A",
        "explanation": "A relação d₂ = 2 · d₁ continua válida em todas as escalas: para d₁ = 1,25 m, o extintor precisaria estar em d₂ = 2,5 m. Como o ponto mais distante disponível na prancha é 2 m, o torque máximo do extintor é 5 × 2 = 10 kg·m, insuficiente para vencer os 10 × 1,25 = 12,5 kg·m da lixeira."
      },
      {
        "id": "I04",
        "number": 4,
        "topic": "Equivalência entre Réguas e Marcas",
        "procedure": [
          "Com \"Réguas\" ativado, coloque a lixeira (10 kg) em 0,75 m à esquerda e um extintor (5 kg) em 1,5 m à direita. Remova os suportes e confirme o equilíbrio.",
          "Sem mover os objetos, troque o painel \"Posição\" de \"Réguas\" para \"Marcas\".",
          "Anote os números das marcas ocupadas pela lixeira e pelo extintor e compare os produtos massa × marca."
        ],
        "hint": "Verifique quanto vale, em metros, a distância entre duas marcas consecutivas.",
        "question": "Ao alternar de \"Réguas\" para \"Marcas\", a lixeira (10 kg) aparece na marca 3 e o extintor (5 kg) na marca 6. Por que a equação m₁·n₁ = m₂·n₂ continua prevendo exatamente o equilíbrio?",
        "options": {
          "A": "Porque cada marca corresponde a 1 m real, tornando as duas escalas numericamente idênticas.",
          "B": "Porque a simulação desativa a gravidade quando o modo \"Marcas\" está selecionado.",
          "C": "Porque o número da marca substitui a unidade de massa na equação de equilíbrio.",
          "D": "Porque o produto massa × marca só funciona quando os objetos são múltiplos de 5 kg.",
          "E": "Porque cada marca corresponde a um passo constante de 0,25 m, e esse fator comum cancela nos dois lados da igualdade (10×3 = 5×6)."
        },
        "answer": "E",
        "explanation": "A prancha possui marcas igualmente espaçadas a cada 0,25 m (marca 1 = 0,25 m; marca 2 = 0,5 m; ...; marca 8 = 2 m). Escrevendo d = 0,25 · n em m₁ · d₁ = m₂ · d₂, o fator 0,25 aparece nos dois lados e pode ser simplificado, mantendo m₁ · n₁ = m₂ · n₂ (30 = 30)."
      },
      {
        "id": "I05",
        "number": 5,
        "topic": "Superposição de torques com 3 objetos",
        "procedure": [
          "Reinicie a tela \"Introdução\", ative \"Réguas\" e \"Nível\" e mantenha os suportes recolhidos (ou acione após montar).",
          "Coloque a lixeira (10 kg) em 1 m à esquerda do centro.",
          "Do lado direito, posicione o primeiro extintor (5 kg) em 0,5 m e teste onde o segundo extintor (5 kg) precisa ficar para nivelar a prancha."
        ],
        "hint": "Subtraia o torque do primeiro extintor (5 × 0,5) do torque total da esquerda (10 × 1).",
        "question": "Com a lixeira de 10 kg em 1 m à esquerda e um extintor de 5 kg em 0,5 m à direita, onde o segundo extintor de 5 kg deve ser colocado à direita para equilibrar a gangorra?",
        "options": {
          "A": "Em 0,5 m (empilhado na mesma posição do primeiro extintor).",
          "B": "Em 1,0 m, pois os dois extintores somam 10 kg.",
          "C": "Em 1,5 m, para que seu torque (7,5 kg·m) somado ao do primeiro (2,5 kg·m) iguale os 10 kg·m da esquerda.",
          "D": "Em 1,75 m, porque o primeiro extintor reduz a eficiência do segundo.",
          "E": "Em 2,0 m, pois o torque do primeiro extintor é desprezível perto de 10 kg·m."
        },
        "answer": "C",
        "explanation": "O princípio da superposição determina que o torque resultante de um lado é a soma dos torques individuais. À esquerda: 10 × 1 = 10 kg·m. À direita: 5 × 0,5 + 5 × d₂ = 10 ⇒ 2,5 + 5·d₂ = 10 ⇒ d₂ = 1,5 m."
      },
      {
        "id": "I06",
        "number": 6,
        "topic": "Múltiplas configurações de equilíbrio",
        "procedure": [
          "Ative \"Réguas\" e \"Nível\". Posicione a lixeira (10 kg) em 0,75 m à esquerda do pivô.",
          "Coloque os dois extintores (5 kg) do lado direito e tente equilibrar a gangorra usando o par (0,25 m e 1,25 m).",
          "Depois, desloque os extintores para testar o par (0,5 m e 1,0 m) e verifique o comportamento do nível."
        ],
        "hint": "Some as duas distâncias d₁ + d₂ em cada par que equilibrou a gangorra.",
        "question": "A lixeira de 10 kg a 0,75 m à esquerda (torque = 7,5 kg·m) pode ser equilibrada pelos dois extintores de 5 kg em posições diferentes à direita. Qual condição geral vale para qualquer par válido?",
        "options": {
          "A": "A soma das distâncias dos dois extintores deve ser igual a 1,5 m (como 0,25 m + 1,25 m ou 0,5 m + 1,0 m), em pinos distintos.",
          "B": "A diferença entre as distâncias dos dois extintores deve ser sempre igual a 0,75 m.",
          "C": "O produto das distâncias dos dois extintores deve ser igual a 0,75 m².",
          "D": "Um dos extintores precisa obrigatoriamente ficar exatamente em 0,75 m.",
          "E": "O equilíbrio só ocorre quando a distância média entre eles for igual a 1,5 m."
        },
        "answer": "A",
        "explanation": "Igualando os torques: 5·d₁ + 5·d₂ = 10 × 0,75 = 7,5 ⇒ 5·(d₁ + d₂) = 7,5 ⇒ d₁ + d₂ = 1,5 m. Como o simulador permite apenas um objeto por pino, as soluções disponíveis na prancha são (0,25 m e 1,25 m) ou (0,5 m e 1,0 m)."
      },
      {
        "id": "I07",
        "number": 7,
        "topic": "Mesma massa total, torques distintos",
        "procedure": [
          "Reinicie a tela \"Introdução\" e ative \"Réguas\", \"Marcadores de Massa\" e \"Nível\".",
          "Coloque a lixeira (10 kg) em 1 m à esquerda do centro.",
          "Coloque os dois extintores (5 kg cada, totalizando 10 kg) em 0,25 m e 0,5 m à direita e retire os suportes."
        ],
        "hint": "Compare a massa total de cada lado com a soma m·d de cada lado.",
        "question": "Os dois lados carregam exatamente 10 kg no total (uma lixeira de 10 kg à esquerda e dois extintores de 5 kg à direita). Por que a gangorra inclina para a esquerda?",
        "options": {
          "A": "Porque um objeto único sempre gera mais força gravitacional que dois objetos separados de mesma massa total.",
          "B": "Porque a lixeira é mais alta e sofre menor empuxo do ar que os extintores.",
          "C": "Porque o lado esquerdo da gangorra é mais longo que o lado direito.",
          "D": "Porque o torque depende da distribuição das distâncias ao pivô: à esquerda vale 10 kg·m, enquanto à direita vale apenas 3,75 kg·m.",
          "E": "Porque dois objetos nunca podem equilibrar um único objeto, mesmo que sejam movidos para mais longe."
        },
        "answer": "D",
        "explanation": "Ter massas totais iguais não garante equilíbrio rotacional. O torque esquerdo é 10 × 1 = 10 kg·m, enquanto o direito é 5 × 0,25 + 5 × 0,5 = 1,25 + 2,5 = 3,75 kg·m. Para equilibrar, a posição média dos extintores deveria ser 1 m (por exemplo, 0,75 m e 1,25 m)."
      },
      {
        "id": "I08",
        "number": 8,
        "topic": "Peso vs. braço de alavanca",
        "procedure": [
          "Em \"Mostrar\", marque \"Forças dos Objetos\" e \"Marcadores de Massa\". Ative \"Réguas\".",
          "Coloque a lixeira (10 kg) em 0,5 m à esquerda e um extintor (5 kg) em 0,5 m à direita.",
          "Compare visualmente o comprimento das duas setas e, em seguida, arraste o extintor de 0,5 m até 2 m observando se a seta dele muda de tamanho."
        ],
        "hint": "Repare se a seta desenhada sob o extintor representa a força peso ou o torque.",
        "question": "Ao afastar o extintor de 0,5 m para 2 m com \"Forças dos Objetos\" ligado, o que você observa sobre a seta vertical sob o extintor?",
        "options": {
          "A": "A seta fica quatro vezes mais longa, acompanhando o aumento do torque.",
          "B": "A seta fica quatro vezes menor, pois a gravidade enfraquece perto da ponta da prancha.",
          "C": "A seta gira na horizontal, apontando para longe do pivô central.",
          "D": "A seta iguala o tamanho da seta da lixeira apenas quando o extintor está exatamente em 1 m.",
          "E": "A seta mantém comprimento constante (metade da seta da lixeira), mostrando que o peso não muda com a distância; o que muda é o braço de alavanca."
        },
        "answer": "E",
        "explanation": "As setas em \"Forças dos Objetos\" representam a força peso vertical aplicada pelos objetos (P = m·g). Como a massa do extintor continua 5 kg, sua seta tem sempre metade do comprimento da seta da lixeira (10 kg) em qualquer posição da prancha; apenas o braço de alavanca altera o torque."
      },
      {
        "id": "I09",
        "number": 9,
        "topic": "Torque máximo com dois extintores",
        "procedure": [
          "Ative \"Réguas\" e \"Nível\". Coloque a lixeira (10 kg) em 1,5 m à esquerda e equilibre-a com os dois extintores (5 kg) à direita (por exemplo, em 1 m e 2 m).",
          "Agora mova a lixeira para a extremidade esquerda (2 m).",
          "Posicione os dois extintores o mais longe possível do pivô à direita (1,75 m e 2 m) e remova os suportes."
        ],
        "hint": "Calcule 5 × 1,75 + 5 × 2 e compare com 10 × 2.",
        "question": "Mesmo com os dois extintores de 5 kg nas posições extremas disponíveis à direita (1,75 m e 2,0 m), a gangorra ainda inclina para a esquerda quando a lixeira (10 kg) está em 2,0 m. Por quê?",
        "options": {
          "A": "Porque dois objetos nunca podem ser colocados lado a lado a menos de 0,5 m de distância.",
          "B": "Porque a soma das massas dos extintores é menor que a massa da lixeira.",
          "C": "Porque, como cada pino aceita um único objeto, o torque máximo possível dos dois extintores é 18,75 kg·m, inferior aos 20 kg·m da lixeira.",
          "D": "Porque na ponta da prancha o torque é sempre multiplicado por 0,5 pelo simulador.",
          "E": "Porque a lixeira está em 2,0 m e não sofre ação da gravidade nas extremidades."
        },
        "answer": "C",
        "explanation": "Se fosse possível empilhar ambos os extintores em 2 m, o torque seria 10 × 2 = 20 kg·m. Porém, como cada pino aceita apenas um objeto, o máximo alcançável é 5 × 1,75 + 5 × 2 = 8,75 + 10 = 18,75 kg·m < 20 kg·m."
      },
      {
        "id": "I10",
        "number": 10,
        "topic": "Restauração do equilíbrio após perturbação",
        "procedure": [
          "Ative \"Réguas\" e \"Nível\" e equilibre a gangorra colocando um extintor (5 kg) em 2 m à esquerda e a lixeira (10 kg) em 1 m à direita.",
          "Sem mexer nesses dois objetos, adicione o segundo extintor (5 kg) em 0,5 m à esquerda.",
          "Remova os suportes, observe a inclinação e depois mova apenas a lixeira (10 kg) à direita até restaurar o equilíbrio."
        ],
        "hint": "Calcule o novo torque total da esquerda e divida por 10 kg.",
        "question": "Após adicionar o segundo extintor (5 kg) em 0,5 m à esquerda, qual deve ser a nova posição da lixeira (10 kg) à direita para que a gangorra volte a ficar perfeitamente nivelada?",
        "options": {
          "A": "1,0 m (não é preciso movê-la, pois 0,5 m está perto do pivô).",
          "B": "1,25 m, pois o torque esquerdo sobe de 10 para 12,5 kg·m.",
          "C": "1,5 m, pois a adição de mais um extintor sempre soma 0,5 m ao braço oposto.",
          "D": "1,75 m, pois a massa total à esquerda passa a ser 15 kg.",
          "E": "2,0 m, pois qualquer acréscimo de massa exige deslocar a lixeira para a ponta."
        },
        "answer": "B",
        "explanation": "O torque esquerdo inicial era 5 × 2 = 10 kg·m. Com o novo extintor em 0,5 m, soma-se 5 × 0,5 = 2,5 kg·m, totalizando 12,5 kg·m. Para equilibrar com a lixeira de 10 kg: 10 · d₂ = 12,5 ⇒ d₂ = 1,25 m."
      }
    ]
  },
  {
    "id": "laboratorio",
    "index": 2,
    "phetTabName": "Laboratório de Equilíbrio",
    "title": "Tela 2 — Laboratório de Equilíbrio",
    "subtitle": "Tijolos, Pessoas e determinação experimental da massa dos 8 Objetos Misteriosos (A até H).",
    "objective": "Consolidar o princípio do torque em sistemas com múltiplas massas e planejar experimentos de pesagem comparativa para descobrir a massa exata de cada Objeto Misterioso.",
    "recommendedControls": [
      "Em \"Mostrar\", ative \"Marcadores de Massa\", \"Forças dos Objetos\" e \"Nível\"",
      "Use as setas do carrossel de objetos para alternar entre \"Tijolos\" (5–20 kg), \"Pessoas\" (20–80 kg) e \"Objetos Misteriosos\" (A–H)",
      "Mantenha \"Réguas\" ou \"Marcas\" ligadas para registrar distâncias exatas em cada pesagem"
    ],
    "questions": [
      {
        "id": "L01",
        "number": 1,
        "topic": "Tijolos e produto constante m·d",
        "procedure": [
          "Na aba inferior, abra \"Laboratório de Equilíbrio\" e ative \"Réguas\", \"Nível\" e \"Marcadores de Massa\".",
          "Da categoria \"Tijolos\", coloque o bloco de 20 kg em 0,75 m à esquerda.",
          "Teste à direita o bloco de 15 kg e depois troque-o pelo bloco de 10 kg, encontrando a posição de equilíbrio para cada um."
        ],
        "hint": "Multiplique a massa pela distância em cada um dos três casos.",
        "question": "Com 20 kg em 0,75 m à esquerda, em quais posições à direita equilibram, respectivamente, os tijolos de 15 kg e de 10 kg?",
        "options": {
          "A": "0,75 m (15 kg) e 1,0 m (10 kg).",
          "B": "1,25 m (15 kg) e 1,75 m (10 kg).",
          "C": "1,0 m (15 kg) e 1,5 m (10 kg), mantendo o produto m·d constante em 15 kg·m.",
          "D": "1,5 m (15 kg) e 2,0 m (10 kg).",
          "E": "1,0 m (15 kg) e 2,0 m (10 kg), pois massas menores crescem linearmente."
        },
        "answer": "C",
        "explanation": "O torque à esquerda é 20 × 0,75 = 15 kg·m. Para manter o mesmo produto à direita: com 15 kg, d = 15 / 15 = 1,0 m; com 10 kg, d = 15 / 10 = 1,5 m."
      },
      {
        "id": "L02",
        "number": 2,
        "topic": "Pessoas e razão de braços 4:1",
        "procedure": [
          "Reinicie a tela \"Laboratório de Equilíbrio\" e ative \"Réguas\" e \"Nível\".",
          "Avance o carrossel até \"Pessoas\" e coloque o Homem (80 kg) em 0,5 m à esquerda.",
          "Arraste o Menino (20 kg) para o lado direito e remova os suportes até encontrar a posição exata de equilíbrio."
        ],
        "hint": "Divida a massa do Homem (80 kg) pela massa do Menino (20 kg).",
        "question": "O Homem (80 kg) está sentado em 0,5 m à esquerda. Onde o Menino (20 kg) deve sentar-se à direita para equilibrar a gangorra?",
        "options": {
          "A": "Em 2,0 m, pois como sua massa é 1/4 da massa do Homem, seu braço de alavanca precisa ser 4 vezes maior.",
          "B": "Em 1,0 m, pois 80 − 20 = 60 e o dobro de 0,5 m é 1,0 m.",
          "C": "Em 1,5 m, pois o limite seguro da prancha para pessoas é 1,5 m.",
          "D": "Em 0,5 m, pois ambos têm o mesmo centro de gravidade.",
          "E": "Não é possível equilibrá-lo apenas com o Menino, pois 20 kg é menor que metade de 80 kg."
        },
        "answer": "A",
        "explanation": "O torque do Homem é 80 × 0,5 = 40 kg·m. Como o Menino tem massa de 20 kg, precisa sentar-se em d = 40 / 20 = 2,0 m — quatro vezes mais distante que o Homem."
      },
      {
        "id": "L03",
        "number": 3,
        "topic": "Pessoas e composição de cargas",
        "procedure": [
          "Com \"Réguas\" e \"Nível\" ativados, coloque a Mulher (60 kg) em 1 m à esquerda.",
          "Primeiro, equilibre-a à direita usando apenas a Menina (30 kg).",
          "Depois, desloque a Menina para 1 m à direita e adicione o Menino (20 kg) ao lado direito até nivelar novamente."
        ],
        "hint": "Com a Mulher em 1 m, o torque à esquerda é 60 kg·m. A Menina em 1 m fornece 30 kg·m.",
        "question": "Com a Mulher (60 kg) em 1 m à esquerda, quais duas configurações do lado direito equilibram corretamente a gangorra?",
        "options": {
          "A": "Menina (30 kg) em 1,5 m; ou Menina em 0,5 m + Menino (20 kg) em 1,5 m.",
          "B": "Menina (30 kg) em 2,0 m; ou Menina em 1,0 m + Menino (20 kg) em 1,0 m.",
          "C": "Menina (30 kg) em 2,0 m; ou Menina em 1,25 m + Menino (20 kg) em 1,5 m.",
          "D": "Menina (30 kg) em 1,0 m; ou Menina em 1,5 m + Menino (20 kg) em 0,5 m.",
          "E": "Menina (30 kg) em 2,0 m; ou Menina em 1,0 m + Menino (20 kg) em 1,5 m."
        },
        "answer": "E",
        "explanation": "Torque à esquerda: 60 × 1 = 60 kg·m. Sozinha, a Menina (30 kg) equilibra em d = 60 / 30 = 2,0 m. Quando ela vai para 1,0 m (30 kg·m), faltam 30 kg·m, supridos pelo Menino (20 kg) em d = 30 / 20 = 1,5 m."
      },
      {
        "id": "L04",
        "number": 4,
        "topic": "Múltiplas massas nos dois lados",
        "procedure": [
          "Reinicie \"Laboratório de Equilíbrio\" e ative \"Réguas\", \"Nível\" e \"Marcadores de Massa\".",
          "À esquerda, coloque o tijolo de 15 kg em 1 m e o de 10 kg em 2 m.",
          "À direita, coloque o tijolo de 20 kg em 1,25 m. Pegue mais um tijolo de 10 kg e descubra onde posicioná-lo à direita para nivelar."
        ],
        "hint": "Calcule o torque total esquerdo e subtraia o torque do tijolo de 20 kg já posicionado à direita.",
        "question": "Qual posição do tijolo extra de 10 kg à direita restabelece o equilíbrio exato dessa montagem?",
        "options": {
          "A": "0,5 m (somando 30 kg·m à direita).",
          "B": "1,0 m, pois o lado esquerdo soma 35 kg·m e o tijolo de 20 kg em 1,25 m já gera 25 kg·m.",
          "C": "1,5 m, pois falta exatamente metade da distância de 2 m.",
          "D": "1,75 m, porque o tijolo de 10 kg é mais leve que o de 20 kg.",
          "E": "2,0 m, para compensar o tijolo de 10 kg que também está em 2 m à esquerda."
        },
        "answer": "B",
        "explanation": "Torque esquerdo: 15 × 1 + 10 × 2 = 15 + 20 = 35 kg·m. Torque já presente à direita: 20 × 1,25 = 25 kg·m. Faltam 35 − 25 = 10 kg·m, que um tijolo de 10 kg produz exatamente em d = 10 / 10 = 1,0 m."
      },
      {
        "id": "L05",
        "number": 5,
        "topic": "Objeto Misterioso A",
        "procedure": [
          "No carrossel, avance até \"Objetos Misteriosos\" e coloque o objeto A em 1 m à esquerda.",
          "Com \"Réguas\" e \"Nível\" ligados, teste tijolos conhecidos à direita (por exemplo, 10 kg ou 20 kg) removendo os suportes.",
          "Ajuste a posição do tijolo conhecido até a prancha ficar totalmente nivelada."
        ],
        "hint": "Observe se 10 kg em 2 m (ou 20 kg em 1 m) mantém o nível verde aceso.",
        "question": "A partir do equilíbrio experimental, qual é a massa do Objeto Misterioso A?",
        "options": {
          "A": "5 kg",
          "B": "10 kg",
          "C": "15 kg",
          "D": "20 kg",
          "E": "25 kg"
        },
        "answer": "D",
        "explanation": "Colocando A em 1 m à esquerda, ele equilibra exatamente com 20 kg em 1 m (ou 10 kg em 2 m) à direita. Pela condição de equilíbrio, m_A × 1 = 10 × 2 ⇒ m_A = 20 kg."
      },
      {
        "id": "L06",
        "number": 6,
        "topic": "Tamanho visual vs. massa (B e C)",
        "procedure": [
          "Coloque o Objeto Misterioso B em 1,5 m à esquerda e equilibre-o à direita com um tijolo de 15 kg (ou de 5 kg) para determinar m_B.",
          "Substitua B pelo Objeto Misterioso C em 1 m à esquerda e equilibre-o com um tijolo de 10 kg à direita para determinar m_C.",
          "Compare o tamanho visual das caixas B e C com as massas encontradas."
        ],
        "hint": "B equilibra com 15 kg em 0,5 m; C equilibra com 10 kg em 1,5 m.",
        "question": "Quais são as massas dos Objetos Misteriosos B e C, e o que a comparação entre eles evidencia?",
        "options": {
          "A": "m_B = 5 kg e m_C = 15 kg (razão 1:3), mostrando que a aparência ou o tamanho do pacote não substitui a medição por torque.",
          "B": "m_B = 15 kg e m_C = 5 kg, pois caixas mais altas são sempre mais leves.",
          "C": "m_B = 10 kg e m_C = 10 kg, pois ambos são pacotes misteriosos padrão.",
          "D": "m_B = 7,5 kg e m_C = 20 kg, seguindo exatamente a proporção de altura das imagens.",
          "E": "m_B = 3 kg e m_C = 12 kg (razão 1:4)."
        },
        "answer": "A",
        "explanation": "B em 1,5 m equilibra com 15 kg em 0,5 m: m_B = (15 × 0,5) / 1,5 = 5 kg. C em 1 m equilibra com 10 kg em 1,5 m: m_C = (10 × 1,5) / 1 = 15 kg. A razão é m_C / m_B = 3, e só o experimento de equilíbrio permite determinar massas desconhecidas."
      },
      {
        "id": "L07",
        "number": 7,
        "topic": "Objeto Misterioso E (massa não múltipla de 5 kg)",
        "procedure": [
          "Coloque o Objeto Misterioso E em 1 m à esquerda e teste o tijolo de 5 kg em 0,5 m e em 0,75 m à direita.",
          "Repare que o equilíbrio exato não ocorre quando E está em 1 m porque nenhum pino dá 3 kg diretamente com o tijolo de 5 kg.",
          "Mova o objeto E para 1,25 m (marca 5) à esquerda e teste o tijolo de 5 kg em 0,75 m (marca 3) ou o de 15 kg em 0,25 m (marca 1) à direita."
        ],
        "hint": "Quando um objeto fica entre dois pinos de equilíbrio, afaste-o para uma marca múltipla de 5 (como 1,25 m = marca 5).",
        "question": "Qual estratégia experimental permite descobrir a massa exata do Objeto Misterioso E e qual é o seu valor?",
        "options": {
          "A": "Manter E em 1 m e assumir 2,5 kg por aproximação visual.",
          "B": "Manter E em 0,25 m e concluir que sua massa é 5 kg.",
          "C": "Posicionar E em 1,25 m (marca 5) para equilibrar exatamente com 5 kg em 0,75 m (marca 3), determinando m_E = 3 kg.",
          "D": "Empilhar E com A no mesmo pino em 1 m e dividir o resultado por 2, obtendo 4 kg.",
          "E": "Usar o Homem (80 kg) em 0,25 m para obter m_E = 6 kg."
        },
        "answer": "C",
        "explanation": "Em 1 m, 5 kg em 0,5 m (2,5) inclina para E, e 5 kg em 0,75 m (3,75) inclina para o tijolo — logo 2,5 < m_E < 3,75 kg. Movendo E para 1,25 m (marca 5), ele equilibra exatamente com 5 kg em 0,75 m (marca 3): m_E = (5 × 0,75) / 1,25 = 3 kg."
      },
      {
        "id": "L08",
        "number": 8,
        "topic": "Objeto Misterioso F (maior massa)",
        "procedure": [
          "Avance para a segunda página de \"Objetos Misteriosos\" e coloque o objeto F em 0,5 m à esquerda.",
          "Com \"Réguas\" e \"Nível\" ativados, equilibre-o à direita usando um tijolo de 20 kg.",
          "Em seguida, teste posicionar F em 1 m à esquerda e verifique se 20 kg em 1,5 m + 20 kg em 1 m também o equilibram."
        ],
        "hint": "Use m_F × 0,5 = 20 × 1,25.",
        "question": "Qual é a massa do Objeto Misterioso F confirmada por esse experimento?",
        "options": {
          "A": "25 kg",
          "B": "30 kg",
          "C": "35 kg",
          "D": "40 kg",
          "E": "50 kg"
        },
        "answer": "E",
        "explanation": "Com F em 0,5 m e 20 kg em 1,25 m: m_F = (20 × 1,25) / 0,5 = 25 / 0,5 = 50 kg. Em 1 m (50 kg·m), ele também equilibra com 20 kg em 1,5 m (30) + 20 kg em 1 m (20)."
      },
      {
        "id": "L09",
        "number": 9,
        "topic": "Objetos Misteriosos G e H",
        "procedure": [
          "Coloque o Objeto Misterioso G em 1 m à esquerda e encontre a posição de equilíbrio do tijolo de 20 kg à direita.",
          "Depois, retire G e coloque o Objeto Misterioso H em 1 m à esquerda.",
          "Equilibre H usando o tijolo de 15 kg (e confirme usando o tijolo de 5 kg)."
        ],
        "hint": "G equilibra com 20 kg em 1,25 m; H equilibra com 15 kg em 0,5 m (ou 5 kg em 1,5 m).",
        "question": "Quais são as massas corretas dos Objetos Misteriosos G e H?",
        "options": {
          "A": "m_G = 20 kg e m_H = 5 kg.",
          "B": "m_G = 25 kg e m_H = 7,5 kg.",
          "C": "m_G = 30 kg e m_H = 10 kg.",
          "D": "m_G = 25 kg e m_H = 12,5 kg.",
          "E": "m_G = 15 kg e m_H = 7,5 kg."
        },
        "answer": "B",
        "explanation": "Para G em 1 m: m_G = 20 × 1,25 = 25 kg. Para H em 1 m: m_H = 15 × 0,5 = 7,5 kg (confirmado por 5 × 1,5 = 7,5 kg). Note que H tem massa não inteira."
      },
      {
        "id": "L10",
        "number": 10,
        "topic": "Comparação entre misteriosos e vetor oculto",
        "procedure": [
          "Coloque o Objeto Misterioso D em 1,25 m à esquerda e o Objeto Misterioso G (já medido como 25 kg) em 0,5 m à direita. Remova os suportes.",
          "Marque a opção \"Forças dos Objetos\" no painel \"Mostrar\".",
          "Observe o que aparece abaixo dos objetos misteriosos em comparação com os tijolos comuns."
        ],
        "hint": "Use m_D × 1,25 = 25 × 0,5 e verifique o símbolo desenhado sob D e G.",
        "question": "Sobre a comparação entre os objetos D e G e o indicador \"Forças dos Objetos\", é correto afirmar que:",
        "options": {
          "A": "m_D = 15 kg e a seta de força revela exatamente seu peso em newtons.",
          "B": "m_D = 5 kg e a seta desenhada tem metade do tamanho da seta de 10 kg.",
          "C": "m_D = 25 kg e ambos exibem setas idênticas para facilitar a leitura.",
          "D": "m_D = 10 kg (razão m_G/m_D = 2,5), e com \"Forças dos Objetos\" ligado o simulador exibe \"?\" sobre objetos misteriosos para não revelar suas massas.",
          "E": "m_D = 12,5 kg e a opção \"Forças dos Objetos\" desaparece quando há objetos misteriosos na prancha."
        },
        "answer": "D",
        "explanation": "Com D em 1,25 m e G (25 kg) em 0,5 m em equilíbrio: m_D = (25 × 0,5) / 1,25 = 10 kg, portanto m_G / m_D = 25 / 10 = 2,5. Em \"Forças dos Objetos\", o PhET exibe o símbolo \"?\" em vez de uma seta proporcional para preservar o caráter investigativo da pesagem."
      }
    ]
  },
  {
    "id": "jogo",
    "index": 3,
    "phetTabName": "Jogo",
    "title": "Tela 3 — Jogo",
    "subtitle": "Desafios de previsão, equilíbrio e dedução de massas desconhecidas nos 4 níveis do simulador.",
    "objective": "Aplicar com rapidez e precisão o princípio dos torques para prever inclinações, equilibrar sistemas compostos e deduzir massas desconhecidas sem depender de tentativa e erro.",
    "recommendedControls": [
      "Na aba \"Jogo\", escolha um nível (Nível 1 a Nível 4) e ative \"Réguas\" ou \"Marcas\" no canto direito",
      "Resolva cada desafio no papel antes de clicar em conferir — o jogo pontua 2 pts na 1ª tentativa e 1 pt na 2ª",
      "Use as questões abaixo para treinar os raciocínios exatos cobrados nos 4 níveis do simulador"
    ],
    "questions": [
      {
        "id": "J01",
        "number": 1,
        "topic": "Regras e formatos do Jogo (Nível 1)",
        "procedure": [
          "Na aba inferior, abra \"Jogo\" e clique em \"Nível 1\".",
          "Percorra os desafios observando os três títulos possíveis no topo da tela.",
          "Confira também quantos desafios existem por nível e como a pontuação é contabilizada ao acertar na primeira ou na segunda tentativa."
        ],
        "hint": "Observe os marcadores de progresso e o placar exibido na barra superior do Jogo.",
        "question": "Qual opção descreve corretamente a estrutura de cada nível na tela \"Jogo\" do simulador?",
        "options": {
          "A": "São 10 desafios idênticos de equilibrar tijolos, valendo 1 ponto cada.",
          "B": "São 4 desafios por nível apenas com previsão de inclinação, sem uso de régua ou marcas.",
          "C": "São 8 desafios cronometrados obrigatoriamente, com desconto de pontos por erro.",
          "D": "São 6 desafios por nível distribuídos em 3 formatos (\"Equilibre-me!\", \"Qual é a Massa?\" e \"O que acontecerá?\"), valendo até 2 pts na 1ª tentativa e 1 pt na 2ª (máximo 12 pts).",
          "E": "São 5 desafios por nível com tentativa ilimitada e nota máxima de 10 pontos."
        },
        "answer": "D",
        "explanation": "No código oficial do Jogo do PhET Balançando, cada um dos 4 níveis gera exatamente 6 desafios combinando os três formatos: \"Equilibre-me!\", \"Qual é a Massa?\" e \"O que acontecerá?\". Acertos na 1ª tentativa somam 2 pontos; na 2ª tentativa, 1 ponto (total máximo de 12 pontos por nível)."
      },
      {
        "id": "J02",
        "number": 2,
        "topic": "Estratégia em \"Equilibre-me!\" (Nível 1)",
        "procedure": [
          "Ative \"Réguas\" ou \"Marcas\" ao jogar o Nível 1.",
          "No formato \"Equilibre-me!\", calcule mentalmente d₂ = (m₁ · d₁) / m₂ antes de soltar o objeto móvel.",
          "Analise o caso: massa fixa de 15 kg em 1 m à esquerda e objeto móvel de 10 kg para posicionar à direita."
        ],
        "hint": "Calcule 15 × 1 e divida por 10. Lembre que cada marca vale 0,25 m.",
        "question": "Para equilibrar 15 kg fixos em 1 m à esquerda usando um objeto móvel de 10 kg à direita, onde você deve soltá-lo?",
        "options": {
          "A": "Em 1,0 m (marca 4).",
          "B": "Em 1,5 m (marca 6).",
          "C": "Em 1,25 m (marca 5).",
          "D": "Em 1,75 m (marca 7).",
          "E": "Em 2,0 m (marca 8)."
        },
        "answer": "B",
        "explanation": "O torque esquerdo é 15 × 1 = 15 kg·m. Para o objeto de 10 kg gerar o mesmo torque à direita: d₂ = 15 / 10 = 1,5 m. Como cada marca corresponde a 0,25 m, 1,5 / 0,25 = marca 6."
      },
      {
        "id": "J03",
        "number": 3,
        "topic": "Estratégia em \"O que acontecerá?\" (Nível 1/2)",
        "procedure": [
          "No formato \"O que acontecerá?\", os suportes permanecem ativos até você escolher uma das três opções (inclinar à esquerda, ficar nivelada ou inclinar à direita).",
          "Antes de responder, compare os torques de cada lado em vez de apenas comparar as massas.",
          "Analise o cenário: 20 kg em 0,75 m à esquerda e 10 kg em 1,75 m à direita."
        ],
        "hint": "Compare 20 × 0,75 com 10 × 1,75.",
        "question": "Mesmo tendo o dobro da massa do lado direito, o que acontecerá com a gangorra quando os suportes forem removidos?",
        "options": {
          "A": "Inclinará para a direita, pois 10 × 1,75 = 17,5 kg·m supera 20 × 0,75 = 15 kg·m.",
          "B": "Inclinará para a esquerda, pois 20 kg é maior que 10 kg.",
          "C": "Permanecerá nivelada, pois a razão de massas compensa a distância.",
          "D": "Oscilará indefinidamente sem tocar o chão porque ambos os lados têm mais de 10 kg·m.",
          "E": "Inclinará para a esquerda apenas se \"Marcas\" estiver ligado no lugar de \"Réguas\"."
        },
        "answer": "A",
        "explanation": "Quem decide o sentido de rotação é o torque resultante, não a massa isolada. À esquerda: 20 × 0,75 = 15,0 kg·m. À direita: 10 × 1,75 = 17,5 kg·m. Como 17,5 > 15,0, a gangorra tomba para a direita."
      },
      {
        "id": "J04",
        "number": 4,
        "topic": "Estratégia em \"Qual é a Massa?\" (Nível 1/2)",
        "procedure": [
          "No formato \"Qual é a Massa?\", a prancha já inicia sem suportes para que você posicione o objeto conhecido e encontre o equilíbrio diretamente.",
          "Depois de nivelar, leia a distância dos dois objetos com \"Réguas\" (ou conte as \"Marcas\").",
          "Considere um desafio onde o objeto misterioso fixo está em 0,5 m à esquerda e equilibra com o objeto conhecido de 10 kg em 1,75 m à direita."
        ],
        "hint": "Isole m_x em m_x · 0,5 = 10 · 1,75.",
        "question": "Qual valor de massa deve ser digitado na caixa de resposta para acertar na primeira tentativa?",
        "options": {
          "A": "17,5 kg",
          "B": "20 kg",
          "C": "25 kg",
          "D": "30 kg",
          "E": "35 kg"
        },
        "answer": "E",
        "explanation": "Pelo equilíbrio: m_x × 0,5 = 10 × 1,75 ⇒ m_x × 0,5 = 17,5 ⇒ m_x = 17,5 / 0,5 = 35 kg. Repare que em \"Marcas\" (2 e 7): m_x = 10 × (7/2) = 35 kg."
      },
      {
        "id": "J05",
        "number": 5,
        "topic": "Nível 2 — frações de metro e razão não inteira",
        "procedure": [
          "No Nível 2, os desafios passam a usar distâncias intermediárias como 0,75 m, 1,25 m e 1,75 m.",
          "Ative \"Réguas\" ou \"Marcas\" para evitar erros de contagem ao posicionar o objeto móvel.",
          "Analise um caso de \"Equilibre-me!\": 30 kg fixo em 0,75 m à esquerda e objeto móvel de 15 kg."
        ],
        "hint": "Usando \"Marcas\": 30 kg está na marca 3. Como 30 é o dobro de 15, em qual marca deve ir 15 kg?",
        "question": "Em qual posição à direita o objeto de 15 kg equilibra 30 kg em 0,75 m (marca 3) à esquerda?",
        "options": {
          "A": "0,75 m (marca 3).",
          "B": "1,25 m (marca 5).",
          "C": "1,5 m (marca 6).",
          "D": "1,75 m (marca 7).",
          "E": "2,0 m (marca 8)."
        },
        "answer": "C",
        "explanation": "À esquerda: 30 × 0,75 = 22,5 kg·m. Com 15 kg à direita: d₂ = 22,5 / 15 = 1,5 m (marca 6). Contando por marcas, é ainda mais direto: 30 × 3 = 90 ⇒ 90 / 15 = 6."
      },
      {
        "id": "J06",
        "number": 6,
        "topic": "Previsão de equilíbrio exato (Nível 2/3)",
        "procedure": [
          "Em desafios com 3 ou mais objetos no formato \"O que acontecerá?\", calcule o torque de cada objeto e some por lado.",
          "Avalie o cenário: à esquerda, 20 kg em 1,25 m; à direita, 10 kg em 0,5 m e mais 10 kg em 2 m.",
          "Compare os totais antes de decidir o resultado."
        ],
        "hint": "Esquerda: 20 × 1,25. Direita: 10 × 0,5 + 10 × 2.",
        "question": "Ao remover os suportes dessa configuração, qual será o comportamento da gangorra?",
        "options": {
          "A": "Permanecerá perfeitamente nivelada, pois os torques se igualam (25 kg·m à esquerda e 5 + 20 = 25 kg·m à direita).",
          "B": "Inclinará para a direita porque há um objeto na posição extrema de 2 m.",
          "C": "Inclinará para a esquerda porque 20 kg é a maior massa individual.",
          "D": "Inclinará para a direita porque há dois objetos desse lado contra apenas um à esquerda.",
          "E": "Oscilará para a esquerda e depois estabilizará inclinada para a direita."
        },
        "answer": "A",
        "explanation": "Torque esquerdo: 20 × 1,25 = 25 kg·m. Torque direito: 10 × 0,5 + 10 × 2 = 5 + 20 = 25 kg·m. Como os dois torques resultantes são exatamente iguais, a prancha permanece horizontal."
      },
      {
        "id": "J07",
        "number": 7,
        "topic": "\"Equilibre-me!\" com 2 massas fixas (Nível 3)",
        "procedure": [
          "No Nível 3, surgem desafios com duas massas fixas do mesmo lado.",
          "Some os torques das duas massas fixas antes de dividir pela massa do objeto móvel.",
          "Resolva o caso: esquerda com 10 kg em 0,5 m e 20 kg em 1,25 m; objeto móvel de 15 kg à direita."
        ],
        "hint": "Primeiro calcule 10 × 0,5 + 20 × 1,25; depois divida o resultado por 15.",
        "question": "Onde você deve posicionar o objeto móvel de 15 kg à direita para equilibrar os dois objetos fixos da esquerda?",
        "options": {
          "A": "Em 1,0 m (marca 4).",
          "B": "Em 1,5 m (marca 6).",
          "C": "Em 1,75 m (marca 7).",
          "D": "Em 2,0 m (marca 8).",
          "E": "Em 1,25 m (marca 5)."
        },
        "answer": "D",
        "explanation": "Torque total à esquerda: 10 × 0,5 + 20 × 1,25 = 5 + 25 = 30 kg·m. Com 15 kg à direita: d₂ = 30 / 15 = 2,0 m (marca 8)."
      },
      {
        "id": "J08",
        "number": 8,
        "topic": "\"Qual é a Massa?\" com marcas não triviais (Nível 3/4)",
        "procedure": [
          "Nos níveis avançados, \"Qual é a Massa?\" pode apresentar equilíbrio em marcas sem razão inteira simples.",
          "Ative \"Marcas\" e use a razão m_x = m_conhecida · (n_conhecida / n_misterioso).",
          "Analise: objeto misterioso fixo em 1,25 m (marca 5) à esquerda equilibra com 15 kg em 1,5 m (marca 6) à direita."
        ],
        "hint": "Divida 15 por 5 antes de multiplicar por 6 — simplifica o cálculo mental!",
        "question": "Qual é a massa exata do objeto misterioso nesse desafio?",
        "options": {
          "A": "16 kg",
          "B": "18 kg",
          "C": "17,5 kg",
          "D": "20 kg",
          "E": "22,5 kg"
        },
        "answer": "B",
        "explanation": "Usando metros: m_x = (15 × 1,5) / 1,25 = 22,5 / 1,25 = 18 kg. Usando marcas: m_x = (15 × 6) / 5 = 3 × 6 = 18 kg. Trabalhar com o número da marca costuma evitar contas com decimais!"
      },
      {
        "id": "J09",
        "number": 9,
        "topic": "\"Equilibre-me!\" avançado com fixos nos 2 lados (Nível 4)",
        "procedure": [
          "No Nível 4, você pode encontrar objetos fixos já instalados em ambos os lados da gangorra.",
          "Calcule o déficit de torque no lado mais leve (torque maior − torque menor) e divida pela massa móvel.",
          "Analise: esquerda com 60 kg fixo em 1 m; direita com 30 kg fixo em 1,5 m; objeto móvel de 15 kg para posicionar."
        ],
        "hint": "Esquerda tem 60 kg·m; direita já tem 45 kg·m. Falta apenas a diferença!",
        "question": "Em qual lado e posição o objeto móvel de 15 kg deve ser colocado para equilibrar a gangorra?",
        "options": {
          "A": "À direita, em 0,5 m.",
          "B": "À esquerda, em 1,0 m.",
          "C": "À direita, em 1,5 m (sobre o objeto de 30 kg).",
          "D": "À direita, em 2,0 m.",
          "E": "À direita, em 1,0 m (posição livre que soma os 15 kg·m faltantes)."
        },
        "answer": "E",
        "explanation": "À esquerda: 60 × 1 = 60 kg·m. À direita (já presente): 30 × 1,5 = 45 kg·m. Como falta 60 − 45 = 15 kg·m à direita, o objeto móvel de 15 kg deve ir para a direita em d = 15 / 15 = 1,0 m."
      },
      {
        "id": "J10",
        "number": 10,
        "topic": "\"O que acontecerá?\" avançado com 4 objetos (Nível 4)",
        "procedure": [
          "Tente concluir o Nível 4 no simulador aplicando cálculo sistemático de torques antes de liberar a prancha.",
          "Analise a configuração final: esquerda com 30 kg em 0,5 m e 20 kg em 1,75 m; direita com 60 kg em 0,75 m e 10 kg em 0,25 m.",
          "Compare tanto as massas totais quanto os torques totais de cada lado."
        ],
        "hint": "Esquerda: 30×0,5 + 20×1,75. Direita: 60×0,75 + 10×0,25.",
        "question": "Embora o lado direito tenha massa total bem maior (70 kg contra 50 kg), para onde a gangorra inclinará ao remover os suportes?",
        "options": {
          "A": "Para a direita, pois 70 kg supera 50 kg em 20 kg.",
          "B": "Ficará nivelada, pois os braços de alavanca compensam perfeitamente a diferença de 20 kg.",
          "C": "Para a esquerda, pois o torque esquerdo (50,0 kg·m) supera o direito (47,5 kg·m).",
          "D": "Para a direita, pois 60 kg é o objeto mais pesado do sistema.",
          "E": "Não é possível prever sem saber o formato geométrico de cada objeto."
        },
        "answer": "C",
        "explanation": "Torque esquerdo: 30 × 0,5 + 20 × 1,75 = 15,0 + 35,0 = 50,0 kg·m. Torque direito: 60 × 0,75 + 10 × 0,25 = 45,0 + 2,5 = 47,5 kg·m. Mesmo com 20 kg a menos de massa total, o lado esquerdo vence no torque e inclina para baixo!"
      }
    ]
  }
];
